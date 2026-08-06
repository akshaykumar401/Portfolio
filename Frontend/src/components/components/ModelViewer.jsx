import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, useAnimations, OrbitControls, Environment, Float, ContactShadows } from '@react-three/drei';

const Model = ({ path, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const group = React.useRef();
  const { scene, animations } = useGLTF(path);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play all embedded animations automatically
    if (actions) {
      Object.values(actions).forEach(action => {
        if (action) {
          action.reset().play();
        }
      });
    }
  }, [actions]);

  return (
    <group ref={group} position={position} rotation={rotation} scale={scale}>
      <primitive object={scene} />
    </group>
  );
};

const ModelViewer = ({
  modelPath,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  autoRotate = true,
  className = "w-full h-full min-h-[400px]",
  floatSpeed = 1.5,
  floatRotationIntensity = 0.5,
  floatFloatIntensity = 1,
  castShadow = true,
  shadowOffset = -1.5
}) => {
  return (
    <div className={`relative ${className}`}>
      {/* We use frameloop="always" or "demand", default is always which is fine. 
          Performance tip: you can set dpr={[1, 2]} to cap resolution on high-DPI screens. */}
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.5], fov: 45 }}>

        {/* Soft, premium lighting for "Light Architectural" vibe */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        {/* Subtle teal accent light from the other side */}
        <directionalLight position={[-10, -5, -5]} intensity={0.8} color="#00b8b8" />

        {/* High quality HDR environment reflections */}
        <Environment preset="city" />

        <Suspense fallback={null}>
          <Float
            speed={floatSpeed}
            rotationIntensity={floatRotationIntensity}
            floatIntensity={floatFloatIntensity}
            floatingRange={[-0.1, 0.1]}
          >
            <Model path={modelPath} scale={scale} position={position} rotation={rotation} />
          </Float>

          {castShadow && (
            <ContactShadows
              position={[0, shadowOffset, 0]}
              opacity={0.3}
              scale={10}
              blur={2.5}
              far={4}
              color="#008080"
            />
          )}
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};

export default ModelViewer;
