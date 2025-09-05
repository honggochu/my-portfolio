'use client'

import { motion, AnimatePresence } from 'framer-motion'
import CanvasScene from '@/components/CanvasScene'
import Modal from '@/components/Modal'
import { useUI } from '@/store/useUI'

export default function Home() {
  const { sceneLoaded, loadScene } = useUI()

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      {/* 3D 씬 - sceneLoaded가 true일 때만 렌더링 */}
      <AnimatePresence>
        {sceneLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <CanvasScene />
          </motion.div>
        )}
      </AnimatePresence>
      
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
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={loadScene}
                  className="px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Explore my world
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
