import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import {existsSync} from "node:fs";
import {gzip} from "node:zlib";
import {promisify} from "node:util";
import {createCanvas} from "@napi-rs/canvas";
import {workId} from "./public/landmarks.js";
import {drawSkyline} from "./public/waterfront.js";

const localEnv=new URL("./.env.local",import.meta.url);
if(existsSync(localEnv)) process.loadEnvFile(localEnv);

const coffee=process.env.COFFEE_HANDLE?.trim()||"";
const kofi=process.env.KOFI_HANDLE?.trim()||"";
if(kofi&&!/^[a-zA-Z0-9_-]{1,64}$/.test(kofi)) throw Error("KOFI_HANDLE must be a profile handle, not a URL.");
const contact=process.env.PUBLIC_CONTACT_EMAIL?.trim()||"";
if(coffee&&!/^[a-zA-Z0-9_-]{1,64}$/.test(coffee)) throw Error("COFFEE_HANDLE must be a profile handle, not a URL.");
if(contact&&!/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(contact)) throw Error("Invalid PUBLIC_CONTACT_EMAIL.");

const assets=new Map([
  ["/video.mjs",["../node_modules/mediabunny/dist/bundles/mediabunny.min.mjs","text/javascript"]],
  ["/csv.js",["../node_modules/papaparse/papaparse.min.js","text/javascript"]],
  ["/",["index.html","text/html"]],
  ["/style.css",["style.css","text/css"]],
  ["/app.js",["app.js","text/javascript"]],
  ["/landmarks.js",["landmarks.js","text/javascript"]],
  ["/waterfront.js",["waterfront.js","text/javascript"]]
]);
const compress=promisify(gzip);
const cache=new Map();
setInterval(()=>{
  for(const [key,item] of cache) if(item.expires<=Date.now()) cache.delete(key);
},30000).unref();
async function cached(key,load) {
  const existing=cache.get(key);
  if(existing?.expires>Date.now()) return existing.value;
  if(cache.size>=80) cache.delete(cache.keys().next().value);
  const item={value:load(),expires:Date.now()+300000};
  cache.set(key,item);
  try {
    return await item.value;
  } catch(error) {
    if(cache.get(key)===item) cache.delete(key);
    throw error;
  }
}

async function openAlex(path,params,log) {
  const url=new URL(path,"https://api.openalex.org/");
  url.search=new URLSearchParams(params);
  if(process.env.OPENALEX_API_KEY) url.searchParams.set("api_key",process.env.OPENALEX_API_KEY);
  const start=performance.now();
  const call={event:"openalex",operation:path.startsWith("authors/")?"author":path};
  try {
    const response=await fetch(url,{signal:AbortSignal.timeout(20000)});
    call.status=response.status;
    if(!response.ok) throw new Error(`OpenAlex returned ${response.status}`,{cause:response.status});
    return await response.json();
  } catch(error) {
    call.error=error.name;
    throw error;
  } finally {
    log(call,start);
  }
}

async function searchPeople(query,log) {
  const parts=query.split(/\s+/);
  const fullName=await researchers(query,"",log);
  if(fullName.length) return fullName;
  // Try a full institution name first, then longer researcher names with middle names.
  for(let i=2;i<Math.min(parts.length,5);i++) {
    const name=parts.slice(0,i).join(" ").replace(/,$/,"");
    const matches=await researchers(name,parts.slice(i).join(" "),log);
    if(matches.length) return matches;
  }
  return [];
}

