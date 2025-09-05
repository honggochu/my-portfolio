'use client'

import { useGLTF } from '@react-three/drei'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

// GLTF 모델이 없을 경우를 위한 placeholder 컴포넌트
function PlaceholderIsland() {
  const meshRef = useRef<Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group>
      {/* 기본 섬 모양 - 여러 개의 박스로 구성 */}
      <mesh ref={meshRef} position={[0, -1, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 2, 8]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      {/* 섬의 중앙 부분 */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[6, 1, 6]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>
      
      {/* 작은 언덕들 */}
      <mesh position={[-2, 0.5, -2]} castShadow receiveShadow>
        <sphereGeometry args={[1, 8, 6]} />
        <meshStandardMaterial color="#32CD32" />
      </mesh>
      
      <mesh position={[2, 0.5, 2]} castShadow receiveShadow>
        <sphereGeometry args={[0.8, 8, 6]} />
        <meshStandardMaterial color="#32CD32" />
      </mesh>
      
      <mesh position={[0, 0.3, -3]} castShadow receiveShadow>
        <sphereGeometry args={[0.6, 8, 6]} />
        <meshStandardMaterial color="#32CD32" />
      </mesh>
    </group>
  )
}

export default function Island() {
  const meshRef = useRef<Mesh>(null)
  
  // GLTF 모델 로드 시도 - 에러를 무시하고 로드
  let scene = null
  let error = null
  
  try {
    const gltf = useGLTF('/models/island.glb')
    scene = gltf.scene
    error = gltf.error
  } catch (e) {
    console.log('GLTF 로드 에러:', e)
    error = e
  }
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  // 에러가 있거나 씬이 없으면 placeholder 사용
  if (error || !scene) {
    console.log('Placeholder 섬을 사용합니다. 에러:', error)
    return <PlaceholderIsland />
  }

  // GLTF 모델이 성공적으로 로드된 경우
  console.log('GLTF 모델이 성공적으로 로드되었습니다.')
  return (
    <group ref={meshRef}>
      <primitive object={scene} scale={1} position={[0, 0, 0]} />
    </group>
  )
}
