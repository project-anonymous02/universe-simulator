import type { Body, BodyKind, Vec3 } from './types';
import { seededRandom } from './random';
const palette = ['#8bc5ff','#f8c77e','#ff8d75','#c3a6ff','#77e6d1','#f3e8bd'];
function body(id:string,name:string,kind:BodyKind,mass:number,radius:number,p:Vec3,v:Vec3,color:string):Body {return {id,name,kind,mass,radius,position:p,velocity:v,color,trail:[]};}
export function createSolarSystem():Body[] {
  const r=seededRandom(42); const result=[body('sol','Sol','star',1500,2.2,{x:0,y:0,z:0},{x:0,y:0,z:0},'#ffd27d')];
  const planets=[['Mercury',8,5,0.018],['Venus',13,7,0.014],['Earth',19,8,0.011],['Mars',26,6,0.009],['Jupiter',38,17,0.006],['Saturn',51,14,0.005],['Uranus',64,11,0.004],['Neptune',77,11,0.003]] as const;
  planets.forEach(([name,dist,mass,speed],i)=>{const a=r()*Math.PI*2;const tilt=(r()-.5)*.12;result.push(body(name.toLowerCase(),name,'planet',mass,0.48+i*.045,{x:Math.cos(a)*dist,y:tilt*dist,z:Math.sin(a)*dist},{x:-Math.sin(a)*speed*dist,y:0,z:Math.cos(a)*speed*dist},palette[i%palette.length]));});
  return result;
}
export function createGalaxy(seed=17,count=180):Body[] {
  const rand=seededRandom(seed);const out:Body[]=[];
  for(let i=0;i<count;i++){const arm=i%4;const radius=3+Math.pow(rand(),.62)*52;const angle=arm*Math.PI/2+radius*.19+(rand()-.5)*.5;const y=(rand()-.5)*Math.min(3,radius*.08);const mass=1+rand()*4;out.push(body('star-'+i,'Stellar object '+(i+1),'star',mass,.12+rand()*.16,{x:Math.cos(angle)*radius,y,z:Math.sin(angle)*radius},{x:-Math.sin(angle)*.018*radius,y:0,z:Math.cos(angle)*.018*radius},palette[Math.floor(rand()*palette.length)]));}
  out.push(body('galaxy-core','Galactic core','black-hole',900,2.1,{x:0,y:0,z:0},{x:0,y:0,z:0},'#b9a0ff'));return out;
}
export function createEmptyUniverse():Body[] {return [body('singularity','Primordial seed','black-hole',1200,1.5,{x:0,y:0,z:0},{x:0,y:0,z:0},'#b99cff')];}
