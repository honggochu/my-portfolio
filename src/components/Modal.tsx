'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useUI } from '@/store/useUI'

interface ModalContent {
  title: string
  description: string
  image?: string
  link?: string
}

const modalContent: Record<string, ModalContent> = {
  project1: {
    title: 'Bachelor Thesis',
    description: 'My journey as a designer started in Germany, where I studied Communication Design. This thesis explores the intersection of digital and physical design experiences.',
    link: 'View Bachelor Thesis'
  },
  project2: {
    title: 'Master Thesis', 
    description: 'After graduating, I started working as a motion designer and moved to Norway for my Master studies. This work focuses on interactive storytelling in digital environments.',
    link: 'View Master Thesis'
  },
  project3: {
    title: 'Recent Project 1',
    description: 'Today, I am working as an Interaction Designer in Oslo. This project showcases innovative user interface design and seamless user experiences.',
    link: 'View project'
  },
  project4: {
    title: 'Recent Project 2',
    description: 'Another recent project that demonstrates my expertise in creating engaging and delightful digital experiences through thoughtful interaction design.',
    link: 'View project'
  }
}

export default function Modal() {
  const { modalOpen, selectedMarker, closeModal } = useUI()
  
  const content = selectedMarker ? modalContent[selectedMarker] : null

  return (
    <AnimatePresence>
      {modalOpen && content && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={closeModal}
        >
          {/* 배경 오버레이 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black bg-opacity-50"
          />
          
          {/* 모달 콘텐츠 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-lg shadow-2xl max-w-md w-full mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 닫기 버튼 */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            
            {/* 모달 헤더 */}
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {content.title}
              </h2>
            </div>
            
            {/* 모달 본문 */}
            <div className="mb-6">
              <p className="text-gray-600 leading-relaxed">
                {content.description}
              </p>
            </div>
            
            {/* 모달 푸터 */}
            {content.link && (
              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {content.link}
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
