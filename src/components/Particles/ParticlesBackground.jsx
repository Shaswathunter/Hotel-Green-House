import { Canvas, useFrame } from "@react-three/fiber";
import {
  Points,
  PointMaterial,
} from "@react-three/drei";
import {
  useMemo,
  useRef,
} from "react";
import * as THREE from "three";

const Particles = () => {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const count = 2000;

    const positions =
      new Float32Array(
        count * 3
      );

    for (
      let i = 0;
      i < count * 3;
      i++
    ) {
      positions[i] =
        THREE.MathUtils.randFloatSpread(
          12
        );
    }

    return positions;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current)
      return;

    pointsRef.current.rotation.y +=
      delta * 0.03;

    pointsRef.current.rotation.x +=
      delta * 0.01;
  });

  return (
    <Points
      ref={pointsRef}
      positions={positions}
      stride={3}
      frustumCulled
    >
      <PointMaterial
  transparent
  color="#D4AF37"
  size={0.035}
  opacity={0.8}
  sizeAttenuation
  depthWrite={false}
/>
    </Points>
  );
};

const ParticlesBackground = () => {
  return (
    <div
      className="
        absolute
        inset-0
        z-[1]
        overflow-hidden
        pointer-events-none
      "
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0, 3],
          fov: 75,
        }}
      >
        <Particles />
      </Canvas>
    </div>
  );
};

export default ParticlesBackground;