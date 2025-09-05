// GLTF 섬 모델 생성 스크립트
// 실행: node scripts/generate-island.js

const fs = require('fs');
const path = require('path');

// 간단한 GLTF JSON 구조 생성
const gltf = {
  "asset": {
    "version": "2.0",
    "generator": "Custom Island Generator"
  },
  "scene": 0,
  "scenes": [
    {
      "nodes": [0, 1, 2, 3, 4]
    }
  ],
  "nodes": [
    {
      "name": "IslandBase",
      "mesh": 0
    },
    {
      "name": "IslandCenter",
      "mesh": 1
    },
    {
      "name": "Hill1",
      "mesh": 2
    },
    {
      "name": "Hill2", 
      "mesh": 3
    },
    {
      "name": "Hill3",
      "mesh": 4
    }
  ],
  "meshes": [
    {
      "name": "IslandBase",
      "primitives": [
        {
          "attributes": {
            "POSITION": 0,
            "NORMAL": 1
          },
          "indices": 2
        }
      ]
    },
    {
      "name": "IslandCenter",
      "primitives": [
        {
          "attributes": {
            "POSITION": 3,
            "NORMAL": 4
          },
          "indices": 5
        }
      ]
    },
    {
      "name": "Hill1",
      "primitives": [
        {
          "attributes": {
            "POSITION": 6,
            "NORMAL": 7
          },
          "indices": 8
        }
      ]
    },
    {
      "name": "Hill2",
      "primitives": [
        {
          "attributes": {
            "POSITION": 9,
            "NORMAL": 10
          },
          "indices": 11
        }
      ]
    },
    {
      "name": "Hill3",
      "primitives": [
        {
          "attributes": {
            "POSITION": 12,
            "NORMAL": 13
          },
          "indices": 14
        }
      ]
    }
  ],
  "accessors": [
    // IslandBase vertices
    {
      "bufferView": 0,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3",
      "min": [-4, -1, -4],
      "max": [4, 1, 4]
    },
    // IslandBase normals
    {
      "bufferView": 1,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3"
    },
    // IslandBase indices
    {
      "bufferView": 2,
      "componentType": 5123,
      "count": 36,
      "type": "SCALAR"
    },
    // IslandCenter vertices
    {
      "bufferView": 3,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3",
      "min": [-3, 0, -3],
      "max": [3, 1, 3]
    },
    // IslandCenter normals
    {
      "bufferView": 4,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3"
    },
    // IslandCenter indices
    {
      "bufferView": 5,
      "componentType": 5123,
      "count": 36,
      "type": "SCALAR"
    },
    // Hill1 vertices (sphere approximation)
    {
      "bufferView": 6,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3",
      "min": [-1, 0, -1],
      "max": [1, 1, 1]
    },
    // Hill1 normals
    {
      "bufferView": 7,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3"
    },
    // Hill1 indices
    {
      "bufferView": 8,
      "componentType": 5123,
      "count": 36,
      "type": "SCALAR"
    },
    // Hill2 vertices
    {
      "bufferView": 9,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3",
      "min": [-0.8, 0, -0.8],
      "max": [0.8, 0.8, 0.8]
    },
    // Hill2 normals
    {
      "bufferView": 10,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3"
    },
    // Hill2 indices
    {
      "bufferView": 11,
      "componentType": 5123,
      "count": 36,
      "type": "SCALAR"
    },
    // Hill3 vertices
    {
      "bufferView": 12,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3",
      "min": [-0.6, 0, -0.6],
      "max": [0.6, 0.6, 0.6]
    },
    // Hill3 normals
    {
      "bufferView": 13,
      "componentType": 5126,
      "count": 8,
      "type": "VEC3"
    },
    // Hill3 indices
    {
      "bufferView": 14,
      "componentType": 5123,
      "count": 36,
      "type": "SCALAR"
    }
  ],
  "bufferViews": [
    // 각 메시의 버퍼 뷰들 (실제로는 바이너리 데이터가 필요)
    { "buffer": 0, "byteOffset": 0, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 96, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 192, "byteLength": 72 },
    { "buffer": 0, "byteOffset": 264, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 360, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 456, "byteLength": 72 },
    { "buffer": 0, "byteOffset": 528, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 624, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 720, "byteLength": 72 },
    { "buffer": 0, "byteOffset": 792, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 888, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 984, "byteLength": 72 },
    { "buffer": 0, "byteOffset": 1056, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 1152, "byteLength": 96 },
    { "buffer": 0, "byteOffset": 1248, "byteLength": 72 }
  ],
  "buffers": [
    {
      "byteLength": 1320,
      "uri": "data:application/octet-stream;base64," + Buffer.alloc(1320).toString('base64')
    }
  ]
};

// GLTF 파일 저장
const outputPath = path.join(__dirname, '../public/models/island.glb');
const gltfJson = JSON.stringify(gltf, null, 2);

// 실제로는 바이너리 GLB 파일을 생성해야 하지만, 
// 여기서는 JSON 형태로 저장 (개발용)
const jsonPath = path.join(__dirname, '../public/models/island.gltf');
fs.writeFileSync(jsonPath, gltfJson);

console.log('GLTF 파일이 생성되었습니다:', jsonPath);
console.log('실제 GLB 파일을 사용하려면 Blender나 다른 3D 도구를 사용하세요.');
