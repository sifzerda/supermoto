import { memo, useMemo, useEffect } from "react";
import { Shape, ExtrudeGeometry } from "three";
import { getPaintMaterial } from "./materials";
export default memo(function BodyPanel({ points, depth = 0.2, color = "#777777", position = [0, 0, 0], rotation = [0, 0, 0], bevel = 0.025 }) {
  const geometry = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(...points[0]);
    points.slice(1).forEach(point => shape.lineTo(...point));
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, { depth, steps: 1, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 4 });
    geometry.translate(0, 0, -depth / 2);
    return geometry;
  }, [points, depth, bevel]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} position={position} rotation={rotation} material={getPaintMaterial(color)} castShadow receiveShadow />;
});
