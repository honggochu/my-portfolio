'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { useRef } from 'react'
import Island from './Island'
import Markers from './Markers'

// 고정된 하늘 컴포넌트
function FixedSky() {
  const skyRef = useRef()
  const { camera } = useThree()
  
  useFrame(() => {
    if (skyRef.current) {
      // 하늘을 카메라의 Y축 회전과 반대로 회전시켜 수평선 고정
      skyRef.current.rotation.y = -camera.rotation.y
    }
  })
  
  return (
    <mesh ref={skyRef}>
      <sphereGeometry args={[100, 32, 32]} />
      <meshBasicMaterial 
        color="#a9c4fe" 
        side={2} 
      />
    </mesh>
  )
}

export default function CanvasScene() {
  return (
    <div className="w-full h-screen">
      <Canvas
        camera={{ 
          position: [0, 0, 40], 
          fov: 60 
        }}
        shadows
      >
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <directionalLight
          position={[15, 20, 10]}
          intensity={2}
          castShadow
          shadow-mapSize-width={4096}
          shadow-mapSize-height={4096}
          shadow-camera-far={100}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
          shadow-bias={-0.0001}
        />
        
        {/* Environment */}
        <Environment 
          preset="sunset"
          background={false}
        />
        
        {/* Fixed Sky */}
        <FixedSky />
        
        {/* 3D Models */}
        <Island />
        
        {/* Interactive Markers */}
        <Markers />
        
        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={20}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2.3}
          minPolarAngle={Math.PI / 2.85}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.2}
          zoomSpeed={0.8}
          panSpeed={0.5}
          target={[0, -2, 0]}
        />
      </Canvas>
    </div>
  )
}
