import * as THREE from "three";

const RADIUS = 50;

// Every star lands independently of the rest, which is what makes a sky look like
// one: clumps, gaps, and nothing the eye can join up. The old field placed star i
// with sines of i, so neighbours in the list were neighbours on screen and read as
// dotted arcs.
const makeStars = (count = 6000) => {
  const rand = THREE.MathUtils.seededRandom;
  rand(7); // seeded: random, but the same sky on every visit

  const position = new Float32Array(count * 3);
  const flux = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    // height and bearing drawn separately comes out even over a sphere
    const y = rand() * 2 - 1;
    const bearing = rand() * Math.PI * 2;
    const flat = Math.sqrt(1 - y * y);
    position[i * 3] = Math.cos(bearing) * flat * RADIUS;
    position[i * 3 + 1] = y * RADIUS;
    position[i * 3 + 2] = Math.sin(bearing) * flat * RADIUS;
    // brightness follows real star counts: twice as bright, 2.8 times as rare
    flux[i] = Math.min(40, (1 - rand()) ** (-2 / 3));
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("flux", new THREE.BufferAttribute(flux, 1));

  // PointsMaterial draws equal squares; this gives each star its own size and
  // brightness, and a soft round edge.
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { pixelRatio: { value: 1 } },
    vertexShader: `
      attribute float flux;
      uniform float pixelRatio;
      varying float light;
      void main() {
        light = min(1.0, 0.2 + 0.13 * flux);
        gl_PointSize = (2.4 + 1.1 * sqrt(flux)) * pixelRatio;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying float light;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(0.95, 0.95, 1.0, light * exp(-5.0 * d * d));
      }
    `,
  });

  return new THREE.Points(geometry, material);
};

export default makeStars;
