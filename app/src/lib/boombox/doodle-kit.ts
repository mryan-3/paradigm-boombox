import { BackSide, Color, DoubleSide, FrontSide, Mesh, ShaderMaterial, Vector3, type BufferGeometry, type Texture } from "three";
import { palette } from "./palette";
import { outlineFragment, outlineVertex, surfaceFragment, surfaceVertex } from "./doodle-shaders";

export type DoodleKit = ReturnType<typeof createDoodleKit>;

/**
 * Makes the hand-drawn materials. Every material shares one set of uniforms,
 * so changing the colour-in amount or the line wobble updates the whole boombox at once.
 */
export function createDoodleKit() {
  const shared = {
    uColourIn: { value: 0 },
    uSeed: { value: 0 },
    uPixelRatio: { value: 1 },
    uLightDir: { value: new Vector3(-0.5, 0.85, 0.7) },
    uPaper: { value: palette.paper },
    uInk: { value: palette.ink },
    uFloor: { value: -1.6 },
  };
  const materials: ShaderMaterial[] = [];
  const outlineByThickness = new Map<number, ShaderMaterial>();

  function surface(tint: Color, map?: Texture, doubleSided = false) {
    const material = new ShaderMaterial({
      uniforms: {
        ...shared,
        uTint: { value: tint },
        uMap: { value: map ?? null },
        uUseMap: { value: map ? 1 : 0 },
      },
      vertexShader: surfaceVertex,
      fragmentShader: surfaceFragment,
      side: doubleSided ? DoubleSide : FrontSide,
    });
    materials.push(material);
    return material;
  }

  function outline(thickness: number) {
    const cached = outlineByThickness.get(thickness);
    if (cached) return cached;
    const material = new ShaderMaterial({
      uniforms: { uThickness: { value: thickness }, uSeed: shared.uSeed, uInk: shared.uInk },
      vertexShader: outlineVertex,
      fragmentShader: outlineFragment,
      side: BackSide,
    });
    outlineByThickness.set(thickness, material);
    materials.push(material);
    return material;
  }

  /** A mesh in the doodle style, with its ink outline attached as a child. */
  function part(geometry: BufferGeometry, tint: Color, options: { line?: number; map?: Texture; doubleSided?: boolean } = {}) {
    const mesh = new Mesh(geometry, surface(tint, options.map, options.doubleSided));
    const line = options.line ?? 0.03;
    if (line > 0) mesh.add(new Mesh(geometry, outline(line)));
    return mesh;
  }

  function dispose() {
    materials.forEach((material) => material.dispose());
  }

  return { shared, part, dispose };
}
