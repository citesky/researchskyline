import {test} from "node:test";
import assert from "node:assert/strict";
import {once} from "node:events";
import {loadImage} from "@napi-rs/canvas";

test("cards validate the profile, render both themes and reuse cached data",async t=>{
  process.env.PORT="0";
  process.env.HOST="127.0.0.1";
  const {server}=await import("./server.js");
  t.after(()=>server.close());
  if(!server.listening) await once(server,"listening");
  const request=globalThis.fetch;
  const get=path=>request(`http://127.0.0.1:${server.address().port}/card/${path}`);
  const upstream=t.mock.method(globalThis,"fetch",async url=>{
    if(url.pathname==="/works") {
      const results=url.searchParams.get("filter")==="author.id:A1"?
        [{id:"W1",title:"Paper",publication_year:2020,cited_by_count:3}]:[];
      return Response.json({meta:{count:results.length},results});
    }
    return Response.json({id:url.pathname.split("/").pop(),display_name:"Example"});
  });
  for(const path of ["name.png","A1.png?style=unknown","A1.png?light=night"]) {
    assert.equal((await get(path)).status,400);
  }
  assert.equal(upstream.mock.callCount(),0);
  const response=await get("A1.png");
  assert.equal(response.headers.get("content-type"),"image/png");
  assert.equal(response.headers.get("cache-control"),"public, max-age=3600");
  const png=Buffer.from(await response.arrayBuffer());
  const image=await loadImage(png);
  assert.deepEqual([image.width,image.height],[1200,800]);
  const sunrise=await get("A1.png?light=sunrise&style=glass");
  assert.equal(sunrise.status,200);
  assert(!png.equals(Buffer.from(await sunrise.arrayBuffer())));
  assert.equal(upstream.mock.callCount(),2);
  assert.equal((await get("A2.png")).status,404);
});
