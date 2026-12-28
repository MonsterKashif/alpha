"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COUNT = 5000;
const rand = (size) => (Math.random() - 0.5) * size;

function makeShape(point) {
  const list = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) list.set(point(i), i * 3);
  return list;
}

const cloud = () => [rand(25), rand(7), rand(5)];

const network = (i) => {
  const layers = [3, 5, 5, 2];
  const l = i % 4;
  const n = Math.floor(i / 4) % layers[l];
  return [l * 2 - 3 + rand(0.35), (n - (layers[l] - 1) / 2) * 0.9 + rand(0.35), rand(0.35)];
};

const globe = () => {
  const a = Math.random() * Math.PI * 2;
  const b = Math.acos(2 * Math.random() - 1);
  return [2 * Math.sin(b) * Math.cos(a), 2 * Math.cos(b), 2 * Math.sin(b) * Math.sin(a)];
};

function Dots({ scroll }) {
  const ref = useRef();
  const shapes = useMemo(() => [cloud, network, globe].map(makeShape), []);
  const start = useMemo(() => shapes[0].slice(), [shapes]);

  useFrame(() => {
    const step = scroll.current * 2;
    const i = Math.min(Math.floor(step), 1);
    const mix = step - i;
    const position = ref.current.geometry.attributes.position;
    for (let j = 0; j < COUNT * 3; j++) {
      const target = shapes[i][j] + (shapes[i + 1][j] - shapes[i][j]) * mix;
      position.array[j] += (target - position.array[j]) * 0.08;
    }
    position.needsUpdate = true;
    ref.current.rotation.y = Math.sin(performance.now() / 4000) * 0.4;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[start, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#22d3ee" transparent opacity={0.6} />
    </points>
  );
}

export default function Particles() {
  const scroll = useRef(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => (scroll.current = self.progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none">
      <Canvas style={{ pointerEvents: "none" }}>
        <Dots scroll={scroll} />
      </Canvas>
    </div>
  );
}