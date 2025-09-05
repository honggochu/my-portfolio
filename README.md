# Joshua's World Clone

Joshua's World 포트폴리오 웹사이트를 클론한 Next.js 프로젝트입니다. 3D 씬, 모델 로드, 마커 클릭 기능을 포함한 핵심 기능을 구현했습니다.

## 🚀 기술 스택

- **Next.js 14** (App Router)
- **React Three Fiber** - 3D 렌더링
- **Drei** - Three.js 유틸리티
- **Zustand** - 상태 관리
- **Framer Motion** - 애니메이션
- **TailwindCSS** - 스타일링
- **TypeScript** - 타입 안정성

## 📁 프로젝트 구조

```
├── app/
│   ├── page.tsx          # 홈 페이지 (3D 씬)
│   ├── layout.tsx        # 루트 레이아웃
│   └── globals.css       # 글로벌 스타일
├── src/
│   ├── components/
│   │   ├── CanvasScene.tsx   # 3D 캔버스 씬
│   │   ├── Island.tsx        # 3D 섬 모델 로드
│   │   ├── Markers.tsx       # 3D 마커 컴포넌트
│   │   └── Modal.tsx         # 모달 컴포넌트
│   └── store/
│       └── useUI.ts          # Zustand 상태 관리
└── public/
    └── models/
        └── island.glb        # 3D 모델 파일 (선택사항)
```

## 🎯 주요 기능

### 1. 3D 씬 렌더링
- React Three Fiber를 사용한 3D 환경
- Ambient Light와 Directional Light 설정
- OrbitControls로 카메라 조작
- Sunset 환경 프리셋 적용

### 2. 3D 모델 로드
- GLTF 모델 로드 (island.glb)
- 모델이 없을 경우 placeholder 섬 모델 자동 생성
- 부드러운 회전 애니메이션

### 3. 인터랙티브 마커
- 3D 씬 위에 배치된 클릭 가능한 마커
- 호버 효과와 클릭 애니메이션
- 부드러운 위아래 움직임과 회전

### 4. 모달 시스템
- Framer Motion을 사용한 부드러운 애니메이션
- fade-in, scale 효과
- 반투명 배경 오버레이
- ESC 키 또는 배경 클릭으로 닫기

### 5. 상태 관리
- Zustand를 사용한 모달 상태 관리
- 마커 선택 상태 추적

## 🛠️ 설치 및 실행

1. **의존성 설치**
```bash
npm install
```

2. **개발 서버 실행**
```bash
npm run dev
```

3. **브라우저에서 확인**
```
http://localhost:3000
```

## 🎨 커스터마이징

### 3D 모델 추가
1. `public/models/` 폴더에 GLTF 파일 추가
2. `src/components/Island.tsx`에서 모델 경로 수정

### 마커 위치 변경
`src/components/Markers.tsx`에서 `markers` 배열의 `position` 값 수정

### 모달 콘텐츠 수정
`src/components/Modal.tsx`에서 `modalContent` 객체 수정

## 🔮 확장 가능성

이 프로젝트는 다음과 같이 확장할 수 있습니다:

- **About 페이지**: 개인 소개 및 경력 정보
- **Contact 페이지**: 연락처 및 소셜 미디어 링크
- **프로젝트 상세 페이지**: 각 마커별 상세 정보
- **다크 모드**: 테마 전환 기능
- **반응형 디자인**: 모바일 최적화
- **사운드 효과**: 3D 환경음 및 인터랙션 사운드

## 📝 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다.
