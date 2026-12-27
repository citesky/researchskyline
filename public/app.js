import {landmarks,portrait,publicationYears,workId,restorePicks,importedWorks} from "./landmarks.js";
import {drawSkyline,drawStylePreview} from "./waterfront.js";

const $=id=>document.getElementById(id);
const canvas=$("poster");
let profile,selected,featured=[],towers=[],request;
let years=[],animation=0,caption="";
let records=[],customCaption=null;
const initial=new URLSearchParams(location.search);
function recordEvent(kind) {
  fetch(`/api/events?kind=${kind}`,{
    method:"POST",keepalive:true,credentials:"omit",referrerPolicy:"no-referrer"
  }).then(response=>{
    if(!response.ok) console.warn("Event logging failed:",response.status);
  }).catch(error=>console.warn("Event logging unavailable:",error.name));
}
recordEvent(initial.has("person")?"profile":"home");
if(["sunrise","sunset"].includes(initial.get("light"))) document.documentElement.dataset.theme=initial.get("light")==="sunrise"?"bright":"dark";
const appleTouch=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
if(appleTouch) {
  $("download").textContent="Save image";
  $("photoHint").hidden=false;
  $("photoHint").textContent=navigator.share&&navigator.canShare
    ?"Choose Save Image in the share sheet to add it to Photos."
    :$("photoHelp").textContent;
}
$("copyrightYear").textContent=new Date().getFullYear();
for(const trigger of document.querySelectorAll("[data-legal]")) {
  trigger.onclick=()=>{
    $("legalTitle").textContent=trigger.textContent;
    $("privacy").hidden=trigger.dataset.legal!=="privacy";
    $("terms").hidden=trigger.dataset.legal!=="terms";
    $("legal").showModal();
    $("legal").scrollTop=0;
  };
}
$("closeLegal").onclick=()=>$("legal").close();
function feedbackLink() {
  const subject="Research Skyline feedback";
  const body="Feedback or issue:\n\nSteps to reproduce (optional):\n\nRequest ID if shown (optional):\n\nPlease omit sensitive information.";
  $("feedback").href=`${$("contact").querySelector("a").href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
async function configureFooter() {
  const response=await fetch("/api/site");
  if(!response.ok) throw Error(`Site settings: HTTP ${response.status}`);
  const {coffee,kofi,contact}=await response.json();
  if(kofi||coffee) {
    $("coffee").href=kofi?`https://ko-fi.com/${kofi}`:`https://buymeacoffee.com/${coffee}`;
    $("coffee").hidden=false;
  }
  if(contact) {
    const email=$("contact").querySelector("a");
    email.href=`mailto:${contact}`;
    email.textContent=contact;
    $("contact").hidden=false;
    feedbackLink();
    $("feedback").hidden=false;
  }
}
configureFooter().catch(error=>console.error("Could not load public footer settings",error));
// Decorative city only. No profile or external lookup is needed on the home page.
function panorama() {
  if(profile) return;
  const sky=$("panorama");
  const aspect=sky.clientWidth/sky.clientHeight;
  sky.width=Math.round(1800*aspect);
  sky.height=1800;
  const narrow=sky.width<2000;
  const works=Array.from({length:narrow?40:100},(_,i)=>({
    count:Math.round(400*Math.exp(-i/(narrow?5:11))),url:`lot-${i}`,year:2000+i%24
  }));
  drawSkyline(sky,{name:"",works,cover:true},lighting());
}
function lighting() {
  return document.documentElement.dataset.theme==="bright"?"sunrise":"sunset";
}
function themeLabel() {
  $("theme").title=lighting()==="sunrise"?"Switch to sunset":"Switch to sunrise";
}
function applyTheme(theme) {
  const bright=theme==="bright";
  document.documentElement.dataset.theme=theme;
  $("theme").setAttribute("aria-checked",String(bright));
  themeLabel();
  if(profile) render();
  else panorama();
}
$("theme").onclick=()=>{
  const theme=document.documentElement.dataset.theme==="bright"?"dark":"bright";
  applyTheme(theme);
  localStorage.setItem("skyline-theme",theme);
};
applyTheme(document.documentElement.dataset.theme);
window.addEventListener("resize",panorama);

