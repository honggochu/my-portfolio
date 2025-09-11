'use client'

import { useFBX } from '@react-three/drei'
import { useRef, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Group, AnimationMixer, AnimationAction, LoopRepeat } from 'three'

export default function Avatar() {
  const avatarRef = useRef<Group>(null)
  const mixerRef = useRef<AnimationMixer | null>(null)
  const actionsRef = useRef<{ [key: string]: AnimationAction }>({})
  const [isDragging, setIsDragging] = useState(false)
  const [lastMouseX, setLastMouseX] = useState(0)
  const { gl } = useThree()

  // FBX 애니메이션 파일들 로드 (항상 실행)
  const idleFbx = useFBX('/models/avartar/Idle.fbx')
  const runningFbx = useFBX('/models/avartar/Running.fbx')
  const runningBackwardFbx = useFBX('/models/avartar/Running Backward.fbx')

  // 애니메이션 설정
  useEffect(() => {
    if (avatarRef.current && idleFbx && runningFbx && runningBackwardFbx) {
      console.log('아바타 FBX 파일들 로드 완료')
      mixerRef.current = new AnimationMixer(avatarRef.current)

      // 각 FBX 파일의 애니메이션 클립을 actions에 저장
      const animations = [
        { fbx: idleFbx, name: 'Idle' },
        { fbx: runningFbx, name: 'Running' },
        { fbx: runningBackwardFbx, name: 'RunningBackward' }
      ]

      animations.forEach(({ fbx, name }) => {
        if (fbx.animations && fbx.animations.length > 0) {
          const clip = fbx.animations[0]
          
          // 위치 관련 트랙들을 제거
          if (clip.tracks) {
            clip.tracks = clip.tracks.filter(track => {
              const trackName = track.name.toLowerCase()
              return !trackName.includes('position') && 
                     !trackName.includes('translation') &&
                     !trackName.includes('.position') &&
                     !trackName.includes('.translation')
            })
          }
          
          const action = mixerRef.current!.clipAction(clip)
          action.setLoop(LoopRepeat, Infinity)
          
          actionsRef.current[name] = action
          console.log('애니메이션 클립:', name, '트랙 수:', clip.tracks?.length || 0)
        }
      })

      // 기본 Idle 애니메이션 재생
      if (actionsRef.current['Idle']) {
        actionsRef.current['Idle'].play()
      }
    }
  }, [idleFbx, runningFbx, runningBackwardFbx])

  // 마우스 이벤트 핸들러
  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      setIsDragging(true)
      setLastMouseX(event.clientX)
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (isDragging && mixerRef.current) {
        const deltaX = event.clientX - lastMouseX
        const threshold = 5 // 드래그 감도

        if (Math.abs(deltaX) > threshold) {
          if (deltaX > 0) {
            // 오른쪽 드래그 - RunningBackward 애니메이션 (왼쪽으로 이동)
            fadeToAction('RunningBackward')
          } else {
            // 왼쪽 드래그 - Running 애니메이션 (오른쪽으로 이동)
            fadeToAction('Running')
          }
          setLastMouseX(event.clientX)
        }
      }
    }

    const handleMouseUp = () => {
      if (isDragging) {
        setIsDragging(false)
        // Idle 상태로 돌아가기
        fadeToAction('Idle')
      }
    }

    const canvas = gl.domElement
    canvas.addEventListener('mousedown', handleMouseDown)
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseup', handleMouseUp)

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, lastMouseX, gl.domElement])

  // 애니메이션 전환 함수
  const fadeToAction = (actionName: string) => {
    if (!mixerRef.current || !actionsRef.current[actionName]) return

    const currentAction = Object.values(actionsRef.current).find(action => action.isRunning())
    const newAction = actionsRef.current[actionName]

    if (currentAction && currentAction !== newAction) {
      // 현재 애니메이션을 서서히 사라지게 함
      currentAction.fadeOut(0.3)
    }

    // 새 애니메이션을 서서히 나타나게 함
    newAction.reset()
    newAction.fadeIn(0.3)
    newAction.play()
  }

  useFrame((state, delta) => {
    // 애니메이션 업데이트
    if (mixerRef.current) {
      mixerRef.current.update(delta)
    }
  })

  // 모델의 재질을 조정하는 함수
  const adjustMaterials = (object: any) => {
    if (!object) return
    
    object.traverse((child: any) => {
      if (child.isMesh && child.material) {
        // 재질이 배열인 경우 처리
        const materials = Array.isArray(child.material) ? child.material : [child.material]
        
        materials.forEach((material: any) => {
          // 투명도 문제 해결
          material.transparent = false
          material.opacity = 1.0
          material.alphaTest = 0
          material.needsUpdate = true
        })
        
        // 메시 속성 설정
        child.castShadow = true
        child.receiveShadow = true
      }
    })
  }

  // 모델 로드 후 재질 조정
  useEffect(() => {
    if (idleFbx) {
      adjustMaterials(idleFbx)
    }
    if (runningFbx) {
      adjustMaterials(runningFbx)
    }
    if (runningBackwardFbx) {
      adjustMaterials(runningBackwardFbx)
    }
  }, [idleFbx, runningFbx, runningBackwardFbx])

  // FBX 파일들이 로드되지 않았으면 아무것도 렌더링하지 않음
  if (!idleFbx || !runningFbx || !runningBackwardFbx) {
    return null
  }


  return (
    <group ref={avatarRef} position={[0.2, 1.2, 13.6]} scale={0.0067} rotation={[0, Math.PI / 2, 0]}>
      {/* 아바타 전용 조명 */}
      <pointLight
        position={[0, 2, 0]}
        intensity={3}
        color="#ffffff"
        distance={5}
        decay={1}
      />
      
      {/* 아바타 전용 스팟라이트 */}
      <spotLight
        position={[0, 3, 2]}
        target-position={[0, 0, 0]}
        intensity={2}
        color="#fff8e1"
        angle={Math.PI / 4}
        penumbra={0.5}
        distance={8}
        decay={1}
      />
      
      {/* Idle 모델을 기본으로 표시 */}
      <primitive object={idleFbx} />
    </group>
  )
}
