// Input is the displayed selection, sorted by citations descending.
export function landmarks(works,mode) {
  if(mode==="impact"||!works.length) return works.slice(0,3);
  const dated=works.filter(w=>w.year);
  const years=dated.map(w=>w.year);
  const picks=new Set([works[0]]);
  if(years.length) {
    picks.add(dated.find(w=>w.year===Math.min(...years)));
    picks.add(dated.find(w=>w.year===Math.max(...years)));
  }

  for(const work of works) {
    if(picks.size>=3) break;
    picks.add(work);
  }
  return [...picks].sort((a,b)=>(a.year||Infinity)-(b.year||Infinity));
}

export function publicationYears(works) {
  const years=[...new Set(works.map(w=>w.year).filter(Boolean))].sort((a,b)=>a-b);
  if(works.some(w=>!w.year)) years.push(null);
  return years;
}

export function portrait(works) {
  const dated=publicationYears(works).filter(Boolean);
  const topics=new Map();
  for(const {topic} of works) {
    if(topic) topics.set(topic,(topics.get(topic)||0)+1);
  }
  const [focus,count]=[...topics].sort((a,b)=>b[1]-a[1])[0]||[];
  const title=works.length<=3?"The trailhead":topics.size>=5&&count<works.length/2?
    "The explorer":count>=works.length/2?"The specialist":dated.length>=5?"The architect":"The collection";
  const span=dated.length>1?` spanning ${dated[0]}–${dated.at(-1)}`:"";
  const story=`${works.length} ${works.length===1?"building, one paper":"buildings, one per work"}${span}.`;
  const start=works.find(w=>w.year===dated[0]&&w.topic);
  const end=works.find(w=>w.year===dated.at(-1)&&w.topic);
  let detail="";
  if(start&&end&&start.topic!==end.topic) {
    detail=` The skyline connects ${start.topic} (${start.year}) with ${end.topic} (${end.year}).`;
  } else if(focus) {
    detail=` ${count} ${count===1?"paper explores":"papers explore"} ${focus}.`;
  }
  return {title,story:story+detail};
}
export function workId(work) {
  return work.url.split("/").pop();
}

export function restorePicks(works,ids) {
  const chosen=ids.map(id=>works.find(w=>workId(w)===id)).filter(Boolean);
  return [...new Set([...chosen,...works.slice(0,3)])].slice(0,3);
}

export function importedWorks(rows) {
  return rows.map((row,i)=>{
    const title=row.title?.trim(),year=row.year?.trim(),count=row.citations?.trim();
    if(!title||!Number.isSafeInteger(Number(count))||!/^\d+$/.test(count)|| (year&&!/^[1-9]\d{3}$/.test(year))) {
      throw new Error(`Invalid CSV record: ${i+1}`);
    }
    return {title,year:year?Number(year):null,count:Number(count),topic:row.topic?.trim()||null,url:`local:${i}`};
  });
}