function link(title,url) {
  const a=document.createElement("a");
  a.textContent=title;
  a.href=url;
  a.target="_blank";
  a.rel="noopener";
  return a;
}
function button(title,action) {
  const b=document.createElement("button");
  b.textContent=title;
  b.onclick=action;
  return b;
}
function pause() {
  cancelAnimationFrame(animation);
  animation=0;
  $("play").textContent=elapsedMs?"▶ Resume":"▶ Replay";
}
function drawFrame(index,growth=1) {
  const year=years[index];
  const frame=index<years.length-1||growth<1?{year,growth}:null;
  towers=drawSkyline(canvas,profile,lighting(),featured,"",frame);
  watermark(canvas);
  $("year").value=index;
  $("when").textContent=frame?(year??"Undated"):"All";
  $("year").setAttribute("aria-valuetext",frame?$("when").textContent:"Full skyline");
}
function render() {
  elapsedMs=0;
  pause();
  canvas.width=Number($("format").value)*2;
  canvas.style.setProperty("--ratio",canvas.width/canvas.height);
  drawFrame(years.length-1);
  updateProfileLink();
  const invite=location.search?`\nBuild your own skyline → ${location.href}`:"";
  $("captionText").value=customCaption??(caption+invite);
}
$("format").onchange=render;
const styleOptions=[...$("architecture").querySelectorAll("input")];
for(const option of styleOptions) {
  const preview=document.createElement("canvas");
  preview.width=160;
  preview.height=80;
  preview.setAttribute("aria-hidden","true");
  option.after(preview);
  drawStylePreview(preview,option.value);
}
function updateProfileLink() {
  $("embed").hidden=profile.local||profile.ids.includes(",")||profile.works.length!==records.length;
  if(profile.local) {
    history.replaceState(null,"","/");
    $("linkNote").textContent="Local import · download before leaving. No share URL.";
    return;
  }
  const params=new URLSearchParams({person:profile.ids});
  if(profile.architecture!=="signature") params.set("style",profile.architecture);
  params.set("light",lighting());
  params.set("format",$("format").value);
  const included=new Set(profile.works);
  const omitted=records.filter(w=>!included.has(w)).map(workId);
  if(omitted.length) params.set("omit",omitted.join(","));
  if($("story").value==="journey") params.set("story","journey");
  if($("story").value==="custom") params.set("picks",featured.map(workId).join(","));
  if(params.toString().length>7000) {
    history.replaceState(null,"","/");
    $("linkNote").textContent="Too many edits for a link. Download your poster instead.";
    return;
  }
  $("linkNote").textContent="";
  history.replaceState(null,"",`/?${params}`);
}
$("embed").onclick=()=>{
  const params=new URLSearchParams({style:profile.architecture,light:lighting()});
  const image=`${location.origin}/card/${profile.ids}.png?${params}`;
  $("embedCode").value=`[![Research Skyline](${image})](${location.href})`;
  $("embedStatus").textContent="";
  $("embedDialog").showModal();
};
$("closeEmbed").onclick=()=>$("embedDialog").close();
$("copyEmbed").onclick=async()=>{
  try {
    await navigator.clipboard.writeText($("embedCode").value);
    $("embedStatus").textContent="Markdown copied.";
  } catch {
    $("embedCode").select();
    $("embedStatus").textContent="Copy the selected Markdown manually.";
  }
};
$("architecture").onchange=event=>{
  profile.architecture=event.target.value;
  render();
};
let elapsedMs=0;
$("year").oninput=()=>{
  const index=Number($("year").value);
  elapsedMs=index===years.length-1?0:(index+1)*duration()/years.length;
  pause();
  drawFrame(index);
};
function duration() {
  return Math.max(3500,Math.min(15000,years.length*1050));
}
function frameAt(elapsed,steps,length) {
  const position=Math.max(0,Math.min(steps,elapsed*steps/length));
  const index=Math.min(steps-1,Math.floor(position));
  const progress=Math.min(1,(position-index)/.9);
  return {index,growth:progress*progress*(3-2*progress)};
}
$("play").onclick=()=>{
  if(animation) return pause();
  const begin=performance.now()-elapsedMs,length=duration();
  let previous=-100;
  function tick(now) {
    if(now-begin>=length) return render();
    if(now-previous>=50) {
      elapsedMs=Math.max(1,now-begin);
      const {index,growth}=frameAt(elapsedMs,years.length,length);
      drawFrame(index,matchMedia("(prefers-reduced-motion: reduce)").matches?1:growth);
      previous=now;
    }
    animation=requestAnimationFrame(tick);
  }
  $("play").textContent="Ⅱ Pause";
  animation=requestAnimationFrame(tick);
};
$("restart").onclick=()=>{
  elapsedMs=0;
  pause();
  $("play").click();
};
const videoSupported=typeof VideoEncoder!=="undefined";
function offerVideo(file) {
  const link=$("videoFile");
  const url=URL.createObjectURL(file);
  link.href=url;
  link.download=file.name;
  const format=file.type==="video/mp4"?"mp4":"webm";
  link.onclick=()=>recordEvent(format);
  if(!appleTouch) {
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    return;
  }
  const dialog=$("videoSave"),share=$("shareVideo"),help=$("videoHelp");
  const files=[file];
  const fallback="Download to Files, open the MP4 in Files, then tap Share → Save Video.";
  const mp4=file.type==="video/mp4";
  share.hidden=!mp4||!navigator.share||!navigator.canShare?.({files});
  help.textContent=!mp4?"This browser created a WebM, which cannot be saved directly to Photos.":
    share.hidden?fallback:"Tap Save to Photos, then choose Save Video in the share sheet.";
  // Encoding outlasts iOS user activation. Share only from a fresh tap.
  share.onclick=async()=>{
    try {
      await navigator.share({files});
      recordEvent(format);
      dialog.close();
    } catch(error) {
      if(error.name!=="AbortError") help.textContent="Sharing failed. "+fallback;
    }
  };
  dialog.onclose=()=>{
    share.onclick=null;
    link.onclick=null;
    link.removeAttribute("href");
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  dialog.showModal();
}
$("closeVideo").onclick=()=>$("videoSave").close();
$("movie").onclick=async()=>{
  const movie=$("movie");
  const output=document.createElement("canvas");
  const data={...profile},steps=years.slice(),length=duration(),light=lighting();
  const picks=featured.slice();
  const name=fileName().slice(0,-4);
  output.width=canvas.width;
  output.height=canvas.height;
  const encoded=document.createElement("canvas");
  encoded.width=output.width===3000?1920:1080;
  encoded.height=Math.round(encoded.width*output.height/output.width/2)*2;
  const ctx=encoded.getContext("2d");
  movie.disabled=true;
  movie.textContent="Preparing…";
  let mux;
  try {
    const {Output,BufferTarget,CanvasSource,Mp4OutputFormat,WebMOutputFormat,canEncodeVideo}=await import("/video.mjs");
    const config={width:encoded.width,height:encoded.height,bitrate:4000000};
    const mp4=await canEncodeVideo("avc",config);
    const target=new BufferTarget();
    mux=new Output({format:mp4?new Mp4OutputFormat():new WebMOutputFormat(),target});
    const track=new CanvasSource(encoded,{codec:mp4?"avc":"vp9",bitrate:config.bitrate});
    const fps=15,frames=Math.ceil(length*fps/1000);
    mux.addVideoTrack(track,{frameRate:fps});
    await mux.start();
    for(let i=0;i<=frames;i++) {
      const {index,growth}=frameAt(i,steps.length,frames);
      drawSkyline(output,data,light,picks,"",i===frames?null:{year:steps[index],growth});
      watermark(output);
      ctx.drawImage(output,0,0,encoded.width,encoded.height);
      await track.add(i/fps,i===frames?2:1/fps);
      if(i%4===0) {
        movie.textContent=`Saving ${Math.floor(100*i/frames)}%`;
        await new Promise(resolve=>setTimeout(resolve,0));
      }
    }
    await mux.finalize();
    offerVideo(new File([target.buffer],name+(mp4?".mp4":".webm"),{type:mp4?"video/mp4":"video/webm"}));
  } catch(error) {
    $("replayHint").textContent=`Video export failed: ${error.message}. Try PNG.`;
    if(mux?.state==="started") await mux.cancel();
  } finally {
    movie.disabled=false;
    movie.textContent="Save replay";
  }
};
$("captionText").oninput=()=>{
  customCaption=$("captionText").value;
  $("copy").textContent="Copy caption";
};
$("resetCaption").onclick=()=>{
  customCaption=null;
  render();
  $("copy").textContent="Copy caption";
};
$("copy").onclick=async()=>{
  try {
    await navigator.clipboard.writeText($("captionText").value);
    $("copy").textContent="Copied!";
  } catch {
    $("captionText").parentElement.open=true;
    $("captionText").select();
    $("copy").textContent="Copy the selected text manually";
  }
};

function inspect(work) {
  selected=work;
  const meta=document.createElement("p");
  meta.textContent=`${work.year||"Undated"} · ${work.count.toLocaleString()} citations · ${work.topic||"Topic unavailable"}`;
  $("paper").replaceChildren(profile.local?work.title:link(`${work.title} ↗`,work.url),meta);
  document.querySelectorAll("#featured button").forEach((b,i)=>b.setAttribute("aria-pressed",featured[i]===work));
  if(!featured.includes(work)) {
    const pin=button("Feature on poster",()=>{
      featured[featured.length-1]=work;
      $("story").value="custom";
      updateFeatured();
      $("sheet").close();
    });
    $("paper").append(pin);
  }
  if(profile.works.length>1) $("paper").append(button("Exclude paper",()=>{
    selectWorks(profile.works.filter(w=>w!==work));
    $("sheet").close();
  }));
}
function explore() {
  const topic=$("topic").value;
  const query=$("findPaper").value.trim().toLowerCase();
  $("papers").replaceChildren(...profile.works.filter(w=>(!topic||w.topic===topic)&&w.title.toLowerCase().includes(query))
    .map(work=>button(`${work.year||"—"} · ${work.title}`,()=>inspect(work))));
}
$("topic").onchange=explore;
$("findPaper").oninput=explore;
function updateFeatured() {
  const mode=$("story").value;
  const works=profile.works;
  if(mode!=="custom") featured=landmarks(works,mode);
  $("hint").textContent=({
    journey:"Earliest year, most cited and latest year in this selection. Overlaps are filled by citation count.",
    impact:"Highest citation counts, with earlier years first in a tie.",
    custom:"Choose which publications to number on the poster. Long titles are shortened on the image."
  })[mode];
  $("picks").replaceChildren();
  $("featured").replaceChildren();
  featured.forEach((work,i)=>{
    const b=button(work.title,()=>inspect(work));
    const n=document.createElement("b");
    n.textContent=i+1;
    b.prepend(n);
    $("featured").append(b);
    if(mode!=="custom") return;
    const select=document.createElement("select");
    select.setAttribute("aria-label",`Landmark ${i+1}`);
    works.forEach((w,j)=>{
      const option=new Option(`${w.year||"—"} · ${w.title}`,j,false,w===work);
      option.disabled=w!==work&&featured.includes(w);
      select.add(option);
    });
    select.onchange=()=>{
      selected=featured[i]=works[Number(select.value)];
      updateFeatured();
      $("picks").children[i].focus({preventScroll:true});
    };
    $("picks").append(select);
  });
  inspect(featured.includes(selected)?selected:featured[0]);
  render();
}
$("story").onchange=updateFeatured;
function build(data,params=new URLSearchParams()) {
  if(!data.works.length) throw Error("No publications listed for this profile. Try another match.");
  profile={...data,works:[...data.works]};
  if(!data.local) profile.ids=data.ids??data.url.split("/").pop();
  records=profile.works;
  customCaption=null;
  $("findPaper").value="";
  $("other").value=data.local?"":profile.ids.split(",").slice(1).join(", ");
  $("combine").hidden=!!data.local;
  $("review").open=false;
  $("reviewStatus").textContent="";
  const requested=params.get("style");
  const option=styleOptions.find(item=>item.value===requested)??styleOptions[0];
  option.checked=true;
  profile.architecture=option.value;
  profile.works.sort((a,b)=>b.count-a.count||(a.year||Infinity)-(b.year||Infinity));
  if(["800","562.5","1500"].includes(params.get("format"))) $("format").value=params.get("format");
  const omit=new Set((params.get("omit")||"").split(","));
  const kept=records.filter(w=>!omit.has(workId(w)));
  $("story").value=params.has("picks")?"custom":params.get("story")==="journey"?"journey":"impact";
  featured=[];
  if(params.has("picks")) featured=restorePicks(kept,params.get("picks").split(",").slice(0,3));
  $("topic").replaceChildren();
  selectWorks(kept.length?kept:records);
  $("choices").hidden=true;
  $("matches").replaceChildren();
  $("status").textContent=kept.length?"":"No shared papers found; showing the full profile.";
  $("workspace").scrollIntoView({block:"start"});
}
function selectWorks(works) {
  if(!works.length) {
    $("reviewStatus").textContent="Keep at least one paper.";
    return;
  }
  profile.works=works;
  years=publicationYears(works);
  if($("story").value==="custom") featured=restorePicks(works,featured.map(workId));
  const selectedWorks=new Set(works);
  const titles=new Set();
  const rows=records.map(w=>{
    const label=document.createElement("label");
    const box=document.createElement("input");
    box.type="checkbox";
    box.checked=selectedWorks.has(w);
    const key=w.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
    const warning=titles.has(key)?"Possible duplicate · ":"";
    titles.add(key);
    label.append(box,`${warning}${w.year??"—"} · ${w.title} · ${w.count}`);
    return label;
  });
  $("records").replaceChildren(...rows);
  $("reviewStatus").textContent="";
  describe(profile);
}
$("apply").onclick=()=>selectWorks(records.filter((_,i)=>$("records").children[i].firstChild.checked));
$("restore").onclick=()=>selectWorks(records);
$("merge").onclick=()=>{
  const extra=$("other").value.split(/[,，\s]+/).filter(Boolean).map(authorId);
  const ids=[...new Set([profile.ids.split(",")[0],...extra])];
  if(ids.includes(undefined)||ids.length>5) {
    $("reviewStatus").textContent="Use up to four additional OpenAlex author IDs.";
    return;
  }
  if(!confirm("Same researcher? Reload these profiles together and reset paper selections?")) return;
  choose(ids.join(","));
  $("status").scrollIntoView({block:"center"});
};
$("import").onclick=()=>{
  clearTimeout(searchTimer);
  request?.abort();
  $("csvError").textContent="";
  $("importer").showModal();
};
$("cancelCsv").onclick=()=>$("importer").close();
$("readCsv").onclick=async()=>{
  const file=$("file").files[0],name=$("author").value.trim();
  try {
    if(!file||!name||file.size>2000000) throw Error("Enter a name and select a CSV up to 2 MB.");
    const parsed=Papa.parse(await file.text(),{header:true,skipEmptyLines:"greedy",delimiter:",",transformHeader:s=>s.trim().toLowerCase()});
    if(parsed.errors.length||parsed.meta.renamedHeaders||parsed.data.length>5000||!parsed.data.length) throw Error("Check CSV formatting (1–5,000 papers).");
    const works=importedWorks(parsed.data);
    build({name,works,total:works.length,source:"CSV",local:true,date:new Date().toISOString().slice(0,10)});
    $("importer").close();
    $("author").value=$("file").value="";
    $("workspace").scrollIntoView();
  } catch(error) {
    $("csvError").textContent=error.message;
  }
};
function describe(data) {
  document.title=(data.local?"":`${data.name} · `)+"Research Skyline";
  const identity=portrait(profile.works);
  $("persona").textContent=identity.title;
  const top=profile.works[0];
  const highlight=top.count?`Most cited here: “${top.title}” (${top.count.toLocaleString()} ${top.count===1?"citation":"citations"}).`:`A landmark: “${top.title}”.`;
  const story=`${identity.story}\n${highlight}`;
  caption=`${profile.name} · ${identity.title}\n${story}\n${data.source} · ${data.date}`;
  $("narrative").textContent=story;
  $("copy").textContent="Copy caption";
  $("year").max=years.length-1;
  const canReplay=years.filter(Boolean).length>=2;
  $("year").disabled=$("play").disabled=!canReplay;
  $("restart").hidden=!canReplay;
  $("movie").hidden=!videoSupported||!canReplay;
  $("replayHint").textContent=canReplay?"":"Replay needs two publication years.";
  $("workspace").hidden=false;
  $("intro").hidden=true;
  $("examples").hidden=true;
  $("researcher").textContent=data.name;
  $("source").replaceChildren(data.local?"CSV":link(data.source,data.url),
    data.ids?.includes(",")?` · ${data.ids}`:"",
    ` · ${data.date} · `+`${data.works.length} of ${data.total} records selected. Verify attribution before sharing.`);
  const topic=$("topic").value;
  const topics=[...new Set(data.works.map(w=>w.topic).filter(Boolean))].sort();
  $("topic").replaceChildren(new Option("All topics",""),...topics.map(t=>new Option(t,t)));
  $("topic").value=topics.includes(topic)?topic:"";
  explore();
  updateFeatured();
}
function hit(e) {
  const x=e.offsetX*canvas.width/canvas.clientWidth;
  const y=e.offsetY*canvas.height/canvas.clientHeight;
  const ctx=canvas.getContext("2d");
  const pins=towers.filter(t=>t.pin);
  const distance=t=>Math.hypot(t.pin.x*2-x,t.pin.y*2-y);
  return pins.sort((a,b)=>distance(a)-distance(b)).find(t=>distance(t)<Math.max(40,20*canvas.width/canvas.clientWidth))
    ??towers.findLast(t=>y>=t.revealTop*2&&ctx.isPointInPath(t.shape,x,y,"evenodd"));
}
canvas.onpointermove=e=>{
  const tower=hit(e);
  canvas.style.cursor=tower?"pointer":"default";
  canvas.title=tower?`${tower.work.title} · ${tower.work.count} citations`:"";
};
canvas.onclick=e=>{
  const tower=hit(e);
  if(tower) {
    inspect(tower.work);
    if(matchMedia("(max-width:800px)").matches) {
      $("sheet").append($("paper"));
      $("sheet").showModal();
    } else $("paper").scrollIntoView({block:"nearest"});
  }
};
$("closeSheet").onclick=()=>$("sheet").close();
$("sheet").onclose=()=>$("paperHome").append($("paper"));
function fileName() {
  return `${profile.name.replace(/[^\p{L}\p{N}]+/gu,"-")}-${lighting()}-${canvas.width}.png`;
}
function watermark(output) {
  const ctx=output.getContext("2d");
  ctx.save();
  const scale=output.width>2000?3.5:output.width>1200?2.6:2;
  ctx.setTransform(scale,0,0,scale,output.width-36-215*scale,1456);
  ctx.fillStyle="rgba(9,25,48,.78)";
  ctx.beginPath();
  ctx.roundRect(0,0,215,32,16);
  ctx.fill();
  ctx.fillStyle="#79e4d4";
  ctx.fillRect(14,15,4,9);
  ctx.fillRect(20,7,4,17);
  ctx.fillRect(26,11,4,13);
  ctx.fillStyle="#fffaf0";
  ctx.font="600 16px system-ui";
  ctx.textAlign="left";
  ctx.fillText("researchskyline.fun",38,22,165);
  ctx.restore();
}
$("closePhoto").onclick=()=>$("photo").close();
$("photo").onclose=()=>{
  URL.revokeObjectURL($("photoImage").src);
  $("photoImage").removeAttribute("src");
};
$("download").onclick=async()=>{
  render();
  const output=canvas;
  if(appleTouch) {
    const name=fileName();
    $("download").disabled=true;
    try {
      const blob=await new Promise(resolve=>output.toBlob(resolve,"image/png"));
      if(!blob) {
        $("photoHint").textContent="Could not create the PNG. Try again.";
        return;
      }
      const files=[new File([blob],name,{type:"image/png"})];
      try {
        if(navigator.share&&navigator.canShare?.({files})) {
          await navigator.share({files});
          recordEvent("png");
          return;
        }
      } catch(error) {
        if(error.name==="AbortError") return;
        console.warn("Image sharing unavailable:",error.name);
      }
      $("photoImage").src=URL.createObjectURL(blob);
      $("photo").showModal();
      recordEvent("png-preview");
    } finally {
      $("download").disabled=false;
    }
    return;
  }
  const a=document.createElement("a");
  a.href=output.toDataURL();
  a.download=fileName();
  a.click();
  recordEvent("png");
};
async function load(url,message,done,headers) {
  request?.abort();
  request=new AbortController();
  const {signal}=request;
  $("status").textContent=message;
  try {
    const response=await fetch(url,{signal,headers});
    const data=await response.json();
    if(!response.ok) {
      const id=response.headers.get("X-Request-Id");
      const reference=id?` · Request ID: ${id}`:"";
      throw Error(data.error+reference);
    }
    if(!signal.aborted) done(data);
  } catch(error) {
    if(!signal.aborted) $("status").textContent=error.message;
  }
}
function choose(id,params) {
  clearTimeout(searchTimer);
  $("choices").hidden=true;
  load(`/api/skyline?person=${encodeURIComponent(id)}`,"Loading publications…",data=>build(data,params));
}
let searchTimer,people=[];
const authorId=value=>value.match(/^(?:https?:\/\/(?:www\.)?openalex\.org\/)?(A\d{1,15})\/?$/i)?.[1].toUpperCase();
function showResults() {
  const term=$("refine").value.trim().toLowerCase();
  const matches=people.filter(p=>[p.name,p.id,p.topic,p.orcid,...p.affiliations].some(s=>s?.toLowerCase().includes(term)));
  $("choices").hidden=!people.length;
  $("refine").hidden=people.length<2;
  $("matches").replaceChildren();
  $("status").textContent=!people.length?"No profiles found. Try a name alone, ORCID or OpenAlex ID.":
    !matches.length?"No matches in these results. Try a shorter filter.":
    `Choose a profile · ${matches.length} ${matches.length===1?"match":"matches"}`;
  for(const person of matches) {
    const b=button(person.name,()=>choose(person.id));
    const affiliation=document.createElement("span");
    const ranked=person.affiliations.slice().sort((a,b)=>Number(b.toLowerCase().includes(term))-Number(a.toLowerCase().includes(term)));
    affiliation.textContent=ranked.slice(0,2).join(" · ")||"Affiliation unavailable";
    const meta=document.createElement("span");
    meta.textContent=`${person.count.toLocaleString()} works · ${person.citations.toLocaleString()} citations · ${person.id}${person.orcid?` · ${person.orcid}`:""}`;
    b.append(affiliation);
    if(person.topic) {
      const topic=document.createElement("span");
      topic.textContent=person.topic;
      topic.className="subject";
      b.append(topic);
    }
    b.append(meta);
    $("matches").append(b);
  }
  $("matches").scrollTop=0;
}
function search(submitted=false) {
  clearTimeout(searchTimer);
  const name=$("name").value.trim();
  if(!name) {
    $("status").textContent="Enter a name, ORCID or OpenAlex ID.";
    return;
  }
  const direct=authorId(name);
  if(direct) return choose(direct);
  $("choices").hidden=true;
  const params=new URLSearchParams({name});
  load(`/api/people?${params}`,"Looking up researchers…",setMatches,
    {"X-Search-Mode":submitted?"submit":"suggest"});
}
function setMatches(results) {
  people=results;
  $("refine").value="";
  showResults();
}
$("refine").oninput=showResults;
$("search").onsubmit=e=>{
  e.preventDefault();
  search(true);
};
$("name").oninput=e=>{
  clearTimeout(searchTimer);
  request?.abort();
  $("choices").hidden=true;
  $("status").textContent="";
  const value=$("name").value.trim();
  if(!e.isComposing&&value.length>=3&&!authorId(value)&&!/^https?:|^\d/.test(value)) {
    searchTimer=setTimeout(search,420);
  }
};
document.onkeydown=e=>{
  if(document.querySelector("dialog[open]")) return;
  if(e.key==="Escape") {
    clearTimeout(searchTimer);
    request?.abort();
    $("choices").hidden=true;
    $("status").textContent="";
  }
  if($("choices").hidden||!["ArrowDown","ArrowUp"].includes(e.key)) return;
  const fields=[$("name"),...$("matches").querySelectorAll("button")];
  const index=fields.indexOf(e.target);
  if(index<0&&e.target!==$("refine")) return;
  e.preventDefault();
  fields[Math.max(0,Math.min(fields.length-1,Math.max(index,0)+(e.key==="ArrowDown"?1:-1)))].focus();
};
const id=new URLSearchParams(location.search).get("person");
if(id) choose(id,initial);