async function researchers(name,affiliation,log) {
  const institutions=new Set();
  if(affiliation) {
    const {results}=await cached(`institution:${affiliation}`,()=>openAlex("institutions",{
      search:affiliation,per_page:10,select:"id"
    },log));
    for(const item of results) institutions.add(item.id);
    if(!institutions.size) return [];
  }
  const orcid=name.match(/^(?:https?:\/\/orcid\.org\/)?(\d{4}-\d{4}-\d{4}-\d{3}[\dX])$/i);
  const fields="id,display_name,last_known_institutions,works_count,cited_by_count,topics,orcid"+(institutions.size?",affiliations":"");
  const filters=[];
  if(orcid) filters.push(`orcid:${orcid[1]}`);
  if(institutions.size) filters.push(`affiliations.institution.id:${[...institutions].map(id=>id.split("/").pop()).join("|")}`);
  const {results}=await openAlex("authors",{
    ...(!orcid&&{search:name}),...(filters.length&&{filter:filters.join(",")}),per_page:30,select:fields
  },log);
  const normalize=text=>text.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim().replace(/\s+/g," ");
  const query=normalize(name);
  const score=person=>{
    const display=normalize(person.name);
    if(display===query||display.replace(/ \p{L}\.?(?= )/gu,"")===query) return 2;
    return display.includes(query)?1:0;
  };
  return results.map(person=>({
    id:person.id.split("/").pop(),name:person.display_name,count:person.works_count,
    citations:person.cited_by_count,topic:person.topics?.[0]?.display_name,
    orcid:person.orcid?.split("/").pop(),
    affiliations:[...new Set([
      ...(person.affiliations??[]).filter(a=>institutions.has(a.institution?.id)).map(a=>a.institution.display_name),
      ...(person.last_known_institutions??[]).map(i=>i.display_name)
    ])]
  })).sort((a,b)=>score(b)-score(a)||(score(a)===2?b.count-a.count:0));
}

function author(id,log) {
  return cached(`author:${id}`,()=>openAlex(`authors/${id}`,{select:"id,display_name"},log));
}
function skyline(ids,log) {
  return cached(`profile:${ids}`,async()=>{
    const people=await Promise.all(ids.split(",").map(id=>author(id,log)));
    const works=new Map();
    let cursor="*",pageNumber=1,total;
    do {
      const paging=process.env.OPENALEX_API_KEY?{cursor}:{page:pageNumber};
      const page=await openAlex("works",{filter:`author.id:${ids.replaceAll(",","|")}`,sort:"cited_by_count:desc",per_page:100,...paging,
        select:"id,title,publication_year,cited_by_count,primary_topic"},log);
      total=page.meta.count;
      const previous=works.size;
      for(const w of page.results) works.set(w.id,{
        url:w.id,title:w.title||"Untitled record",year:w.publication_year,count:w.cited_by_count,
        topic:w.primary_topic?.display_name??null
      });
      if(works.size>=total) break;
      if(works.size===previous) throw Error("Incomplete OpenAlex response");
      if(paging.cursor) {
        if(!page.meta.next_cursor||page.meta.next_cursor===cursor) throw Error("Incomplete OpenAlex response");
        cursor=page.meta.next_cursor;
      } else {
        if(total>10000) throw new RangeError("OpenAlex deep pagination requires a key");
        pageNumber++;
      }
    } while(works.size<total);
    return {name:people[0].display_name,url:people[0].id,ids,source:"OpenAlex",date:new Date().toISOString().slice(0,10),
      total,works:[...works.values()]};
  });
}

