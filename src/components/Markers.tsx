'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import { useUI } from '@/store/useUI'

interface MarkerProps {
  position: [number, number, number]
  id: string
  title: string
}

function Marker({ position, id, title }: MarkerProps) {
  const meshRef = useRef<Mesh>(null)
  const { openModal } = useUI()

  useFrame((state) => {
    if (meshRef.current) {
      // 부드러운 위아래 움직임
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1
      // 회전 애니메이션
      meshRef.current.rotation.y += 0.01
    }
  })

  const handleClick = () => {
    openModal(id)
  }

  return (
    <group position={position}>
      {/* 마커 본체 */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto'
        }}
      >
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial 
          color="#FF6B6B" 
          emissive="#FF6B6B"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* 마커 주변 글로우 효과 */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#FF6B6B" 
          transparent
          opacity={0.3}
        />
      </mesh>
      
      {/* 마커 아래 그림자 */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.4, 16]} />
        <meshStandardMaterial 
          color="#000000" 
          transparent
          opacity={0.2}
        />
      </mesh>
    </group>
  )
}

export default function Markers() {
  // 마커들의 위치와 정보
  const markers = [
    {
      id: 'project1',
      title: 'Bachelor Thesis',
      position: [-2, 1.5, -2] as [number, number, number]
    },
    {
      id: 'project2', 
      title: 'Master Thesis',
      position: [2, 1.5, 2] as [number, number, number]
    },
    {
      id: 'project3',
      title: 'Recent Project 1',
      position: [0, 1.5, -3] as [number, number, number]
    },
    {
      id: 'project4',
      title: 'Recent Project 2', 
      position: [3, 1.5, 0] as [number, number, number]
    }
  ]

  return (
    <group>
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          id={marker.id}
          title={marker.title}
          position={marker.position}
        />
      ))}
    </group>
  )
}
