// GLSL for the hand-drawn look. Kept apart from the material factory so each file stays readable.

const noise = /* glsl */ `
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise3(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
`;

export const surfaceVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vPosW;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosW = world.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const surfaceFragment = /* glsl */ `
  uniform vec3 uTint;
  uniform vec3 uPaper;
  uniform vec3 uInk;
  uniform vec3 uLightDir;
  uniform float uColourIn;
  uniform float uPixelRatio;
  uniform float uFloor;
  uniform sampler2D uMap;
  uniform float uUseMap;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  varying vec2 vUv;
  ${noise}

  // 1.0 on a pencil stroke, 0.0 between strokes. Strokes wobble a little so they look hand-drawn.
  float hatch(vec2 p, float angle, float spacing) {
    vec2 d = vec2(cos(angle), sin(angle));
    float t = dot(p, d) + sin(dot(p, vec2(-d.y, d.x)) * 0.08) * 1.2;
    float dist = abs(fract(t / spacing) - 0.5) * spacing;
    return 1.0 - smoothstep(0.35, 1.1, dist);
  }

  void main() {
    vec3 n = normalize(vNormalW);
    float light = clamp(dot(n, normalize(uLightDir)) * 0.5 + 0.5, 0.0, 1.0);
    float shade = 1.0 - light;

    // Marker colour floods in from the bottom, with a ragged noisy edge.
    float rise = clamp((vPosW.y - uFloor) / 3.6, 0.0, 1.0);
    float edge = rise * 0.45 + noise3(vPosW * 3.4) * 0.5;
    float marker = smoothstep(edge - 0.05, edge + 0.05, uColourIn * 1.1);
    vec3 col = mix(uPaper, uTint, marker);

    if (uUseMap > 0.5) {
      vec4 art = texture2D(uMap, vUv);
      col = mix(col, art.rgb, art.a);
    }

    col *= mix(1.0, 0.84, step(0.52, shade));

    vec2 sp = gl_FragCoord.xy / uPixelRatio;
    float strokes = hatch(sp, 0.8, 6.0) * smoothstep(0.5, 0.58, shade)
      + hatch(sp, -0.75, 6.5) * smoothstep(0.68, 0.76, shade);
    col = mix(col, uInk, clamp(strokes, 0.0, 1.0) * 0.6);
    col *= 0.975 + 0.025 * hash3(vec3(floor(sp), 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

// Inverted hull: the back faces pushed outward and painted ink become the outline.
export const outlineVertex = /* glsl */ `
  uniform float uThickness;
  uniform float uSeed;
  ${noise}
  void main() {
    float wobble = 0.7 + noise3(position * 5.0 + uSeed) * 0.6;
    vec3 pushed = position + normal * uThickness * wobble;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pushed, 1.0);
  }
`;

export const outlineFragment = /* glsl */ `
  uniform vec3 uInk;
  void main() {
    gl_FragColor = vec4(uInk, 1.0);
    #include <colorspace_fragment>
  }
`;
