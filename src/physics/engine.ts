import type { Body, PhysicsConfig, Vec3 } from './types';
import { add, scale, sub, vec } from './vector';
export const DEFAULT_PHYSICS:PhysicsConfig={gravitationalConstant:0.0008,softening:0.8,timeScale:1,expansionRate:0.00012,expansionEnabled:false};
function acceleration(bodies:Body[],index:number,cfg:PhysicsConfig):Vec3 {
 const a=vec();const target=bodies[index];
 for(let j=0;j<bodies.length;j++){if(j===index)continue;const other=bodies[j];const d=sub(other.position,target.position);const r2=d.x*d.x+d.y*d.y+d.z*d.z+cfg.softening*cfg.softening;const inv=Math.pow(r2,-1.5);const f=cfg.gravitationalConstant*other.mass*inv;a.x+=d.x*f;a.y+=d.y*f;a.z+=d.z*f;}
 return a;
}
/** Velocity-Verlet integration with Plummer softening to avoid singular close encounters. */
export function integrate(bodies:Body[],dt:number,cfg:PhysicsConfig):Body[] {
 if(!Number.isFinite(dt)||dt<=0)return bodies;
 const h=Math.min(dt*cfg.timeScale,.08);const before=bodies.map((b,i)=>({a:acceleration(bodies,i,cfg),v:b.velocity}));
 const moved=bodies.map((b,i)=>{const a=before[i].a;const p=add(b.position,add(scale(b.velocity,h),scale(a,.5*h*h)));return {...b,position:p};});
 const next=moved.map((b,i)=>{const a1=acceleration(moved,i,cfg);const v=add(before[i].v,scale(add(before[i].a,a1),.5*h));let p=b.position;if(cfg.expansionEnabled){const k=1+cfg.expansionRate*h;p=scale(p,k);}
 const trail=[...b.trail,{...p}].slice(-90);return {...b,position:p,velocity:v,trail};});return next;
}
export function totalEnergy(bodies:Body[],cfg:PhysicsConfig):number {
 let e=0;for(let i=0;i<bodies.length;i++){const b=bodies[i];e+=.5*b.mass*(b.velocity.x**2+b.velocity.y**2+b.velocity.z**2);for(let j=i+1;j<bodies.length;j++){const o=bodies[j],dx=o.position.x-b.position.x,dy=o.position.y-b.position.y,dz=o.position.z-b.position.z;const r=Math.sqrt(dx*dx+dy*dy+dz*dz+cfg.softening**2);e-=cfg.gravitationalConstant*b.mass*o.mass/r;}}return e;
}
