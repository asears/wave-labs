import * as THREE from "three";
import type { OverlayMode } from "../data/types";

export function createOverlayMaterial(mode: OverlayMode): THREE.ShaderMaterial | null {
  if (mode === "none") {
    return null;
  }

  const modeStrength =
    mode === "film" ? 0.35 :
    mode === "halftone" ? 0.6 :
    0.75;

  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uStrength: { value: modeStrength }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uStrength;

      float noise(vec2 p) {
        return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
      }

      void main() {
        float vignette = smoothstep(0.75, 0.2, distance(vUv, vec2(0.5)));
        float grain = noise(vUv * 380.0 + uTime * 0.25) * 0.3;
        float halftone = step(0.55, fract((vUv.x + vUv.y) * 60.0));

        vec3 tint = vec3(0.36, 0.29, 0.2);
        float alpha = (0.25 * vignette + grain * 0.25 + halftone * 0.12) * uStrength;
        gl_FragColor = vec4(tint, alpha);
      }
    `
  });
}
