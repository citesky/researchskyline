// Normalized outlines include the crown within the citation height.
const outlines=[
  "M0 1V.74H.1V.52H.2V.32H.33V.17H.44V.1H.48V0H.52V.12H.58V.22H.7V.41H.81V.66H1V1Z",
  "M.2 1C-.07 .6 .04 .25 .5 0C.96 .25 1.07 .6 .8 1Z",
  "M0 1L.14 0H.86L1 1Z M.25 .045H.75L.67 .18H.33Z",
  "M0 1L.32 .06L.48 .22L.6 0H.65L1 1Z",
  "M0 1V.4Q0 .13 .35 0H.65Q1 .13 1 .4V1Z",
  "M0 1V.72H.15V.48H.3V.23H.45V0H1V1Z",
  "M0 1V.34Q0 0 .5 0Q1 0 1 .34V1H.68V.45Q.5 .2 .32 .45V1Z",
  "M0 1L.08 .22L.92 0L1 1Z",
  "M0 1V.04L.22 .17L.5 0L.78 .17L1 .04V1Z",
  "M0 1V.52H.12V.26H.25V.12H.38V0H.62V.12H.75V.26H.88V.52H1V1Z",
  "M0 1V.12C.2 .02 .55 .19 1 0V1Z",
  "M0 1V.22H.13Q.13 0 .5 0Q.87 0 .87 .22H1V1Z",
  "M0 1V.72H.13V.25H.25V.18Q.45 .16 .48 .05V0H.52V.05Q.55 .16 .75 .18V.25H.87V.72H1V1Z",
  "M0 1L.18 .14H.46V0H.54V.14H.82L1 1Z",
  "M0 1V.28L.24 .21V.12H.41V0H.59V.12H.76V.21L1 .28V1Z",
  "M0 1V.21L.68 0H.73L1 .33V1Z",
  "M0 1L.08 0H.6L1 .18V1Z",
  "M0 1V.06L.35 0H.8L1 .06V1Z",
  "M0 1C.08 .72 .04 .45 .07 .19Q.1 0 .5 0Q.9 0 .93 .19C.96 .45 .92 .72 1 1Z",
  "M0 1V.22Q0 0 .5 0Q1 0 1 .22V1Z",
  // Setbacks, lanterns, twin pinnacles and terraced podiums.
  "M0 1V.68H.12V.16H.23V.08H.4V0H.6V.08H.77V.16H.88V.68H1V1Z",
  "M0 1V.23H.08V.08H.16V0H.24V.08H.76V0H.84V.08H.92V.23H1V1Z",
  "M0 1V.54H.14V.28H.24V.19L.5 0L.76 .19V.28H.86V.54H1V1Z",
  "M0 1V.32H.08V.17H.28V.1H.46V0H.54V.1H.72V.17H.92V.32H1V1Z",
  "M0 1V.12H.18V.04H.32V0H.68V.04H.82V.12H1V1Z",
  "M0 1V.75H.16V.53H.25V.1H.34V.05H.45V0H.55V.05H.66V.1H.75V.53H.84V.75H1V1Z",
  "M0 1V.44H.1V.22H.2V.13H.3V.07H.4V.03H.47V0H.53V.03H.6V.07H.7V.13H.8V.22H.9V.44H1V1Z",
  "M0 1V.25H.16V.06H.3V.15H.44V0H.56V.15H.7V.06H.84V.25H1V1Z",
  // Faceted glass towers, split roofs and framed sky gardens.
  "M0 1V.27L.3 0H.7L1 .27V1Z",
  "M0 1V.04L.46 .14V.24H.54V.14L1 0V1Z",
  "M0 1V.18L.38 0H1V1Z M.2 .23H.8V.32H.2Z",
  "M0 1V.35L.16 .08L.84 0L1 .35V1Z",
  "M0 1L.1 .1L.5 0L.9 .1L1 1Z",
  "M0 1V.12L.43 0V.18H.57V.08L1 .2V1Z",
  "M0 1V.64H.08V.13H.21V0H.79V.13H.92V.64H1V1Z M.26 .17H.74V.27H.26Z",
  "M0 1V0H.25L.88 .2V.45H1V1Z",
  // Rounded shoulders, barrel roofs and recessed upper floors.
  "M0 1V.42Q0 .34 .16 .34V.1Q.16 0 .5 0Q.84 0 .84 .1V.34Q1 .34 1 .42V1Z",
  "M0 1V.28C0 .08 .32 0 .8 0H1V1Z",
  "M0 1V.14Q0 0 .16 0H.24Q.5 .17 .76 0H.84Q1 0 1 .14V1Z",
  "M0 1V.25Q0 .15 .23 .15Q.23 0 .5 0Q.77 0 .77 .15Q1 .15 1 .25V1Z",
  "M0 1V.65Q.12 .58 .12 .42V.08Q.12 0 .5 0Q.88 0 .88 .08V.42Q.88 .58 1 .65V1Z",
  "M0 1V.12Q0 0 .22 0Q.44 0 .44 .12V.27H.56V.17Q.56 .05 .78 .05Q1 .05 1 .17V1Z",
  "M0 1V.24Q0 .08 .38 0H.62Q1 .08 1 .24V1Z M.22 .2Q.5 .06 .78 .2V.27H.22Z",
  "M0 1V.18Q0 .1 .17 .1H.35V0H.65V.1H.83Q1 .1 1 .18V1Z"
];
const {Path2D,DOMMatrix,createCanvas}=typeof document==="undefined"?await import("@napi-rs/canvas"):globalThis;
const silhouettes=outlines.map(path=>new Path2D(path));
const cityStyles={
  deco:[0,9,12,5,14,20,21,22,23,24,25,26,27],
  glass:[15,2,7,16,17,28,29,30,31,32,33,34,35],
  curves:[18,4,19,1,10,11,36,37,38,39,40,41,42,43]
};

