import * as THREE from 'three';

export function createParis(scene) {
  scene.background = new THREE.Color(0x87ceeb);

  const ambient = new THREE.HemisphereLight(
    0xffffff,
    0x444444,
    2
  );

  scene.add(ambient);

  const sun = new THREE.DirectionalLight(
    0xffffff,
    2
  );

  sun.position.set(10, 20, 10);
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.MeshStandardMaterial({
      color: 0x4b5563
    })
  );

  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  for (let x = -30; x <= 30; x += 6) {
    for (let z = -30; z <= 30; z += 8) {
      const building = new THREE.Mesh(
        new THREE.BoxGeometry(
          4,
          3 + Math.random() * 5,
          5
        ),
        new THREE.MeshStandardMaterial({
          color: 0xd8c3a5
        })
      );

      building.position.set(
        x,
        building.geometry.parameters.height / 2,
        z
      );

      scene.add(building);
    }
  }

  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 1, 8, 12),
    new THREE.MeshStandardMaterial({
      color: 0x5b3a29
    })
  );

  tower.position.set(10, 4, -15);
  scene.add(tower);
}