const validIds=ids=>/^A\d{1,15}(,A\d{1,15}){0,4}$/.test(ids);
const events=new Map([
  ["home","pageview"],["profile","pageview"],["png","download"],
  ["mp4","download"],["webm","download"],["png-preview","preview"]
]);
const escapeHtml=value=>value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
async function social(params,log) {
  const ids=params.get("person");
  const data=validIds(ids)?await skyline(ids,log):null;
  const omit=new Set((params.get("omit")||"").split(","));
  const selected=data?.works.filter(w=>!omit.has(workId(w)));
  const works=selected?.length?selected:data?.works;
  const title=data?`${data.name} · Research Skyline`:"Research Skyline";
  const citations=works?.reduce((n,w)=>n+w.count,0).toLocaleString("en-US");
  const summary=data?(`${works.length} works · ${citations} citations`):
    "Every paper is a building. Every citation adds height.";
  return {title,summary,works};
}
function card({title,summary,works},bright) {
  const canvas=createCanvas(1200,630),c=canvas.getContext("2d");
  const sky=c.createLinearGradient(0,0,0,540);
  sky.addColorStop(0,bright?"#9bd7ed":"#102343");
  sky.addColorStop(.55,bright?"#e4f3f5":"#9884a2");
  sky.addColorStop(1,"#ffce96");
  c.fillStyle=sky;
  c.fillRect(0,0,1200,630);
  c.fillStyle=bright?"#14334f":"#fff9ec";
  c.font="bold 60px sans-serif";
  c.fillText(title,55,96,1090);
  c.font="32px sans-serif";
  c.fillText(summary,58,156,1080);
  c.fillStyle="#fff3c6";
  c.beginPath();c.arc(bright?243:957,bright?255:305,35,0,Math.PI*2);c.fill();
  const count=Math.min(works?.length??29,29);
  for(let i=0;i<count;i++) {
    const x=575+Math.ceil(i/2)*(i%2?-41:41);
    const h=works?60+260*works[i].count/Math.max(1,works[0].count):70+230*(1-i/30)*(.65+.35*Math.cos(i*5));
    c.fillStyle=i%2?"#243f60":"#34567a";
    c.fillRect(x,550-h,40,h);
    c.fillRect(x+8,530-h,24,21);
    c.fillStyle="#ffda96";
    for(let y=560-h;y<535;y+=16) c.fillRect(x+7+(y%3)*8,y,7,4);
  }
  c.fillStyle="#102343";c.fillRect(0,546,1200,84);
  c.fillStyle="#ffdda8";c.font="bold 26px sans-serif";
  c.fillText("Build your own research skyline →",55,597);
  return canvas.toBuffer("image/png");
}