export function drawStylePreview(canvas,style) {
  const ids=cityStyles[style]??[0,1,7,9,11];
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffdfac";
  [32,53,72,43,28].forEach((height,i)=>{
    ctx.setTransform(27,0,0,height,4+i*31,76-height);
    ctx.fill(new Path2D(outlines[ids[[3,1,0,2,4][i]]]),"evenodd");
  });
}

function hash(value) {
  let n=2166136261;
  for(const char of value) n=Math.imul(n^char.codePointAt(0),16777619);
  return n>>>0;
}

// Reuse the same thin, backlit cloud layer throughout a replay.
let cloudLayer;
function drawClouds(c,width,sun,sunY,morning,identity) {
  const key=`${width}:${sun}:${sunY}:${morning}:${identity}`;
  if(cloudLayer?.key!==key) {
    const layer=createCanvas?createCanvas(Math.ceil(width),620):document.createElement("canvas");
    layer.width=Math.ceil(width);
    layer.height=620;
    const ctx=layer.getContext("2d",{willReadFrequently:true});
    const image=ctx.createImageData(layer.width,layer.height);
    const values=new Float32Array(256*256);
    let seed=identity;
    for(let i=0;i<values.length;i++) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      values[i]=seed/4294967296;
    }
    function noise(x,y) {
      const u=Math.floor(x),v=Math.floor(y);
      const a=((v&255)<<8)+(u&255),b=(a+256)&65535;
      const dx=x-u,dy=y-v;
      return (values[a]*(1-dx)+values[(a+1)&65535]*dx)*(1-dy)
        +(values[b]*(1-dx)+values[(b+1)&65535]*dx)*dy;
    }
    const shade=morning?[121,147,176]:[67,61,110];
    const light=morning?[255,244,221]:[255,166,119];
    for(let y=125;y<605;y++) {
      const band=Math.min(1,(y-125)/135,(605-y)/130);
      for(let x=0;x<layer.width;x++) {
        const u=x/155,v=(y+Math.abs(x-sun)*.09)/(62-y*.078);
        const warp=noise(u*2,v*.65);
        const z=v+warp*.65;
        const density=noise(u,z)*.52+noise(u*3,z*2)*.26+noise(u*9,z*4)*.14+noise(u*22,z*8)*.08;
        if(density<.51) continue;
        const alpha=Math.min(1,(density-.51)*4)*band;
        const glow=Math.max(0,1-Math.hypot((x-sun)/460,(y-sunY)/350));
        const lit=Math.min(1,.17+glow*.9+(1-alpha)*.6+Math.max(0,noise(u,z)-noise(u,z+.14))*2);
        const k=(y*layer.width+x)*4;
        for(let j=0;j<3;j++) image.data[k+j]=shade[j]+(light[j]-shade[j])*lit;
        image.data[k+3]=alpha*(morning?123:159);
      }
    }
    ctx.putImageData(image,0,0);
    cloudLayer={key,layer};
  }
  c.drawImage(cloudLayer.layer,0,0);
}

