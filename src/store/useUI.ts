import { create } from 'zustand'

interface UIState {
  modalOpen: boolean
  selectedMarker: string | null
  sceneLoaded: boolean
  canvasReady: boolean
  setModalOpen: (open: boolean) => void
  setSelectedMarker: (marker: string | null) => void
  openModal: (marker: string) => void
  closeModal: () => void
  loadScene: () => void
  setCanvasReady: (ready: boolean) => void
}

export const useUI = create<UIState>((set) => ({
  modalOpen: false,
  selectedMarker: null,
  sceneLoaded: false,
  canvasReady: false,
  setModalOpen: (open) => set({ modalOpen: open }),
  setSelectedMarker: (marker) => set({ selectedMarker: marker }),
  openModal: (marker) => set({ modalOpen: true, selectedMarker: marker }),
  closeModal: () => set({ modalOpen: false, selectedMarker: null }),
  loadScene: () => set({ sceneLoaded: true }),
  setCanvasReady: (ready) => set({ canvasReady: ready }),
}))
