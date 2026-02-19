"use client";

import { useRef, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 120;
const CONNECTION_DISTANCE = 2.2;
const MOUSE_INFLUENCE = 3.0;
const MOUSE_RADIUS = 4.0;

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef(new THREE.Vector3(0, 0, 0));
  const { viewport } = useThree();

  const maxLines = PARTICLE_COUNT * 6;

  // Generate initial data
  const { positions, velocities, sizes, linePositions, lineColors } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const sz = new Float32Array(PARTICLE_COUNT);
    const lp = new Float32Array(maxLines * 6);
    const lc = new Float32Array(maxLines * 6);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      sz[i] = 1.5 + Math.random() * 2.5;

      if (i < PARTICLE_COUNT * 0.6) {
        const phi = Math.acos(2 * Math.random() - 1);
        const theta = Math.random() * Math.PI * 2;
        const r = 2.5 + Math.random() * 0.8;
        pos[i3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i3 + 2] = r * Math.cos(phi);
      } else {
        pos[i3] = (Math.random() - 0.5) * 7;
        pos[i3 + 1] = (Math.random() - 0.5) * 7;
        pos[i3 + 2] = (Math.random() - 0.5) * 5;
      }

      vel[i3] = (Math.random() - 0.5) * 0.003;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.003;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.002;
    }

    return { positions: pos, velocities: vel, sizes: sz, linePositions: lp, lineColors: lc };
  }, [maxLines]);

  // Set up geometries imperatively
  useEffect(() => {
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    }
    if (linesRef.current) {
      const geo = linesRef.current.geometry;
      geo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));
    }
  }, [positions, sizes, linePositions, lineColors]);

  const handlePointerMove = useCallback(
    (e: { point: THREE.Vector3 }) => {
      mouseRef.current.copy(e.point);
    },
    []
  );

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;

    const posAttr = pointsRef.current.geometry.attributes.position;
    if (!posAttr) return;
    const posArray = posAttr.array as Float32Array;
    const time = state.clock.elapsedTime;

    // Update particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      posArray[i3] += velocities[i3];
      posArray[i3 + 1] += velocities[i3 + 1];
      posArray[i3 + 2] += velocities[i3 + 2];

      // Orbit
      const x = posArray[i3];
      const z = posArray[i3 + 2];
      const angle = 0.0008;
      posArray[i3] = x * Math.cos(angle) - z * Math.sin(angle);
      posArray[i3 + 2] = x * Math.sin(angle) + z * Math.cos(angle);

      // Sine wave
      posArray[i3 + 1] += Math.sin(time * 0.3 + i * 0.1) * 0.001;

      // Mouse repulsion
      const dx = posArray[i3] - mouseRef.current.x;
      const dy = posArray[i3 + 1] - mouseRef.current.y;
      const dz = posArray[i3 + 2] - mouseRef.current.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < MOUSE_RADIUS && dist > 0.01) {
        const force = (1 - dist / MOUSE_RADIUS) * MOUSE_INFLUENCE * 0.01;
        posArray[i3] += (dx / dist) * force;
        posArray[i3 + 1] += (dy / dist) * force;
        posArray[i3 + 2] += (dz / dist) * force;
      }

      // Pull back if too far
      const r = Math.sqrt(posArray[i3] ** 2 + posArray[i3 + 1] ** 2 + posArray[i3 + 2] ** 2);
      if (r > 5) {
        posArray[i3] *= 0.998;
        posArray[i3 + 1] *= 0.998;
        posArray[i3 + 2] *= 0.998;
      }
    }
    posAttr.needsUpdate = true;

    // Build lines
    let lineIdx = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        if (lineIdx >= maxLines) break;
        const j3 = j * 3;
        const dx = posArray[i3] - posArray[j3];
        const dy = posArray[i3 + 1] - posArray[j3 + 1];
        const dz = posArray[i3 + 2] - posArray[j3 + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (d < CONNECTION_DISTANCE) {
          const alpha = 1 - d / CONNECTION_DISTANCE;
          const li = lineIdx * 6;

          linePositions[li] = posArray[i3];
          linePositions[li + 1] = posArray[i3 + 1];
          linePositions[li + 2] = posArray[i3 + 2];
          linePositions[li + 3] = posArray[j3];
          linePositions[li + 4] = posArray[j3 + 1];
          linePositions[li + 5] = posArray[j3 + 2];

          const cr = 0.506 * alpha;
          const cg = 0.549 * alpha;
          const cb = 0.973 * alpha;
          lineColors[li] = cr;
          lineColors[li + 1] = cg;
          lineColors[li + 2] = cb;
          lineColors[li + 3] = cr * 0.6;
          lineColors[li + 4] = cg * 0.6;
          lineColors[li + 5] = cb * 0.8;

          lineIdx++;
        }
      }
    }

    // Zero leftover
    for (let i = lineIdx * 6; i < Math.min((lineIdx + 10) * 6, linePositions.length); i++) {
      linePositions[i] = 0;
      lineColors[i] = 0;
    }

    const lineGeo = linesRef.current.geometry;
    if (lineGeo.attributes.position) lineGeo.attributes.position.needsUpdate = true;
    if (lineGeo.attributes.color) lineGeo.attributes.color.needsUpdate = true;
    lineGeo.setDrawRange(0, lineIdx * 2);
  });

  return (
    <group>
      {/* Mouse capture plane */}
      <mesh onPointerMove={handlePointerMove} visible={false}>
        <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
        <meshBasicMaterial />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry />
        <pointsMaterial
          size={0.04}
          color="#818cf8"
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export function ParticleNetwork() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
