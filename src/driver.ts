import * as THREE from "three";

// A stylized geometric likeness using the user's photos as reference.
// No source photos are uploaded or embedded in the public game.
function plaidMaterial() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#c12b32";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "#501e26";
    ctx.fillRect(i * 64, 0, 30, 256);
    ctx.fillRect(0, i * 64, 256, 30);
    ctx.fillStyle = "#1e2028";
    ctx.fillRect(i * 64, 0, 13, 256);
    ctx.fillRect(0, i * 64, 256, 13);
    ctx.fillStyle = "#ed6658";
    ctx.fillRect(i * 64 + 44, 0, 3, 256);
    ctx.fillRect(0, i * 64 + 44, 256, 3);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 1 });
}
export function makeDriver() {
  const driver = new THREE.Group();
  driver.name = "Samit · red plaid";
  const skin = new THREE.MeshStandardMaterial({
    color: 0xa96740,
    roughness: 0.9,
  });
  const hair = new THREE.MeshStandardMaterial({
    color: 0x15191c,
    roughness: 0.95,
  });
  const shirt = plaidMaterial();
  const white = new THREE.MeshStandardMaterial({ color: 0xfff2d8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x30211f });
  function sphere(
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    material: THREE.Material,
  ) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true;
    driver.add(mesh);
    return mesh;
  }
  function block(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
  ) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    driver.add(mesh);
    return mesh;
  }
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.48, 0.48, 4, 12),
    shirt,
  );
  torso.position.set(0, 1.7, 0);
  torso.castShadow = true;
  driver.add(torso);
  sphere(0, 2.23, 0.04, 0.22, 0.22, 0.22, skin);
  sphere(0, 2.75, 0.02, 0.59, 0.66, 0.53, skin);
  sphere(-0.59, 2.73, 0.03, 0.12, 0.19, 0.12, skin);
  sphere(0.59, 2.73, 0.03, 0.12, 0.19, 0.12, skin);
  // A short-sided haircut with a swept-up quiff, rather than a helmet.
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.605, 16, 12, 0, Math.PI * 2, 0, 1.34),
    hair,
  );
  cap.position.set(0, 2.86, 0.015);
  cap.scale.set(1, 1, 0.93);
  driver.add(cap);
  sphere(-0.51, 2.99, -0.05, 0.11, 0.27, 0.4, hair);
  sphere(0.51, 2.99, -0.05, 0.11, 0.27, 0.4, hair);
  const quiff = sphere(-0.12, 3.37, 0.16, 0.43, 0.22, 0.33, hair);
  quiff.rotation.z = -0.24;
  sphere(0.27, 3.32, 0.09, 0.26, 0.18, 0.3, hair);
  for (const side of [-1, 1]) {
    sphere(side * 0.23, 2.81, 0.505, 0.145, 0.085, 0.048, white);
    sphere(side * 0.22, 2.81, 0.55, 0.062, 0.065, 0.025, dark);
    sphere(side * 0.207, 2.83, 0.57, 0.018, 0.02, 0.008, white);
    const brow = block(side * 0.23, 2.96, 0.52, 0.29, 0.055, 0.055, hair);
    brow.rotation.z = side * 0.08;
    const collar = block(side * 0.19, 2.14, 0.29, 0.24, 0.26, 0.16, shirt);
    collar.rotation.z = side * -0.4;
    const arm = block(side * 0.49, 1.63, 0.38, 0.3, 0.36, 0.82, shirt);
    arm.rotation.y = side * 0.28;
    sphere(side * 0.4, 1.55, 0.81, 0.18, 0.17, 0.2, skin);
  }
  sphere(0, 2.64, 0.57, 0.115, 0.17, 0.13, skin);
  sphere(0, 2.42, 0.493, 0.25, 0.115, 0.065, dark);
  // Broad smile, with a warm lower lip and one clean row of teeth.
  sphere(0, 2.445, 0.55, 0.207, 0.048, 0.022, white);
  sphere(0, 2.34, 0.47, 0.2, 0.035, 0.03, skin);
  for (const y of [1.37, 1.59, 1.82, 2.02])
    sphere(0, y, 0.47, 0.025, 0.025, 0.013, dark);
  const pocket = block(0.27, 1.85, 0.43, 0.25, 0.25, 0.04, shirt);
  pocket.rotation.z = -0.03;
  // Black watch band, matching the reference outfit.
  block(-0.43, 1.57, 0.66, 0.34, 0.1, 0.17, dark);
  return driver;
}
export function driverPortrait() {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(192, 192);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8b6558, 2.8));
  const light = new THREE.DirectionalLight(0xffebcf, 2.4);
  light.position.set(-2, 5, 4);
  scene.add(light);
  const driver = makeDriver();
  scene.add(driver);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(0.55, 2.95, 4.3);
  camera.lookAt(0, 2.55, 0);
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL("image/png");
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      for (const material of materials) {
        if ("map" in material)
          (material as THREE.MeshStandardMaterial).map?.dispose();
        material.dispose();
      }
    }
  });
  renderer.dispose();
  renderer.forceContextLoss();
  return url;
}
