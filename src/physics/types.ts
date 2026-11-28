export type Vec3 = { x: number; y: number; z: number };
export type BodyKind = 'star' | 'planet' | 'black-hole' | 'neutron-star';
export interface Body {
  id: string; name: string; kind: BodyKind; mass: number; radius: number;
  position: Vec3; velocity: Vec3; color: string; trail: Vec3[];
}
export interface PhysicsConfig {
  gravitationalConstant: number; softening: number; timeScale: number;
  expansionRate: number; expansionEnabled: boolean;
}
export interface UniverseState { bodies: Body[]; elapsed: number; step: number; paused: boolean; }
