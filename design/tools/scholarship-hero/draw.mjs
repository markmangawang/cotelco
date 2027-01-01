/**
 * Draws the hero picture of /scholarship-program: a tower of books seen from below, with power lines,
 * after the transmission tower of /power-rates.
 *
 *   node design/tools/scholarship-hero/draw.mjs design/media/hero-scholarship.webp
 */
import sharp from "sharp";
const W=1200,H=1000,INK="#15130E"; const out=process.argv[2];
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// camera: low, close, looking up, rolled so the tower leans to the upper left
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
const cam=[-3.1,-0.9,-6.2],aim=[-0.7,5.0,0],roll=-0.52,F=860,CX=480,CY=490;
const f=norm(sub(aim,cam)),r0=norm(cross([0,1,0],f)),u0=cross(f,r0);
const r=r0.map((v,i)=>v*Math.cos(roll)+u0[i]*Math.sin(roll)),u=u0.map((v,i)=>v*Math.cos(roll)-r0[i]*Math.sin(roll));
const pr=p=>{const d=sub(p,cam),z=Math.max(dot(d,f),.05);return [CX+F*dot(d,r)/z,CY-F*dot(d,u)/z,z]};
const pt=p=>pr(p).slice(0,2).map(v=>v.toFixed(1)).join(" ");
const poly=(ps,fill,extra="")=>`<path d="M${ps.map(pt).join("L")}Z" fill="${fill}" ${extra}/>`;
const grey=(v)=>{v=Math.max(0,Math.min(255,v))|0;return `rgb(${v},${v-2<0?0:v-2},${Math.max(0,v-8)})`};
const light=norm([-0.75,-0.1,-0.55]);
/** A turned box: local x (depth), z (length), y up. Faces that look at the camera, with a hook for detail. */
const box=(o,x0,x1,y0,y1,z0,z1,tone,detail)=>{const c=Math.cos(o.a),s=Math.sin(o.a);
 const g=(x,y,z)=>[o.x+x*c-z*s,y,o.z+x*s+z*c];
 const faces=[["x0",[-1,0,0],(a,b)=>g(x0,y0+(y1-y0)*b,z0+(z1-z0)*a)],["x1",[1,0,0],(a,b)=>g(x1,y0+(y1-y0)*b,z0+(z1-z0)*a)],["z0",[0,0,-1],(a,b)=>g(x0+(x1-x0)*a,y0+(y1-y0)*b,z0)],["z1",[0,0,1],(a,b)=>g(x0+(x1-x0)*a,y0+(y1-y0)*b,z1)],["y0",[0,-1,0],(a,b)=>g(x0+(x1-x0)*a,y0,z0+(z1-z0)*b)],["y1",[0,1,0],(a,b)=>g(x0+(x1-x0)*a,y1,z0+(z1-z0)*b)]];
 return faces.map(([k,n,at])=>{const N=[n[0]*c-n[2]*s,n[1],n[0]*s+n[2]*c];if(dot(N,sub(cam,at(.5,.5)))<=0)return "";
  const v=k==="y0"?tone*.34:tone*(.42+.75*Math.max(0,dot(N,light)));
  return poly([at(0,0),at(1,0),at(1,1),at(0,1)],grey(v),`stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"`)+(detail?detail(k,at):"");}).join("");};
const strip=(at,a0,a1,b0,b1,fill,extra="")=>poly([at(a0,b0),at(a1,b0),at(a1,b1),at(a0,b1)],fill,extra);
const books=[];let y=-2.2;const tones=[70,185,48,120,225,60,150,42,205,85,55,170,45,215,75,130,50];
for(let i=0;i<17;i++){const h=.5+rnd()*.32;books.push({y,h,x:(rnd()-.5)*.34,z:(rnd()-.5)*.34,a:(rnd()-.5)*.62+(i%2?.12:-.1),w:1.32+rnd()*.24,l:1.75+rnd()*.3,tone:tones[i],flip:rnd()<.42?1:-1,style:i%4});y+=h;}
const book=b=>{const t=.07,{w,l,y,h,flip:e}=b;let s="";
 const pages=()=>box(b,e<0?-w+.12:-w+.1,e<0?w-.1:w-.12,y+t,y+h-t,-l+.1,l-.1,250,(k,at)=>{if(k[0]==="y")return"";let d="";const n=Math.round(h*26);for(let i=1;i<n;i++){const q=i/n;d+=`M${pt(at(0,q))}L${pt(at(1,q+(rnd()-.5)*.012))}`;}return `<path d="${d}" stroke="${INK}" stroke-opacity=".5" stroke-width="1.3" fill="none"/>`+strip(at,0,1,.78,1,INK,'fill-opacity=".45"');});
 const cover=(a,c)=>box(b,-w,w,a,c,-l,l,b.tone+12);
 const spine=()=>box(b,e*w-(e>0?.1:0),e*w+(e<0?.1:0),y,y+h,-l,l,b.tone+18,(k,at)=>{if(k[0]!=="x")return"";const c=b.tone>140?INK:"#f6f1e4";
  if(b.style===0)return strip(at,.08,.1,0,1,c)+strip(at,.13,.14,0,1,c)+strip(at,.9,.92,0,1,c)+strip(at,.86,.87,0,1,c)+strip(at,.3,.7,.4,.6,c);
  if(b.style===1)return strip(at,.12,.24,0,1,c)+strip(at,.76,.88,0,1,c)+strip(at,.36,.64,.3,.42,c)+strip(at,.42,.58,.56,.66,c);
  if(b.style===2)return [.1,.3,.7,.9].map(a=>strip(at,a-.012,a+.012,0,1,c)).join("")+strip(at,.38,.62,.42,.58,c);
  return strip(at,.06,.94,.12,.18,c)+strip(at,.06,.94,.82,.88,c)+strip(at,.2,.6,.38,.62,c)+strip(at,.68,.76,.38,.62,c);});
 return cover(y+h-t,y+h)+pages()+cover(y,y+t)+spine();};
