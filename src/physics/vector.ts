import type { Vec3 } from './types';
export const vec = (x=0,y=0,z=0): Vec3 => ({x,y,z});
export const add = (a:Vec3,b:Vec3):Vec3 => vec(a.x+b.x,a.y+b.y,a.z+b.z);
export const sub = (a:Vec3,b:Vec3):Vec3 => vec(a.x-b.x,a.y-b.y,a.z-b.z);
export const scale = (a:Vec3,s:number):Vec3 => vec(a.x*s,a.y*s,a.z*s);
export const lengthSq = (a:Vec3):number => a.x*a.x+a.y*a.y+a.z*a.z;
export const length = (a:Vec3):number => Math.sqrt(lengthSq(a));
export const normalize = (a:Vec3):Vec3 => {const l=length(a)||1;return scale(a,1/l);};
export const distance = (a:Vec3,b:Vec3):number => length(sub(a,b));
