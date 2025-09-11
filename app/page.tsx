'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import CanvasScene from '@/components/CanvasScene'
import Modal from '@/components/Modal'
import { useUI } from '@/store/useUI'

export default function Home() {
  const { sceneLoaded, canvasReady, loadScene, setCanvasReady } = useUI()
  const [polarAngle, setPolarAngle] = useState(0)
  
  // 카메라 각도에 따른 바다 비율 계산
  const calculateOceanRatio = (angle: number) => {
    // 각도를 0~1 범위로 정규화 (0.5~1.5 라디안 범위를 0~1로)
    const normalizedAngle = Math.max(0, Math.min(1, (angle - 0.5) / 1.0))
    // 바다 비율: 0.9 (90%) ~ 0.7 (70%) - 전체적으로 바다 면적 증가
    return 0.9 - (normalizedAngle * 0.2)
  }
  
  const oceanRatio = calculateOceanRatio(polarAngle)
  const skyRatio = 1 - oceanRatio

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      {/* 3D 씬 - 항상 렌더링하되 sceneLoaded에 따라 표시/숨김 */}
      <div className="absolute inset-0">
        {/* 바다색 배경 - 동적 비율 (sceneLoaded일 때만 표시) */}
        {sceneLoaded && (
          <div 
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-600 to-blue-500"
            style={{ height: `${oceanRatio * 100}%` }}
          ></div>
        )}
        
        {/* 하늘색 배경 - 동적 비율 (sceneLoaded일 때만 표시) */}
        {sceneLoaded && (
          <div 
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-300 to-blue-400"
            style={{ height: `${skyRatio * 100}%` }}
          ></div>
        )}
        
        {/* 캔버스 - 항상 로드하되 투명도로 제어 */}
        <div style={{ opacity: sceneLoaded ? 1 : 0, transition: 'opacity 1s ease-in-out' }}>
          <CanvasScene 
            onCameraChange={setPolarAngle} 
            onCanvasReady={() => setCanvasReady(true)}
          />
        </div>
      </div>
      
      {/* 모달 */}
      <Modal />
      
      {/* UI 오버레이 */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* 상단 네비게이션 */}
        <nav className="absolute top-6 left-6 right-6 z-10 pointer-events-auto">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-2xl font-bold">CHAEWONs</h1>
              <p className="text-sm opacity-80">WORLD</p>
            </div>
            
            <div className="flex space-x-6 text-white">
              <button className="hover:opacity-80 transition-opacity">
                About
              </button>
              <button className="hover:opacity-80 transition-opacity">
                Legal
              </button>
              <button className="hover:opacity-80 transition-opacity">
                Contact
              </button>
            </div>
          </div>
        </nav>
        
        {/* 좌측 상단 인트로 텍스트 - sceneLoaded가 false일 때만 표시 */}
        <AnimatePresence>
          {!sceneLoaded && (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
              className="absolute top-24 left-6 z-10 pointer-events-auto"
            >
              <div className="text-white max-w-2xl">
                <h2 className="text-4xl font-bold mb-4">
                  I'm CHAEWON, an Interaction Designer who is enthusiastic about creating engaging and delightful digital experiences.
                </h2>
                <p className="text-lg opacity-80 mb-6">
                  Welcome to my world
                </p>
                <motion.button
                  whileHover={{ scale: canvasReady ? 1.05 : 1 }}
                  whileTap={{ scale: canvasReady ? 0.95 : 1 }}
                  onClick={loadScene}
                  disabled={!canvasReady}
                  className={`px-6 py-3 rounded-lg transition-colors ${
                    canvasReady 
                      ? 'bg-white text-black hover:bg-gray-100' 
                      : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                  }`}
                >
                  {canvasReady ? 'Explore my world' : 'Loading...'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
