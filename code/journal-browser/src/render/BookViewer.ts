import * as THREE from "three";

export class BookViewer {
  private readonly group: THREE.Group;
  private readonly pagesMesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>;

  constructor() {
    this.group = new THREE.Group();

    const bookBase = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.45, 8.8),
      new THREE.MeshStandardMaterial({ color: 0xc5b299, roughness: 0.95 })
    );
    bookBase.position.y = -0.2;
    this.group.add(bookBase);

    this.pagesMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.0, 8.4),
      new THREE.MeshStandardMaterial({ color: 0xf2ead5, roughness: 0.9 })
    );
    this.pagesMesh.rotation.x = -Math.PI / 2;
    this.pagesMesh.position.y = 0.05;
    this.group.add(this.pagesMesh);

    this.group.rotation.y = -0.2;
  }

  get object3d(): THREE.Group {
    return this.group;
  }

  setTexture(texture: THREE.Texture): void {
    this.pagesMesh.material.map = texture;
    this.pagesMesh.material.needsUpdate = true;
  }

  async loadTexture(path: string): Promise<void> {
    const loader = new THREE.TextureLoader();
    const texture = await loader.loadAsync(path);
    texture.colorSpace = THREE.SRGBColorSpace;
    this.setTexture(texture);
  }

  animate(t: number): void {
    this.group.rotation.y = -0.3 + Math.sin(t * 0.25) * 0.08;
  }
}