export const server=createServer(async(req,res)=>{
  const start=performance.now();
  const requestId=randomUUID();
  res.setHeader("X-Request-Id",requestId);
  const entry={event:"request",route:"unknown",method:["GET","POST"].includes(req.method)?req.method:"other"};
  function log(fields,since) {
    const line=JSON.stringify({time:new Date().toISOString(),requestId,...fields,
      durationMs:Math.round((performance.now()-since)*10)/10});
    if(fields.error||fields.status>=500) console.error(line);
    else console.log(line);
  }
  res.once("close",()=>{
    if(res.writableFinished) entry.status=res.statusCode;
    else entry.aborted=true;
    log(entry,start);
  });
  async function send(status,type,content,policy="no-store") {
    const zipped=content.length>1024&&type!=="image/png"&&/\bgzip\b/.test(req.headers["accept-encoding"]||"");
    const body=zipped?await compress(content):content;
    if(zipped) res.setHeader("Content-Encoding","gzip");
    res.writeHead(status,{"Content-Type":type,"Cache-Control":policy,Vary:"Accept-Encoding"});
    res.end(body);
  };
  const json=(status,data)=>send(status,"application/json; charset=utf-8",JSON.stringify(data));
  try {
    const {pathname,searchParams}=new URL(req.url,"http://localhost");
    if(pathname==="/api/events") {
      entry.route=pathname;
      if(req.method!=="POST") return json(405,{error:"POST only."});
      if(req.headers["sec-fetch-site"]==="cross-site") return json(403,{error:"Cross-site event."});
      const kind=searchParams.get("kind");
      if(!events.has(kind)) return json(400,{error:"Unknown event."});
      entry.event=events.get(kind);
      entry.kind=kind;
      res.writeHead(204,{"Cache-Control":"no-store"});
      return res.end();
    }
    if(assets.has(pathname)||["/health","/api/site","/api/people","/api/skyline","/preview.png"].includes(pathname)) entry.route=pathname;
    if(req.method!=="GET") return json(405,{error:"GET only."});
    if(pathname.startsWith("/card/")) {
      entry.route="/card/:id.png";
      const id=pathname.match(/^\/card\/(A\d{1,15})\.png$/)?.[1];
      const light=searchParams.get("light")??"sunset";
      const style=searchParams.get("style")??"signature";
      if(!id||!["sunrise","sunset"].includes(light)||!["signature","deco","glass","curves"].includes(style)) {
        return json(400,{error:"Invalid OpenAlex author ID, lighting or architecture."});
      }
      const image=await cached(`card:${id}:${light}:${style}`,async()=>{
        const data=await skyline(id,log);
        if(!data.works.length) return null;
        const canvas=createCanvas(1200,800);
        drawSkyline(canvas,{...data,architecture:style,card:true},light);
        return canvas.encode("png");
      });
      if(!image) return json(404,{error:"No publications for this researcher."});
      return send(200,"image/png",image,"public, max-age=3600");
    }
    if(pathname==="/preview.png") {
      const info=await social(searchParams,log);
      return send(200,"image/png",card(info,searchParams.get("light")==="sunrise"),"public, max-age=300");
    }
    if(assets.has(pathname)) {
      const [file,type]=assets.get(pathname);
      const content=await readFile(new URL(`./public/${file}`,import.meta.url));
      if(pathname!=="/") return send(200,`${type}; charset=utf-8`,content,"no-cache");
      const params=new URLSearchParams();
      if(validIds(searchParams.get("person"))) params.set("person",searchParams.get("person"));
      if(/^W\d+(,W\d+)*$/.test(searchParams.get("omit"))) params.set("omit",searchParams.get("omit"));
      if(searchParams.get("light")==="sunrise") params.set("light","sunrise");
      const origin=process.env.PUBLIC_ORIGIN||`http://localhost:${server.address().port}`;
      const image=escapeHtml(`${origin}/preview.png?${params}`);
      const ids=params.get("person");
      const person=validIds(ids)?await author(ids.split(",")[0],log).catch(error=>{
        entry.error=error.name;
        if(error instanceof RangeError&&error.message==="OpenAlex deep pagination requires a key") {
          return json(422,{error:"Over 10,000 records. This server needs an OpenAlex API key for deeper pagination."});
        }
        return null;
      }):null;
      const title=escapeHtml((person?`${person.display_name} · `:"")+("Research Skyline"));
      const summary="Every paper is a building. Every citation adds height. Build your own skyline.";
      const meta=`<title>${title}</title><meta name="description" content="${summary}">
<meta property="og:title" content="${title}"><meta property="og:type" content="website">
<meta property="og:description" content="${summary}"><meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${image}">`;
      return send(200,"text/html; charset=utf-8",content.toString().replace("<title>Research Skyline</title>",()=>meta));
    }
    if(pathname==="/health") return json(200,{ok:true});
    if(pathname==="/api/site") return json(200,{coffee,kofi,contact});
    if(pathname==="/api/people") {
      const name=searchParams.get("name")?.trim();
      if(!name||name.length>120) return json(400,{error:"Enter a name of 1–120 characters."});
      entry.searchMode=req.headers["x-search-mode"]==="submit"?"submit":"suggest";
      entry.inputLength=name.length;
      const results=await cached(`search:${name}`,()=>searchPeople(name,log));
      entry.results=results.length;
      return json(200,results);
    }
    if(pathname==="/api/skyline") {
      const id=searchParams.get("person");
      if(!validIds(id)) return json(400,{error:"Choose a valid OpenAlex researcher."});
      const profile=await skyline(id,log);
      entry.works=profile.works.length;
      return json(200,profile);
    }
    json(404,{error:"Not found."});
  } catch(error) {
    entry.error=error.name;
    if(error.cause===429) return json(429,{error:"OpenAlex rate limit reached. Please retry later."});
    if(error.cause===404) return json(404,{error:"Profile unavailable. Search again."});
    json(502,{error:"Could not load research data. Please retry shortly."});
  }
});
server.listen(Number(process.env.PORT||4173),process.env.HOST||"127.0.0.1",()=>{
  const {address,port}=server.address();
  console.log(`Research Skyline listening at http://${address}:${port}`);
});