export function drawSkyline(canvas,{name,works,url,total:available,cover=false,architecture,card=false},lighting="sunset",featured=[],_caption="",frame=null) {
  const morning=lighting==="sunrise"||lighting==="morning";
  const c=canvas.getContext("2d");
  const density=card?1:2;
  c.setTransform(density,0,0,density,0,0);
  const width=canvas.width/density,mid=width/2,portrait=width<1000,story=width<600;
  const identity=hash(url||name);
  const years=works.map(w=>w.year).filter(Boolean);
  const first=Math.min(...years),last=Math.max(...years);
  const peak=works[0].count;
  const visible=frame?.year?works.filter(w=>w.year&&w.year<=frame.year):works;
  const total=visible.reduce((n,w)=>n+w.count,0);
  const towers=[];
  const family=cityStyles[architecture];
  const crown=family?family[0]:[0,12,13,14][identity%4];
  const styles=family?family.slice():outlines.map((_,i)=>i);
  const crownIndex=styles.indexOf(crown);
  [styles[0],styles[crownIndex]]=[crown,styles[0]];
  // Use every silhouette before repeating, independent of replay year.
  for(let i=styles.length-1;i>1;i--) {
    const j=1+hash(`${identity}:${i}`)%i;
    [styles[i],styles[j]]=[styles[j],styles[i]];
  }
  function rect(x,y,w,h,color) {
    c.fillStyle=color;
    c.fillRect(x,y,w,h);
  }
  function wash(y,height,...colors) {
    const g=c.createLinearGradient(0,y,0,y+height);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function text(value,y,font,color=morning?"#133c51":"#fff9eb",limit=width-54) {
    c.textAlign="center";
    c.fillStyle=color;
    c.font=font;
    c.fillText(value,mid,y,limit);
  }
  const variant=hash(`${identity}:light`)%3;
  const radius=story?14:19;
  const scale=cover?(portrait?144:292):portrait?365:432;
  const height=work=>(works.length<5?82:28)+(peak?work.count/peak*scale:0);
  const rows=cover?(portrait?[9,13,18]:[19,26,30,25]):story?[7,10,13,15,17,18,20]:portrait?[9,12,15,18,21,25]:[17,26,32,25];
  // Preserve the landmark district; distribute the remaining papers along denser waterfront rows.
  if(!cover&&works.length>100) {
    const extra=works.length-100;
    const n=Math.min(Math.ceil(extra/40),8);
    for(let i=0;i<n;i++) rows.push(Math.ceil(extra/n));
  }
  const blocks=[];
  let offset=0;
  for(const [row,capacity] of rows.entries()) {
    const count=Math.min(capacity,works.length-offset);
    if(!count) break;
    const stride=cover?width/count:Math.min(135,width/count);
    const base=works.length<5?720:666+row*54/(rows.length-1);
    const lots=layout(count,row).map(slot=>({
      x:mid+(slot-(count-1)/2)*stride,rank:offset++
    }));
    blocks.push({lots,stride,base});
  }
  // Search opposite sides of the full skyline so replay never moves the sun.
  const preferred=cover?28:[21,26,31][variant];
  const targetY=cover?(morning?525:551):(morning?405:510);
  let sun,sunY,best=-Infinity;
  for(let step=10;step<=36;step++) {
    const x=width*(morning?step:100-step)/100;
    let y=targetY;
    for(const {lots,stride,base} of blocks) {
      for(const lot of lots) {
        if(Math.abs(lot.x-x)<stride/2+radius+6) {
          y=Math.min(y,base-height(works[lot.rank])-radius-(cover?12:62));
        }
      }
    }
    const score=y-1.8*Math.abs(step-preferred);
    if(score>best) {
      best=score;
      sun=x;
      sunY=Math.max(235,y);
    }
  }
  const sky=morning
    ? [["#639fd0","#90c2e5"],["#779ccf","#a7c8ea"],["#66a7cb","#97c9e2"]][variant]
      .concat("#c6deed","#f6dfd9","#ffcca3","#ffb478","#f3a570")
    : ["#081936","#20365f","#48598a","#89759d","#dc8086","#fe975e","#ffcc83"];
  rect(0,0,width,1000,wash(0,665,...sky));
  drawClouds(c,width,sun,sunY,morning,identity);
  // Broad low-angle haze and a much tighter glow around the solar disc.
  c.save();
  c.translate(sun,sunY);
  c.scale(1.8,1);
  const haze=c.createRadialGradient(0,0,0,0,0,310);
  haze.addColorStop(0,morning?"#ffdb96cb":"#ffba64da");
  haze.addColorStop(.55,morning?"#ffe2bf55":"#ff9c6342");
  haze.addColorStop(1,morning?"#ffe2bf00":"#ff9c6300");
  rect(-310,-310,620,620,haze);
  c.restore();
  const halo=c.createRadialGradient(sun,sunY,radius,sun,sunY,radius*6);
  halo.addColorStop(0,morning?"#fff2bfb0":"#ffdb8699");
  halo.addColorStop(.25,morning?"#ffebac50":"#ffd47945");
  halo.addColorStop(1,"#ffcf7900");
  rect(sun-radius*6,sunY-radius*6,radius*12,radius*12,halo);
  c.fillStyle=morning?wash(sunY-radius,2*radius,"#fffef6","#fff5ca")
    :wash(sunY-radius,2*radius,"#fff9d8","#ffdf88");
  c.beginPath();
  c.arc(sun,sunY,radius,0,Math.PI*2);
  c.fill();
  if(cover) {
    if(!morning) for(let i=0;i<110;i++) {
      const px=hash(`star:${i}`)%width,py=hash(`sky:${i}`)%400;
      rect(px,py,1.3,1.3,"#fffbdf75");
    }
    for(let i=0;i<width;i+=12) {
      const roof=573+38*Math.sin(i/100)+hash(`haze:${i}`)%75;
      rect(i,roof,16,720-roof,morning?"#7598ad45":"#64436c42");
    }
  }
  if(works.length<10) {
    for(let layer=0;layer<3;layer++) {
      c.beginPath();
      c.moveTo(0,724);
      for(let x=0;x<=width+5;x+=5) {
        const ridge=485+layer*64+Math.sin(x/87+layer)*35+Math.cos(x/43+layer)*12;
        c.lineTo(x,ridge+85*Math.sin(Math.PI*x/width));
      }
      c.lineTo(width,724);
      c.fillStyle=morning?["#719eaa55","#46778788","#275a6d"][layer]:["#6e557955","#4e456888","#253350"][layer];
      c.fill();
    }
  }

  const windowLights=[
    ["#f6dbb5","#ffebcd","#eac4a0","#fff2dc"],
    ["#d1d6d8","#f3eee6","#f6e4c8","#e8ebeb"]
  ];
  // The same cladding catches different ambient light at dawn and dusk.
  const materials=morning
    ? ["#6398ba","#d7c4a8","#356d70","#a46e53","#293c52","#a8b8bd","#756f78"]
    : ["#416789","#ac9076","#215559","#8d5040","#172439","#738295","#554958"];
  function building(work,rank,x,base,slot,row) {
    if(frame?.year&&(!work.year||work.year>frame.year)) return;
    const signature=hash(`${identity}:${work.url||work.title}`);
    const style=styles[rank%styles.length];
    const material=(signature>>>8)%materials.length;
    const cladding=materials[material];
    const masonry=material===1||material===3;
    const office=(signature>>>16)%10<(architecture==="glass"?8:architecture==="deco"?3:5);
    const lights=windowLights[Number(office)];
    const w=slot*(.81+(signature%100)/620);
    const growth=frame&&work.year===frame.year?frame.growth:1;
    const h=height(work);
    if(growth<=0) return;
    const top=base-h;
    const revealTop=base-h*growth;
    const shape=new Path2D();
    shape.addPath(silhouettes[style],new DOMMatrix([w,0,0,h,x-w/2,top]));
    if(rank>=100&&w<20) {
      c.save();
      c.beginPath();
      c.rect(0,revealTop,width,h*growth);
      c.clip();
      c.fillStyle=cladding;
      c.fill(shape,"evenodd");
      c.fillStyle="#0c213b70";
      c.fill(shape,"evenodd");
      if(w>4) {
        c.clip(shape,"evenodd");
        for(let y=5;y<h;y+=8) {
          const bits=signature>>>(y%24);
          if(bits%4) rect(x+w*((bits&4) ? .04 : -.32),top+y,w*.25,1.8,lights[bits%4]+"aa");
        }
      }
      c.restore();
      towers.push({work,shape,x,top,base,style,revealTop});
      return;
    }
    // Keep floors and windows fixed while the reveal edge travels up the facade.
    if(growth<1) {
      c.save();
      c.beginPath();
      c.rect(0,revealTop,width,h*growth);
      c.clip();
    }
    const t=work.year?(work.year-first)/Math.max(1,last-first):0;
    const tint=["#899eae","#77999f","#ba9881","#918c9f"][Math.min(3,Math.floor(4*t))];
    c.save();
    c.clip(shape,"evenodd");
    c.translate(x-w/2,top);
    // Align reflected sky bands across towers, not to each individual roof.
    const right=x<sun;
    const sunWidth=w*(.26+(signature>>>5)%23/100);
    const edge=right?w-sunWidth:sunWidth;
    rect(0,0,w,h,morning?wash(195-top,520,"#86acbf","#557789","#263f55"):wash(195-top,520,"#576988","#303f59","#101d33"));
    rect(0,0,w,h,tint+"38");
    rect(right?edge:0,0,sunWidth,h,morning
      ?wash(210-top,495,"#a4c6d7","#edd9bd","#acb9b8","#58738b")
      :wash(210-top,495,"#8192ad","#a98f93","#d99767","#34364f"));
    rect(right?0:edge,0,w-sunWidth,h,cladding+(masonry?"b5":"86"));
    rect(right?edge:0,0,sunWidth,h,cladding+(masonry?"78":"35"));
    if(h>60) {
      for(let j=0;j<5;j++) {
        const roof=h*(.42+((signature>>>(j*5))&31)/84);
        rect(j*w/5,roof,w/5,h-roof,"#10253d55");
      }
    }
    rect(0,0,w,h,`rgba(10,26,45,${Math.min(.54,row*(morning ? .065 : .11))})`);
    const facade=(signature>>>12)%4;
    const floor=6+facade;
    const columns=Math.max(4,Math.min(16,Math.round(w/6)));
    const bay=w/columns;
    const occupancy=(morning?32:58)+(signature>>>24)%22-(cover||rank>=20?8:0);
    if(w>18) for(let k=1;k<columns;k++) {
      rect(k*bay,0,masonry?1.8:.75,h,masonry?"#ffe1bb4d":"#0c203733");
      if(k%3===0) rect(k*bay+1,0,bay-1,h,"#e0eef915");
    }
    for(let a=floor;a<h-4;a+=floor) {
      const pattern=hash(`${signature}:${a}`);
      if(masonry) rect(0,a-floor*.58,w,floor*.54,"#13223555");
      rect(0,a,w,facade===1?1.5:1,"#0c203742");
      if(a%(floor*10)===0) rect(0,a-2,w,3,"#08173188");
      // Offices share light across suites; apartments have independent windows.
      if(pattern%100>=occupancy) continue;
      const alternate=(pattern>>>8)%(office?4:8)===0;
      const palette=alternate?windowLights[Number(!office)]:lights;
      const start=(pattern>>>12)%columns;
      const span=office?Math.ceil(columns*.38)+(pattern>>>20)%3:2+(pattern>>>20)%3;
      const paneHeight=facade===1?2.8:floor*.46;
      for(let k=0;k<span;k++) {
        const bits=pattern>>>(k*3);
        if(!office&&k&&!(bits&1)) continue;
        const color=palette[office?pattern>>>30:(bits>>>1)%4];
        const left=((start+k)%columns+.16)*bay;
        const paneWidth=bay*(office ? .78 : .56);
        const y=a-paneHeight-1;
        if(rank<20) rect(left-1.5,y-1.5,paneWidth+3,paneHeight+3,color+(morning?"1c":"38"));
        rect(left,y,paneWidth,paneHeight,color+(morning?"d4":(bits&8)?"ff":"d0"));
      }
    }
    rect(edge-1,0,1.5,h,"#13223890");
    rect(edge+.5,0,.8,h,"#ffe7bd88");
    if(architecture==="glass"||style>=28&&style<=35) {
      c.beginPath();
      c.moveTo(0,h*.18);
      c.lineTo(w,0);
      c.lineTo(w,h*.15);
      c.lineTo(0,h*.64);
      c.fillStyle="#c5e1f322";
      c.fill();
    } else if(architecture==="curves"||style>=36) {
      c.strokeStyle="#d5ecfa55";
      c.lineWidth=1;
      for(let y=10;y<h;y+=12+facade*4) {
        c.beginPath();
        c.moveTo(0,y);
        c.quadraticCurveTo(w*.6,y+3,w,y-1);
        c.stroke();
      }
    } else if(rank===0||architecture==="deco"||style>=20&&style<=27) {
      const ribs=h<65?[.32,.68]:facade%2?[.2,.46,.54,.8]:[.2,.34,.46,.54,.66,.8];
      for(const u of ribs) rect(u*w,0,1.4,h,h<65?"#ffe29a24":"#ffe0b762");
      if(h>=65) rect(w*.46,0,w*.08,h*.18,"#fff0d6");
    } else if(style===1) {
      c.lineWidth=1;
      for(let j=-2;j<6;j++) {
        c.beginPath();
        c.moveTo(0,j*h/5);
        c.lineTo(w,(j+2)*h/5);
        c.moveTo(w,j*h/5);
        c.lineTo(0,(j+2)*h/5);
        c.strokeStyle="#d5fcff55";
        c.stroke();
      }
    }
    c.restore();
    if(rank<9) {
      c.save();
      c.clip(shape,"evenodd");
      c.strokeStyle="#ffe5bc99";
      c.lineWidth=1.4;
      c.stroke(shape);
      c.restore();
    }
    if(growth<1) c.restore();
    towers.push({work,shape,x,top,base,style,revealTop});
  }
  // Anchor the tallest papers apart, then distribute the rest in a stable profile-specific order.
  function layout(count,row) {
    const slots=Array.from({length:count},(_,i)=>i);
    if(cover&&!row) return portrait?[1,7,3,5,0,8,2,4,6]:[2,16,4,17,1,12,6,15,0,14,3,18,5,11,8,10,7,13,9];
    const key=i=>hash(`${identity}/block/${row}/${i}`);
    const keys=slots.map(key);
    slots.sort((a,b)=>keys[a]-keys[b]);
    if(row||count<3) return slots;
    const center=Math.round((count-1)*(.32+(hash(`${identity}:center`)%37)/100));
    const left=Math.floor(center*.45),right=Math.ceil(center+(count-1-center)*.55);
    const anchors=identity%2?[center,right,left]:[center,left,right];
    return anchors.concat(slots.filter(i=>!anchors.includes(i)));
  }
  for(const [row,{lots,stride,base}] of blocks.entries()) {
    for(const {x,rank} of lots) {
      building(works[rank],rank,x,base,stride,row);
    }
    if(works.length<5) {
      for(let x=10;x<width;x+=24) {
        if(Math.abs(x-mid)<works.length*68) continue;
        const h=18+hash(`${identity}/${x}`)%48;
        rect(x,716-h,2,h+6,"#183946");
        c.fillStyle=morning?"#276260":"#142c42";
        c.beginPath();
        c.ellipse(x+1,716-h,9,h*.55,0,0,Math.PI*2);
        c.fill();
      }
    }
    rect(0,base,width,64,morning?"#36536b":"#0d203a");
  }
  rect(0,722,width,2,"#efb785");
  if(!morning&&!cover&&works.length>=10) {
    for(let x=6;x<width;x+=14) {
      if(hash(`${identity}:pier:${x}`)%5===0) continue;
      rect(x-3,715,9,6,"#f6dbb530");
      rect(x,717,3,2,"#ffebcd");
    }
  }
  rect(0,724,width,276,morning?wash(724,145,"#91b2c6","#c0d3df","#e0edf0"):wash(724,145,"#795e72","#233857","#0d1e38"));
  c.globalAlpha=.36;
  for(let j=0;j<122;j+=3) {
    const shift=Math.sin(j*5)*j*.075;
    c.drawImage(canvas,0,(718-j)*density,canvas.width,3*density,shift,724+j,width,3);
  }
  c.globalAlpha=1;
  for(let j=0;j<62;j++) {
    const bits=hash(`${identity}:glint:${j}`);
    const len=3+(bits%42);
    const drift=((bits>>>10)%101-50)*(.32+j/70);
    rect(sun+drift-len/2,725+j*1.36,len,.6+(bits%3)*.5,morning?"#fff5c5cc":"#ffce79cf");
  }
  rect(0,724,width,276,morning?wash(724,120,"#e0edf000","#e0edf099","#e0edf0"):wash(724,120,"#0d1e3800","#0d1e3899","#0d1e38"));
  if(cover) return towers;

  const range=years.length?`\u2003${first===last?first:`${first} to ${last}`}`:"";
  text(`RESEARCH SKYLINE${range}`,portrait?58:41,"bold 23px monospace",morning?"#234f67":"#ffdeac");
  text(name,portrait?146:112,`bold ${width<600?62:76}px Georgia`);
  const coverage=available>works.length?`${works.length} selected works`:`${works.length} ${works.length===1?"work":"works"}`;
  const summary=frame?`${frame.year?`Through ${frame.year}`:"Including undated works"}\u2003${visible.length} of ${works.length} works`:
    `${coverage}\u2003${total.toLocaleString("en-US")} citations`;
  text(summary,portrait?194:155,"30px system-ui");
  if(card) {
    text("researchskyline.fun",778,"bold 23px sans-serif",morning?"#102343":"#fff9eb");
    return towers;
  }
  const ink=morning?"#133c51":"#fff9eb";
  const accent=morning?"#225b72":"#ffcf96";
  function badge(x,y,i) {
    c.fillStyle="#122d45";
    c.strokeStyle="#ffde9f";
    c.lineWidth=2;
    c.beginPath();
    c.arc(x,y,19,0,Math.PI*2);
    c.fill();
    c.stroke();
    c.fillStyle="#fff8db";
    c.font="bold 22px system-ui";
    c.textAlign="center";
    c.fillText(i+1,x,y+8);
  }
  if(frame) {
    const milestone=visible.find(w=>w.year===frame.year);
    text(frame.year??"Undated",835,"bold 70px Georgia",ink);
    const added=visible.filter(w=>w.year===frame.year).length;
    text(`${added} NEW ${added===1?"WORK":"WORKS"}`,876,"bold 19px monospace",accent);
    const headline=milestone.title.length>65?milestone.title.slice(0,62)+"…":milestone.title;
    text(headline,923,"26px Georgia",ink);
    return towers;
  }
  const pins=[];
  featured.forEach((work,i)=>{
    const tower=towers.find(t=>t.work===work);
    const x=Math.max(22,Math.min(width-22,tower.x));
    let y=tower.top-29;
    while(pins.some(p=>Math.hypot(p.x-x,p.y-y)<43)) y-=44;
    tower.pin={x,y};
    pins.push(tower.pin);
    rect(x-1,y,2,tower.top-y,"#ffde9f");
    badge(x,y,i);
    const line=876+(i-(featured.length-1)/2)*64;
    const left=portrait?38:160;
    badge(left,line,i);
    c.font="bold 25px system-ui";
    c.fillStyle=ink;
    c.textAlign="left";
    const title=work.shortTitle||work.title;
    const maxWidth=width-left*2-195;
    let end=Math.min(title.length,180);
    while(end>0&&c.measureText(title.slice(0,end)+(end<title.length?"…":"")).width>maxWidth) end--;
    c.fillText(title.slice(0,end)+(end<title.length?"…":""),left+28,line+7);
    c.font="bold 21px monospace";
    c.fillStyle=accent;
    c.textAlign="right";
    c.fillText(`${work.year||"—"} · ${work.count.toLocaleString("en-US")}`,width-left+12,line+6,169);
  });
  return towers;
}
