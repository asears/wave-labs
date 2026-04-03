import * as THREE from "three";
import { BookViewer } from "./BookViewer";
import { createOverlayMaterial } from "./OverlayShader";
import type { OverlayMode } from "../data/types";

export class SceneRenderer {
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly bookViewer: BookViewer;
  private overlayMesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> | null = null;

  constructor(host: HTMLElement) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#0f1e1d");

    this.camera = new THREE.PerspectiveCamera(55, host.clientWidth / host.clientHeight, 0.1, 100);
    this.camera.position.set(0, 6.4, 10.8);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(this.renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xfff2cf, 0x082020, 1.25);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff0cc, 1.2);
    key.position.set(6, 10, 4);
    this.scene.add(key);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(18, 64),
      new THREE.MeshStandardMaterial({ color: 0x152726, roughness: 0.95, metalness: 0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.45;
    this.scene.add(floor);

    this.bookViewer = new BookViewer();
    this.scene.add(this.bookViewer.object3d);

    window.addEventListener("resize", () => {
      this.camera.aspect = host.clientWidth / host.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(host.clientWidth, host.clientHeight);
    });
  }

  async loadBookPreview(path: string): Promise<void> {
    await this.bookViewer.loadTexture(path);
  }

  setOverlay(mode: OverlayMode): void {
    if (this.overlayMesh) {
      this.scene.remove(this.overlayMesh);
      this.overlayMesh.geometry.dispose();
      this.overlayMesh.material.dispose();
      this.overlayMesh = null;
    }

    const mat = createOverlayMaterial(mode);
    if (!mat) {
      return;
    }

    this.overlayMesh = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), mat);
    this.overlayMesh.position.set(0, 6, -8);
    this.scene.add(this.overlayMesh);
  }

  animate(timeMs: number): void {
    const t = timeMs * 0.001;
    this.bookViewer.animate(t);

    if (this.overlayMesh) {
      this.overlayMesh.material.uniforms.uTime.value = t;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
