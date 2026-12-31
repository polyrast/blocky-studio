// DEMO FILM (10.0 s, 5 shots): the sleepy one at the soup line, a loud king, a tiny spoon tap, a slow jump, loop
// run: cd reel/engine && S=.5 Q=.8 M=../film_demo.js node render.mjs still out/s 0.6 2.6 5.4 8.2 9.9
import{library}from"./library.js";import{mood,THREE,V3,Wd,mix,cl,ss,eo,io,key,nz,pulse,bl,shk,tk,exp,sin,cos,max,PI}from"./setup.js";import{make,w,g,it,hr}from"./captions.js";
export async function build(F){
 const X=await library(F),{N,J,K,E,st,add,camAt,flare,rg,GB,KB}=X;
 // 1 hook: the sleepy one at the head of the line, half awake, empty bowl
 add(0,1.85,{cast:[N],N:36,R:18,skyR:18,mood:GB,pose:(s,ts,q)=>X.first(ts,q)});
 // 2 the loud king walks up and shouts: "OUT OF MY WAY!"
 add(1.85,3.35,{cast:[K,N],N:32,R:16,skyR:18,mood:KB,wind:[-6,2,-26],pose:(s,ts,q)=>{X.base(KB,"b",K);const m=tk(s,ts,[[.14,.40],[.46,.70],[.76,1.08]],1,6);X.kingAt({hp:[0,-.25,.1],tr:[.18+.06*m,.05*sin(ts*3),0],h:[.10-.16*m,0,.03*sin(ts*21)*m]},{L:.95,R:.95,sl:.55,wide:.35*m,m,bl:[.02,.12],br:[.02,.12]});X.leaf(ts*1.5,[6,17,4],[16,16,16],{n:46,Sz:.8});
  const c=camAt(X.KE(.2,0),[mix(.5,.49,q),mix(.40,.385,q)],mix(17.5,14.4,eo(s/1.2)),.80,.15,33,.24);X.kick(c,ts,.10*m,14);return{...c,focus:V3(8,18,6)}}});
 // 3 tiny move, huge effect: he says "Shh." and taps the king with the spoon. HIT = contact. flash, star, rings, sparks, shake and sound on the same frame
 const HIT=5.35;
 add(3.35,6.05,{cast:[N,K],N:34,R:30,skyR:28,mood:GB,look:{bloom:.55},wind:[2,0,12],pose:(s,ts,q)=>{X.base(GB,"b",N,K,...X.ring);X.ring.forEach(r=>r.visible=false);const u=ts-HIT,f=u>0?1-exp(-u*2.2):0;X.tap(ts,ss(1.65,1.98,s));N.expr({eye:.34});
  X.kingAt({hp:[0,-.2-.5*f,0],tr:[.12-.30*ss(0,.2,u),0,0],h:[.2-.3*ss(0,.15,u),0,0]},{L:1,R:1,m:u>0?.6:.1});const dir=V3(.817,0,.577),P=X.world(K.torso,[0,2.42,2.02]).addScaledVector(dir,-1.5);K.root.position.addScaledVector(dir,95*f);
  X.leaf(ts,[4,13,14],[44,26,36],{n:120});if(u>0){flare(0,P,mix(26,8,cl(u*4)),1.5*exp(-u*6),[1.7,1.45,.95]);for(let i=0;i<3;i++){const r=(u-.05*i)/.7;if(r>0&&r<1)rg(i,P.toArray(),mix(.5,24,eo(r)),1.3*(1-r),[0,-2.186,0],[1.7,1.4,.85])}
   E.sp.set({Kind:0,T:ts,S:HIT-.01,E:HIT+.04,Once:1,C:P.toArray(),Box:[.4,.4,.4],V:[8,7,6],Vr:[20,18,20],Life:.8,Sz:.08,Str:.04,G:[0,-22,0],Drag:.8,Col:[3.4,2.5,1.2],Col2:[2.3,1.2,.3]});X.land(ts,HIT+.02,[K.root.position.x,0,K.root.position.z],1.5)}
  const c=X.mixCam(ts,[[3.35,camAt([4,11,3],[.5,.48],34,-.10,.02,37,.12)],[HIT,camAt([4,11,3],[.5,.48],31,-.05,.03,37,.12)],[HIT+.5,camAt([4,11,3],[.42,.56],50,.10,.06,42,.06),"o"],[6.05,camAt([4,11,3],[.40,.57],53,.14,.06,42,.06)]]);X.kick(c,ts,u>0?.8*exp(-u*6):0,14);return{...c,focus:V3(5,9,10),flash:.5*pulse(ts,HIT,.035)}}});
 // 4 the hero moment in slow motion: rush up, float while the camera keeps moving, full speed into the landing
 const slow=[[6.30,1.15],[6.65,1.1],[6.85,.13],[7.80,.13],[8.00,1.1]];
 add(6.05,9.2,{cast:[N],N:32,R:32,skyR:32,sunSize:.07,mood:GB,slow,look:{bloom:.5,vig:.68},wind:t=>[1,t<6.45?0:t<6.95?-22:14,3],pose:(s,ts,q)=>{X.base(GB,"b",N,...X.ring);X.ring.forEach(r=>r.visible=false);const j=X.jump(N,ts,{a:6.35,T:1.1,h:15});N.root.rotation.y=PI-.35;N.bowl.visible=false;N.expr({eye:mix(.3,.62,j.up),slant:.12*j.up});
  const u=ts-j.land,y=N.root.position.y;if(ts>6.33)X.land(ts,6.35,[0,0,0],.9);if(u>0){X.land(ts,j.land,[0,0,0],1.5);for(let i=0;i<2;i++){const r=(u-.05*i)/.7;if(r>0&&r<1)rg(i,[0,.5,0],mix(2,28,eo(r)),1.1*(1-r),[PI/2,0,0],[1.6,1.3,.9])}}
  X.leaf(ts,[0,14+y*.6,4],[40,34,34],{n:170,V:[1.5,2,1]});const c=camAt([0,10.5+y*.84,0],[mix(.47,.53,q),.47],key(X.rt,[[6.05,30],[6.85,28],[7.75,23],[8.45,20.5],[9.2,31]]),key(X.rt,[[6.05,-.25],[8.45,.32],[9.2,.4]]),key(X.rt,[[6.05,.12],[6.95,.32],[8.45,.40],[8.85,.2],[9.2,.12]]),44,.15,{roll:.05*j.up});X.kick(c,ts,u>0?.7*exp(-u*6):0,13);
  return{...c,focus:V3(0,8+y,2),flash:.2*pulse(ts,j.land,.035)}}});
 // 5 back to the first picture, so the reel loops
 add(9.2,10,{cast:[N],N:36,R:18,skyR:18,mood:GB,pose:(s,ts,q)=>{const t0=ts-9.2;X.base(GB,"b",N,X.cut);X.crowd(t0,i=>({hy:i===0?.25:0}));X.nox(t0,{hx:.13+.05*sin(t0*.9),eye:.32*bl(((t0%2.6)+2.6)%2.6,1.3),bowl:[2.05,1.6,2.5]});X.leaf(t0,[0,13,6],[34,26,30]);
  return{...camAt([0,11.9,0],[mix(.505,.5,q),mix(.485,.50,q)],mix(15,21.5,q),0,-.02,31,.24),focus:V3(0,8,3)}}});
 X.S.sort((a,b)=>a.t0-b.t0);
 // captions: [from, to, [lines], height]. w white, g gold capitals (stressed, shouted), it italic, hr big blue-white (hero)
 const overlay=make([[0,.95,[g("IN THIS TOWN,",113)],365],[.98,1.85,[w("you never wake him.",80)],398],[1.98,2.95,[g("OUT OF MY WAY!",100)]],[3.95,4.55,[hr("Shh.",136)]],[5.55,6.75,[w("He only tapped once.",80)]],[8.6,9.75,[g("AND THAT'S WHY...",96)],398]]);
 return{shots:X.S,enter(){},overlay}}
