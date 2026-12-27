import {test} from "node:test";
import assert from "node:assert/strict";
import {landmarks,portrait,publicationYears,importedWorks,restorePicks} from "./public/landmarks.js";

test("shared picks preserve order, skip omitted or duplicate IDs and fill open slots",()=>{
  const works=Array.from({length:150},(_,i)=>({url:`https://openalex.org/W${i}`}));
  assert.deepEqual(restorePicks(works,["W140","W140","W999","W3"]),[works[140],works[3],works[0]]);
});

test("local records retain undated, uncited papers without inventing public links",()=>{
  const works=importedWorks([{title:" 甲, 乙 ",year:"",citations:"0"}]);
  assert.deepEqual(works,[{title:"甲, 乙",year:null,count:0,topic:null,url:"local:0"}]);
});

test("invalid imports identify the offending record",()=>{
  const valid={title:"Paper",year:"2019",citations:"12"};
  for(const invalid of [{title:" "},{year:"2"},{citations:""},{citations:"-1"},{citations:"1.2"}]) {
    assert.throws(()=>importedWorks([valid,{...valid,...invalid}]),/: 2$/);
  }
});

test("replay groups years and reserves undated records for the full view",()=>{
  const works=[2024,null,2024,2010,2017].map(year=>({year}));
  assert.deepEqual(publicationYears(works),[2010,2017,2024,null]);
});

test("caption uses actual endpoint topics rather than citation order",()=>{
  const works=[{year:2022,topic:"Cloud"},{year:2025,topic:"Agents"},{year:2016,topic:"Networks"}];
  assert.match(portrait(works).story,/Networks \(2016\).*Agents \(2025\)/);
});

test("a lone undated work gets a caption without an invented year",()=>{
  const result=portrait([{year:null,count:0}]);
  assert.equal(result.title,"The trailhead");
  assert.doesNotMatch(result.story,/null|undefined|Infinity/);
});

test("journey links the highest cited entry to the earliest and latest years",()=>{
  const works=[2021,2019,2022,2014,2025].map(year=>({year}));
  assert.deepEqual(landmarks(works,"journey"),[works[3],works[0],works[4]]);
  assert.deepEqual(landmarks(works,"impact"),works.slice(0,3));
});

test("overlapping milestones use distinct papers without dropping undated work",()=>{
  const works=[{year:2020},{year:2020},{year:null}];
  assert.deepEqual(landmarks(works,"journey"),works);
  assert.deepEqual(landmarks(works.slice(2),"journey"),[works[2]]);
});
