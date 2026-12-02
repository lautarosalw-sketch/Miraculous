import * as THREE from 'three';

export class Marinette {
  constructor() {
    this.group = new THREE.Group();
    this.isLadybug = false;

    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xf2b6a0
    });

    const hairMaterial = new THREE.MeshStandardMaterial({
      color: 0x24150f
    });

    const shirtMaterial = new THREE.MeshStandardMaterial({
      color: 0xf5f5f5
    });

    const pantsMaterial = new THREE.MeshStandardMaterial({
      color: 0x3155a6
    });

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 24),
      bodyMaterial
    );

    head.position.y = 1.65;
    this.group.add(head);

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 24, 24),
      hairMaterial
    );

    hair.scale.set(1, 1.05, 0.7);
    hair.position.set(0, 1.72, -0.08);
    this.group.add(hair);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.8, 0.4),
      shirtMaterial
    );

    body.position.y = 1.05;
    this.group.add(body);

    const pants = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.55, 0.38),
      pantsMaterial
    );

    pants.position.y = 0.48;
    this.group.add(pants);

    const legGeometry = new THREE.BoxGeometry(0.22, 0.55, 0.25);

    const leftLeg = new THREE.Mesh(
      legGeometry,
      pantsMaterial
    );

    leftLeg.position.set(-0.17, 0.05, 0);
    this.group.add(leftLeg);

    const rightLeg = new THREE.Mesh(
      legGeometry,
      pantsMaterial
    );

    rightLeg.position.set(0.17, 0.05, 0);
    this.group.add(rightLeg);

    this.group.userData.character = 'Marinette';
  }

  transform() {
    this.isLadybug = !this.isLadybug;

    if (this.isLadybug) {
      this.group.traverse(obj => {
        if (obj.isMesh && obj.material) {
          if (obj.material.color) {
            obj.material.color.set(0xd91e32);
          }
        }
      });

      this.group.userData.character = 'Ladybug';
    } else {
      this.group.userData.character = 'Marinette';
    }
  }
}