// The cap on top
const top=y;const cap=(()=>{const o={x:0,z:0,a:.55};let s="";const c=Math.cos(o.a),q=Math.sin(o.a);const g=(x,yy,z)=>[x*c-z*q,yy,x*q+z*c];
 s+=box(o,-2.35,2.35,top+.8,top+.95,-2.35,2.35,150);
 const ring=(rr,yy)=>Array.from({length:40},(_,i)=>[rr*Math.cos(i*Math.PI/20),yy,rr*Math.sin(i*Math.PI/20)]);
 const A=ring(1.02,top),B=ring(1.08,top+.8);for(let i=0;i<40;i++){const j=(i+1)%40,n=[Math.cos((i+.5)*Math.PI/20),0,Math.sin((i+.5)*Math.PI/20)];if(dot(n,sub(cam,A[i]))>0)s+=poly([A[i],A[j],B[j],B[i]],grey(28+95*Math.max(0,dot(n,light))),`stroke="none"`);}
 // The tassel hangs from the board's corner nearest the words
 const [tx,ty]=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>pr(g(a*2.35,top+.85,b*2.35))).sort((p,q)=>p[0]-q[0])[0];
 s+=`<path d="M${tx} ${ty}C${tx-14} ${ty+30} ${tx-8} ${ty+60} ${tx-10} ${ty+92}" stroke="${INK}" stroke-width="7" fill="none"/><path d="M${tx-19} ${ty+88}h18l9 66h-36z" fill="${INK}"/><path d="M${tx-15} ${ty+108}l-4 42M${tx-9} ${ty+108}v42M${tx-3} ${ty+108}l3 42" stroke="#d9d4c8" stroke-width="2"/>`;
 return s;})();
let art=cap+books.slice().reverse().map(book).join("");
// Insulators and wires, tied to the ends of the books
const wire=(x0,y0,x1,y1,sag,w,o=1)=>`<path d="M${x0} ${y0}Q${(x0+x1)/2} ${(y0+y1)/2+sag} ${x1} ${y1}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-opacity="${o}"/>`;
const insulator=(x,y,ang,k,n)=>{let s=`<g transform="translate(${x} ${y}) rotate(${ang}) scale(${k})"><path d="M0 0H${n*13+40}" stroke="${INK}" stroke-width="5"/>`;for(let i=0;i<n;i++)s+=`<ellipse cx="${24+i*13}" cy="0" rx="5" ry="17" fill="${i%2?"#3a372f":INK}"/><path d="M${23+i*13} -11v9" stroke="#d9d4c8" stroke-width="2"/>`;return s+`<circle cx="${n*13+34}" cy="0" r="7" fill="${INK}"/></g>`;};
const corner=(b,sx,sz)=>{const c=Math.cos(b.a),s=Math.sin(b.a),x=sx*b.w,z=sz*b.l;return pr([b.x+x*c-z*s,b.y+b.h*.5,b.z+x*s+z*c]);};
let front="",info=[];
for(const [i,side] of [[16,1],[13,1],[11,1],[9,1],[7,1],[5,1],[12,-1],[10,-1],[8,-1]]){const b=books[i];
 const cs=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,c])=>corner(b,a,c)).sort((p,q)=>side>0?q[0]-p[0]:p[0]-q[0]);const [x,yy,z]=cs[0];info.push([i,side,x|0,yy|0]);
 const k=Math.min(1.7,10.5/z),n=10,ang=side>0?-19+(15-i)*.9:112;const len=(n*13+34)*k,sx=side>0?x-24:x+10,sy=side>0?yy+8:yy-24,ex=sx+len*Math.cos(ang*Math.PI/180),ey=sy+len*Math.sin(ang*Math.PI/180);
 front+=side>0?wire(ex,ey,1260,ey-(1260-ex)*.3,26,3*k)+wire(ex,ey,1260,ey-(1260-ex)*.3+26*k,50,2*k,.7)+insulator(sx,sy,ang,k,n):wire(ex,ey,ex-150,1010,-60,2.2*k,.6)+insulator(sx,sy,ang,k,n);}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".1" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="v" x1="0" x2="0" y1="0" y2="1"><stop offset=".6" stop-color="#fff"/><stop offset=".95" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#s)"/></mask><mask id="n" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#v)"/></mask></defs><g mask="url(#n)"><g mask="url(#m)">${front}</g></g>${art}</svg>`;
await sharp(Buffer.from(svg)).webp({quality:82,alphaQuality:90}).toFile(out);
