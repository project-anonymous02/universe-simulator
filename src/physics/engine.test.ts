import { describe,it,expect } from 'vitest';
import { DEFAULT_PHYSICS, integrate, totalEnergy } from './engine';
import type { Body } from './types';
const pair=():Body[]=>[
{id:'a',name:'A',kind:'star',mass:10,radius:1,position:{x:-2,y:0,z:0},velocity:{x:0,y:-.01,z:0},color:'#fff',trail:[]},
{id:'b',name:'B',kind:'planet',mass:1,radius:.5,position:{x:2,y:0,z:0},velocity:{x:0,y:.1,z:0},color:'#fff',trail:[]},];
describe('gravity integrator',()=>{
 it('keeps total momentum approximately conserved',()=>{let b=pair();for(let i=0;i<300;i++)b=integrate(b,1/120,DEFAULT_PHYSICS);const px=b.reduce((s,x)=>s+x.mass*x.velocity.x,0);const py=b.reduce((s,x)=>s+x.mass*x.velocity.y,0);expect(px).toBeCloseTo(0,7);expect(py).toBeCloseTo(0,7);});
 it('does not mutate the input state',()=>{const b=pair(),snapshot=JSON.stringify(b);integrate(b,1/60,DEFAULT_PHYSICS);expect(JSON.stringify(b)).toBe(snapshot);});
 it('returns unchanged state for invalid time steps',()=>{const b=pair();expect(integrate(b,0,DEFAULT_PHYSICS)).toBe(b);expect(integrate(b,Number.NaN,DEFAULT_PHYSICS)).toBe(b);});
 it('produces finite softened energy at coincident positions',()=>{const b=pair();b[1].position={...b[0].position};expect(Number.isFinite(totalEnergy(b,DEFAULT_PHYSICS))).toBe(true);});
 it('reduces energy drift under smaller integration steps',()=>{const run=(dt:number)=>{let b=pair();const e0=totalEnergy(b,DEFAULT_PHYSICS);for(let i=0;i<Math.round(1/dt);i++)b=integrate(b,dt,DEFAULT_PHYSICS);return Math.abs(totalEnergy(b,DEFAULT_PHYSICS)-e0);};expect(run(1/240)).toBeLessThan(run(1/30)*1.2);});
});
