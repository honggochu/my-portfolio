'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { useRef, useState, useEffect } from 'react'
import { Mesh } from 'three'
import Island from './Island'
import Markers from './Markers'
import Avatar from './Avatar'

// 카메라 각도를 추적하는 컴포넌트
function CameraTracker({ onCameraChange }: { onCameraChange: (polarAngle: number) => void }) {
  const { camera } = useThree()
  
  useFrame(() => {
    // 카메라의 polar angle (위아래 각도) 계산
    const polarAngle = Math.atan2(
      Math.sqrt(camera.position.x * camera.position.x + camera.position.z * camera.position.z),
      camera.position.y
    )
    onCameraChange(polarAngle)
  })
  
  return null
}


export default function CanvasScene({ onCameraChange, onCanvasReady }: { onCameraChange: (angle: number) => void, onCanvasReady?: () => void }) {
  const [isScrolling, setIsScrolling] = useState(false)
  
  const handleCameraChange = (angle: number) => {
    onCameraChange(angle)
  }
  
  // 스크롤 상태 추적
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true)
      // 스크롤이 멈춘 후 100ms 후에 false로 설정
      setTimeout(() => setIsScrolling(false), 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 캔버스 로딩 완료 알림
  useEffect(() => {
    if (onCanvasReady) {
      // 약간의 지연을 두고 로딩 완료 알림
      const timer = setTimeout(() => {
        onCanvasReady()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [onCanvasReady])
  
  return (
    <div className="w-full h-screen">
      <Canvas
        camera={{ 
          position: [0, 0, 40], 
          fov: 60 
        }}
        shadows
        gl={{ 
          alpha: true
        }}
        style={{ background: 'transparent' }}
      >
        {/* 카메라 각도 추적 */}
        <CameraTracker onCameraChange={handleCameraChange} />
                   {/* Lighting */}
                   <ambientLight intensity={0.6} />
                   
                   {/* 메인 태양 조명 */}
                   <directionalLight
                     position={[10, 20, 5]}
                     intensity={4}
                     castShadow
                     shadow-mapSize-width={2048}
                     shadow-mapSize-height={2048}
                     shadow-camera-far={50}
                     shadow-camera-left={-20}
                     shadow-camera-right={20}
                     shadow-camera-top={20}
                     shadow-camera-bottom={-20}
                     shadow-bias={-0.0001}
                   />
                   
                   {/* 보조 조명 */}
                   <directionalLight
                     position={[-5, 15, 10]}
                     intensity={2}
                     color="#ffeb3b"
                   />
                   
                   {/* 포인트 라이트 */}
                   <pointLight
                     position={[0, 10, 0]}
                     intensity={3}
                     color="#ffffff"
                     distance={30}
                     decay={1}
                   />
                   
                   {/* 헤미스피어 라이트 - 환경 조명 */}
                   <hemisphereLight
                     args={["#87CEEB", "#8B4513", 0.8]}
                   />
        
        {/* Environment */}
        <Environment 
          preset="sunset"
          background={false}
        />   
        
                   {/* 3D Models */}
                   <Island isScrolling={isScrolling} />

                   {/* Avatar */}
                   <Avatar />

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
