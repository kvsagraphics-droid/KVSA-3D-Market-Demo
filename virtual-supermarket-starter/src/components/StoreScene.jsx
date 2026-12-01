import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointerLockControls, Text, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const shelfLevels = [0.72, 1.42, 2.12];

function MovementController() {
  const keys = useRef({});
  useEffect(() => {
    const down = (e) => { keys.current[e.code] = true; };
    const up = (e) => { keys.current[e.code] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame(({ camera }, delta) => {
    const speed = (keys.current.ShiftLeft || keys.current.ShiftRight ? 5.4 : 3.1) * delta;
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    direction.y = 0;
    direction.normalize();
    const right = new THREE.Vector3().crossVectors(direction, camera.up).normalize().negate();
    if (keys.current.KeyW || keys.current.ArrowUp) camera.position.addScaledVector(direction, speed);
    if (keys.current.KeyS || keys.current.ArrowDown) camera.position.addScaledVector(direction, -speed);
    if (keys.current.KeyA || keys.current.ArrowLeft) camera.position.addScaledVector(right, -speed);
    if (keys.current.KeyD || keys.current.ArrowRight) camera.position.addScaledVector(right, speed);
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -12.3, 12.3);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -11.5, 13.3);
    camera.position.y = 1.7;
  });
  return null;
}

function PackageModel({ product, onSelect, active }) {
  const ref = useRef();
  const color = product.color || '#91a9a0';
  const shape = product.shape || 'box';
  const geometry = useMemo(() => {
    if (shape === 'bottle') return <cylinderGeometry args={[0.15, 0.18, 0.56, 16]} />;
    if (shape === 'can' || shape === 'jar') return <cylinderGeometry args={[0.17, 0.17, 0.43, 18]} />;
    if (shape === 'fruit') return <sphereGeometry args={[0.22, 16, 16]} />;
    if (shape === 'bar') return <boxGeometry args={[0.48, 0.19, 0.3]} />;
    if (shape === 'packet') return <boxGeometry args={[0.36, 0.5, 0.23]} />;
    return <boxGeometry args={[0.34, 0.46, 0.28]} />;
  }, [shape]);

  return (
    <group
      ref={ref}
      onClick={(event) => { event.stopPropagation(); onSelect(product); }}
      onPointerOver={(event) => { event.stopPropagation(); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
      scale={active ? 1.13 : 1}
    >
      <mesh castShadow position={[0, 0.25, 0]}>
        {geometry}
        <meshStandardMaterial color={active ? '#f8d477' : color} roughness={0.42} metalness={0.03} emissive={active ? '#604314' : '#000000'} emissiveIntensity={active ? 0.28 : 0} />
      </mesh>
      <mesh position={[0, 0.25, 0.145]}>
        <planeGeometry args={[0.25, 0.12]} />
        <meshBasicMaterial color="#f7f5e9" />
      </mesh>
    </group>
  );
}

function Shelf({ x, category, products, onSelect, selectedId, aisleIndex, activeCategory }) {
  const levels = shelfLevels;
  const shelfColor = '#b7a58b';
  const positions = products.map((p, index) => ({
    product: p,
    level: index % levels.length,
    slot: Math.floor(index / levels.length) % 8,
  }));
  return (
    <group position={[x, 0, 0]}>
      {/* Main frame and back panel */}
      <mesh castShadow receiveShadow position={[0, 1.48, 0]}>
        <boxGeometry args={[0.13, 2.9, 14.2]} />
        <meshStandardMaterial color="#c5c9c2" metalness={0.48} roughness={0.52} />
      </mesh>
      {levels.map((y, i) => (
        <React.Fragment key={i}>
          <mesh castShadow receiveShadow position={[0.34, y - 0.08, 0]}>
            <boxGeometry args={[0.92, 0.1, 14.5]} />
            <meshStandardMaterial color={shelfColor} roughness={0.7} />
          </mesh>
          <mesh position={[0.81, y - 0.08, 0]}>
            <boxGeometry args={[0.035, 0.16, 14.5]} />
            <meshStandardMaterial color="#e4e8df" roughness={0.45} />
          </mesh>
        </React.Fragment>
      ))}
      {[-7.05, 7.05].map((z) => (
        <mesh key={z} castShadow position={[0.34, 1.45, z]}>
          <boxGeometry args={[0.9, 2.92, 0.12]} />
          <meshStandardMaterial color="#8d998f" metalness={0.3} />
        </mesh>
      ))}
      {/* Product packs */}
      {positions.map(({ product, level, slot }) => {
        const z = -5.75 + slot * 1.58 + (level % 2) * 0.13;
        return (
          <group key={product.id} position={[0.34, levels[level] + 0.04, z]}>
            <PackageModel product={product} onSelect={onSelect} active={selectedId === product.id} />
            <mesh position={[0.1, -0.34, 0.02]}>
              <boxGeometry args={[0.36, 0.09, 0.035]} />
              <meshBasicMaterial color="#f5efdc" />
            </mesh>
          </group>
        );
      })}
      {/* Aisle header */}
      <group position={[0.18, 3.28, 0]}>
        <mesh castShadow>
          <boxGeometry args={[3.8, 0.42, 0.24]} />
          <meshStandardMaterial color={activeCategory === category ? '#b18a42' : (aisleIndex % 2 === 0 ? '#0b6e5c' : '#174e69')} roughness={0.4} />
        </mesh>
        <Text position={[0, 0, 0.14]} fontSize={0.2} color="#ffffff" anchorX="center" anchorY="middle" maxWidth={3.2}>
          {category.toUpperCase()}
        </Text>
      </group>
    </group>
  );
}

function StoreEnvironment({ products, onSelect, selectedId, activeCategory }) {
  const categories = [...new Set(products.map((p) => p.category))];
  const aisleData = categories.map((category, index) => ({
    category,
    index,
    products: products.filter((p) => p.category === category),
    x: (index - (categories.length - 1) / 2) * 3.05,
  }));

  return (
    <>
      <color attach="background" args={['#dfe8e3']} />
      <fog attach="fog" args={['#dfe8e3', 19, 39]} />
      <ambientLight intensity={0.82} />
      <hemisphereLight args={['#f4fbff', '#9a8c75', 1.15]} />
      <directionalLight position={[-5, 10, 8]} intensity={2.1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <pointLight position={[4, 5.5, -4]} intensity={65} distance={28} color="#fff0d8" />
      <pointLight position={[-7, 5.5, 3]} intensity={48} distance={25} color="#e4f4ff" />

      {/* Floor, ceiling and walls */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[29, 31]} />
        <meshStandardMaterial color="#d7d9d3" roughness={0.82} />
      </mesh>
      <gridHelper args={[29, 58, '#bdc5bc', '#cbd0c8']} position={[0, 0.008, 0]} />
      <mesh position={[0, 6.1, 0]}>
        <boxGeometry args={[29, 0.25, 31]} />
        <meshStandardMaterial color="#eef1ec" roughness={0.92} />
      </mesh>
      <mesh position={[-14.45, 3, 0]}>
        <boxGeometry args={[0.28, 6, 31]} />
        <meshStandardMaterial color="#d6dfd9" />
      </mesh>
      <mesh position={[14.45, 3, 0]}>
        <boxGeometry args={[0.28, 6, 31]} />
        <meshStandardMaterial color="#d6dfd9" />
      </mesh>
      {[-8, -2, 4, 10].map((z) => (
        <group key={z} position={[0, 5.93, z]}>
          <mesh>
            <boxGeometry args={[20, 0.035, 0.12]} />
            <meshBasicMaterial color="#fff9df" />
          </mesh>
          <pointLight position={[0, -0.25, 0]} intensity={30} distance={12} color="#fff4d8" />
        </group>
      ))}

      {/* Entrance sign and checkout */}
      <group position={[0, 3.9, 11.8]}>
        <mesh>
          <boxGeometry args={[7.5, 1.1, 0.24]} />
          <meshStandardMaterial color="#073b32" />
        </mesh>
        <Text position={[0, 0, 0.14]} fontSize={0.55} color="#f6e6b6" anchorX="center" anchorY="middle">
          MARKETVERSE
        </Text>
      </group>
      <group position={[0, 0, -10.1]}>
        <mesh castShadow receiveShadow position={[0, 0.65, 0]}>
          <boxGeometry args={[4.6, 1.3, 1.45]} />
          <meshStandardMaterial color="#9b7552" roughness={0.48} />
        </mesh>
        <mesh position={[0, 1.35, -0.1]}>
          <boxGeometry args={[4.7, 0.1, 1.55]} />
          <meshStandardMaterial color="#e7e4dc" />
        </mesh>
        <Text position={[0, 1.48, 0.57]} rotation={[-0.2, 0, 0]} fontSize={0.22} color="#17483d" anchorX="center">
          SELF CHECKOUT · DEMO
        </Text>
      </group>

      {aisleData.map((aisle) => (
        <Shelf
          key={aisle.category}
          x={aisle.x}
          category={aisle.category}
          products={aisle.products}
          onSelect={onSelect}
          selectedId={selectedId}
          aisleIndex={aisle.index}
          activeCategory={activeCategory}
        />
      ))}
      <ContactShadows position={[0, 0.012, 0]} opacity={0.22} scale={28} blur={2.4} far={6} />
    </>
  );
}

export default function StoreScene({ products, onSelect, selectedId, activeCategory, active = true }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.7, 12.6], fov: 58, near: 0.1, far: 90 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <StoreEnvironment products={products} onSelect={onSelect} selectedId={selectedId} activeCategory={activeCategory} />
      {active && <PointerLockControls />}
      {active && <MovementController />}
    </Canvas>
  );
}
