import * as THREE from "three";

export class HelixCurve extends THREE.Curve<THREE.Vector3> {
  constructor(
    public radius = 16,
    public height = 42,
    public turns = 9,
  ) {
    super();
  }
  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    const angle = t * this.turns * Math.PI * 2;
    return optionalTarget.set(
      Math.cos(angle) * this.radius,
      (t - 0.5) * this.height,
      Math.sin(angle) * this.radius,
    );
  }
}
