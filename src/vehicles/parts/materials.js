import { MeshStandardMaterial } from "three";
const material = (color, metalness = 0, roughness = 0.8, extra = {}) => new MeshStandardMaterial({ color, metalness, roughness, ...extra });
export const MATERIALS = {
  rubber: material("#1b1b1b", 0, 1), plastic: material("#25282b"),
  steel: material("#777e85", 0.65, 0.45), chrome: material("#c8cdd2", 0.85, 0.25),
  engine: material("#484e53", 0.65, 0.55), seat: material("#202124", 0, 0.95),
  glass: material("#354454", 0.25, 0.2, { transparent: true, opacity: 0.65 }),
  headlight: material("#fff4cd", 0, 0.4, { emissive: "#fff4cd", emissiveIntensity: 0.6 }),
  tailLight: material("#a31616", 0, 0.4, { emissive: "#ff2020", emissiveIntensity: 0.4 }),
};
const paints = new Map();
export function getPaintMaterial(color = "#777777") {
  if (!paints.has(color)) paints.set(color, material(color, 0.25, 0.45, { flatShading: true }));
  return paints.get(color);
}
