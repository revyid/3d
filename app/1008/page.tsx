'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { Vector3, Quaternion, TextureLoader, Texture } from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

const artworkData = [
  {
    "id": "islamisasi-1",
    "title": "Masuknya Islam ke Nusantara",
    "year": "Abad ke-13 hingga ke-16 M",
    "src": "/ms/1000/1.jpg",
    "description": "Islamisasi di Nusantara berlangsung secara damai melalui berbagai jalur, antara lain: Perkawinan, Perdagangan, Dakwah, Seni Budaya, dan Tasawuf. Terdapat juga beberapa teori mengenai asal dan waktu kedatangan Islam ke wilayah ini.",
    "theme": "Jalur-Jalur Utama"
  },
  {
    "id": "islamisasi-2",
    "title": "Jalur Perkawinan",
    "year": "Abad ke-15 M",
    "src": "/ms/1000/2.jpg",
    "description": "Perkawinan adalah jalur yang efektif, di mana pedagang Muslim menikahi wanita pribumi (seringkali putri bangsawan) yang terlebih dahulu memeluk Islam, menghasilkan keturunan Muslim dan memperluas pengaruh agama hingga ke lingkungan istana.",
    "theme": "Jalur Perkawinan"
  },
  {
    "id": "islamisasi-3",
    "title": "Jalur Dakwah dan Pendidikan",
    "year": "Abad ke-15 M",
    "src": "/ms/1000/3.jpg",
    "description": "Para ulama dan mubaligh (seperti Wali Songo di Jawa) menyebarkan Islam secara langsung melalui pengajaran di surau dan pesantren. Pesantren menjadi pusat pendidikan yang melahirkan generasi baru ulama dan pemimpin Muslim.",
    "theme": "Jalur Dakwah"
  },
  {
    "id": "islamisasi-4",
    "title": "Jalur Perdagangan",
    "year": "Abad ke-7 hingga ke-16 M",
    "src": "/ms/1000/4.jpg",
    "description": "Para pedagang Muslim dari Arab, Persia, dan Gujarat singgah di pelabuhan Nusantara. Interaksi ekonomi yang intensif menumbuhkan komunitas Muslim di pesisir, yang menjadi cikal bakal permukiman dan pusat dakwah.",
    "theme": "Jalur Perdagangan"
  },
  {
    "id": "islamisasi-5",
    "title": "Jalur Seni dan Budaya",
    "year": "Abad ke-15 M",
    "src": "/ms/1000/5.jpg",
    "description": "Penyebaran Islam dilakukan melalui adaptasi dan akulturasi budaya lokal. Contoh paling terkenal adalah Sunan Kalijaga yang menggunakan media seni wayang, ukiran, dan gending (lagu) untuk menyampaikan ajaran Islam secara halus dan mudah diterima.",
    "theme": "Jalur Seni & Budaya"
  },
  {
    "id": "islamisasi-6",
    "title": "Teori Gujarat (India)",
    "year": "Abad ke-13 M",
    "src": "/ms/1000/6.jpg",
    "description": "Teori ini menyatakan bahwa Islam masuk ke Nusantara dari pedagang Gujarat (India) pada sekitar abad ke-13 M. Bukti pendukung utama adalah penemuan batu nisan Sultan Malik As-Saleh di Pasai yang mirip dengan corak nisan di Gujarat.",
    "theme": "Teori Islamisasi"
  },
  {
    "id": "islamisasi-7",
    "title": "Teori Arab/Mekkah",
    "year": "Abad ke-7 M",
    "src": "/ms/1000/7.jpg",
    "description": "Teori ini berpendapat bahwa Islam datang langsung dari Arab (Timur Tengah) sejak abad ke-7 Masehi. Bukti pendukungnya adalah jalur perdagangan Arab yang sudah ramai sejak masa awal, serta kesamaan mazhab Syafi'i yang dianut di Nusantara dan Arab.",
    "theme": "Teori Islamisasi"
  },
  {
    "id": "islamisasi-8",
    "title": "Teori Persia",
    "year": "Abad ke-13 M",
    "src": "/ms/1000/8.jpg",
    "description": "Teori ini menyebutkan bahwa Islam datang dari Persia (Iran). Bukti yang sering digunakan adalah kesamaan tradisi budaya Islam di Nusantara dengan Persia, seperti perayaan 10 Muharram (Asyura) di beberapa daerah yang mirip dengan budaya Syiah Persia.",
    "theme": "Teori Islamisasi"
  },
  {
    "id": "islamisasi-9",
    "title": "Islamisasi di Muara Bungo (Jambi)",
    "year": "Abad ke-19 M",
    "src": "/ms/1000/9.jpg",
    "description": "Proses Islamisasi di Muara Bungo merupakan bagian dari penyebaran Islam di hulu Sungai Batanghari, Kesultanan Jambi. Tokoh dakwah awal diyakini berasal dari jalur Jawa dan Minangkabau. Bukti penguatan Islam ditunjukkan dengan pembangunan masjid-masjid tua, seperti Masjid Al-Falah di Empelu (dibangun ulang 1827) dan Masjid Al-Munawwaroh (cikal bakal surau 1900) yang menjadi pusat pendidikan dan dakwah.",
    "theme": "Islamisasi Regional"
  },
  {
    "id": "islamisasi-10",
    "title": "Seni dan Budaya Islam Muara Bungo",
    "year": "Abad ke-19 M - Sekarang",
    "src": "/ms/1000/10.jpg",
    "description": "Seni dan budaya Islam di Muara Bungo (Jambi) sangat kental dengan tradisi Melayu dan lokalitas. Ini terlihat pada arsitektur masjid tradisional yang menyerupai rumah panggung Melayu, serta seni ukir (kaligrafi) pada mimbar dan dinding. Tradisi lisan dan kesenian yang bernuansa Islami, seperti zikir maulid dan seni hadrah/rebana, digunakan untuk menyebarkan ajaran agama dalam acara adat dan keagamaan.",
    "theme": "Seni & Budaya Regional"
  },
  {
    "id": "islamisasi-11",
    "title": "Pawai Obor 10 Muharram (Asyura)",
    "year": "Masa Kini (Tradisi Tahunan)",
    "src": "/ms/1000/11.jpg",
    "description": "Pawai Obor yang dilaksanakan di Muara Bungo sering terkait dengan peringatan 10 Muharram (Hari Asyura), di mana kegiatan ini menjadi simbol penyambutan dan penghormatan terhadap hari penting dalam kalender Hijriah. Pawai ini bertujuan mempererat kebersamaan dan memeriahkan hari raya Islam, yang sering diiringi dengan kegiatan amal atau pembacaan sholawat.",
    "theme": "Tradisi Keagamaan"
  },
  {
    "id": "islamisasi-12",
    "title": "Tradisi Betimbang/Mengembang Tando",
    "year": "Tradisi Lokal Melayu",
    "src": "/ms/1000/12.jpg",
    "description": "Tradisi 'Betimbang' (atau 'Mengembang Tando' di beberapa dusun) terkait dengan ritual siklus hidup masyarakat, khususnya dalam adat pernikahan (Tando) atau penimbangan bayi (Betimbang). Meskipun memiliki akar adat pra-Islam, ritual ini telah diakulturasi dengan pembacaan doa-doa dan ayat suci Al-Qur'an, menjadikannya bagian dari budaya Islam Melayu setempat.",
    "theme": "Akulturasi Budaya"
  }
];

const SPACING = 8;
const WALL_OFFSET = 11;
const BASE_HEIGHT = 3.5;
const ENTRANCE_ZONE = 25;

const generateArtworkPositions = (artworks: typeof artworkData) => {
  return artworks.map((artwork, index) => {
    const isLeftWall = index % 2 === 0;
    const groupIndex = Math.floor(index / 2);
    
    return {
      ...artwork,
      position: {
        x: isLeftWall ? -WALL_OFFSET : WALL_OFFSET,
        y: BASE_HEIGHT,
        z: -groupIndex * SPACING - 5,
      },
      wall: isLeftWall ? 'left' : 'right',
    };
  });
};

const positionedArtworks = generateArtworkPositions(artworkData);

const AUTOPLAY_DELAY = 2.5;

const generateCameraWaypoints = (artworks: ReturnType<typeof generateArtworkPositions>) => {
  return artworks.map((artwork) => {
    const zOffset = 2.5;
    const camX = artwork.position.x < 0 ? -WALL_OFFSET + 7 : WALL_OFFSET - 7;

    return {
      pos: [camX, 3.5, artwork.position.z + zOffset],
      look: [artwork.position.x, artwork.position.y, artwork.position.z],
      duration: 3,
    };
  });
};

const cameraWaypoints = generateCameraWaypoints(positionedArtworks);

const galleryLength = Math.abs(positionedArtworks[positionedArtworks.length - 1].position.z) + 35;

const easeInOutQuart = (t: number) => t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

function createTextureFromCanvas(width: number, height: number, generator: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  
  generator(ctx);
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipMapLinearFilter;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function generateWallTexture() {
  return createTextureFromCanvas(512, 512, (ctx: CanvasRenderingContext2D) => {
    const baseGray = '#e8ecf0';
    ctx.fillStyle = baseGray;
    ctx.fillRect(0, 0, 512, 512);
    
    for (let i = 0; i < 150; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = `rgba(80, 85, 95, ${Math.random() * 0.1})`;
      ctx.fillRect(x, y, Math.random() * 2 + 0.5, Math.random() * 2 + 0.5);
    }
    
    for (let x = 0; x < 512; x += 64) {
      ctx.strokeStyle = `rgba(70, 75, 85, ${0.15})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
  });
}

function generateWoodFloorTexture() {
  return createTextureFromCanvas(1024, 1024, (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#5d4e37';
    ctx.fillRect(0, 0, 1024, 1024);
    
    const plankHeight = 85;
    const plankWidth = 1024;
    
    for (let y = 0; y < 1024; y += plankHeight) {
      const woodShade = Math.random() * 30 - 15;
      const baseR = 93 + woodShade;
      const baseG = 78 + woodShade;
      const baseB = 55 + woodShade;
      
      const gradient = ctx.createLinearGradient(0, y, 0, y + plankHeight);
      gradient.addColorStop(0, `rgb(${baseR - 10}, ${baseG - 10}, ${baseB - 10})`);
      gradient.addColorStop(0.5, `rgb(${baseR}, ${baseG}, ${baseB})`);
      gradient.addColorStop(1, `rgb(${baseR - 8}, ${baseG - 8}, ${baseB - 8})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, y, plankWidth, plankHeight);
      
      ctx.strokeStyle = `rgba(40, 30, 20, ${0.6 + Math.random() * 0.2})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(plankWidth, y);
      ctx.stroke();
      
      for (let i = 0; i < 8; i++) {
        const grainY = y + Math.random() * plankHeight;
        const grainX = Math.random() * plankWidth;
        ctx.strokeStyle = `rgba(40, 30, 20, ${Math.random() * 0.15})`;
        ctx.lineWidth = 0.5 + Math.random();
        ctx.beginPath();
        ctx.moveTo(grainX, grainY);
        ctx.lineTo(grainX + Math.random() * 60 + 20, grainY + (Math.random() - 0.5) * 5);
        ctx.stroke();
      }
    }
    
    for (let i = 0; i < 200; i++) {
      const x = Math.random() * 1024;
      const y = Math.random() * 1024;
      ctx.fillStyle = `rgba(40, 30, 20, ${Math.random() * 0.2})`;
      ctx.fillRect(x, y, Math.random() * 3 + 1, Math.random() * 3 + 1);
    }
  });
}

function generateWoodCeilingTexture() {
  return createTextureFromCanvas(1024, 1024, (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#6b5a47';
    ctx.fillRect(0, 0, 1024, 1024);
    
    const beamWidth = 128;
    
    for (let x = 0; x < 1024; x += beamWidth) {
      const woodShade = Math.random() * 25 - 12;
      const baseR = 107 + woodShade;
      const baseG = 90 + woodShade;
      const baseB = 71 + woodShade;
      
      const gradient = ctx.createLinearGradient(x, 0, x + beamWidth, 0);
      gradient.addColorStop(0, `rgb(${baseR - 12}, ${baseG - 12}, ${baseB - 12})`);
      gradient.addColorStop(0.5, `rgb(${baseR}, ${baseG}, ${baseB})`);
      gradient.addColorStop(1, `rgb(${baseR - 10}, ${baseG - 10}, ${baseB - 10})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(x, 0, beamWidth, 1024);
      
      ctx.strokeStyle = `rgba(50, 40, 30, ${0.5 + Math.random() * 0.3})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1024);
      ctx.stroke();
      
      for (let i = 0; i < 12; i++) {
        const grainX = x + Math.random() * beamWidth;
        const grainY = Math.random() * 1024;
        ctx.strokeStyle = `rgba(50, 40, 30, ${Math.random() * 0.2})`;
        ctx.lineWidth = 0.5 + Math.random();
        ctx.beginPath();
        ctx.moveTo(grainX, grainY);
        ctx.lineTo(grainX + (Math.random() - 0.5) * 8, grainY + Math.random() * 80 + 30);
        ctx.stroke();
      }
    }
  });
}

function Chandelier({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.6, 8]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.4, 0.3, 16]} />
        <meshStandardMaterial color="#8b7355" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <torusGeometry args={[0.55, 0.03, 12, 24]} />
        <meshStandardMaterial color="#b8985d" roughness={0.35} metalness={0.7} />
      </mesh>
      {[0, 72, 144, 216, 288].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 0.45;
        const z = Math.sin(rad) * 0.45;
        return (
          <group key={i}>
            <mesh position={[x, -0.15, z]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial 
                color="#fff9e6" 
                emissive="#ffebb3" 
                emissiveIntensity={1.8}
                roughness={0.2}
                metalness={0.1}
              />
            </mesh>
            <pointLight
              position={[x, -0.15, z]}
              intensity={2.2}
              distance={15}
              color="#ffe8b8"
              decay={1.8}
            />
          </group>
        );
      })}
      <pointLight
        position={[0, 0, 0]}
        intensity={1.5}
        distance={18}
        color="#fff5e0"
        decay={1.9}
      />
    </group>
  );
}

function SpotlightFrame({ position, direction }: { position: [number, number, number]; direction: 'left' | 'right' }) {
  const angle = direction === 'left' ? 0.45 : -0.45;
  
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[0.25, 0.06, 0.25]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.25} metalness={0.85} />
      </mesh>
      
      <mesh position={[0, -0.05, 0]} rotation={[angle, 0, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.2, 12]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.8} />
      </mesh>
      
      <mesh position={[0, -0.2, 0.12]} rotation={[angle + 0.3, 0, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.08, 0.22, 16]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.3} metalness={0.75} />
      </mesh>
      
      <mesh position={[0, -0.32, 0.18]} rotation={[angle + 0.3, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.03, 16]} />
        <meshStandardMaterial 
          color="#fff9f0" 
          emissive="#ffe5b3"
          emissiveIntensity={0.6}
          roughness={0.1} 
          metalness={0.9}
          transparent
          opacity={0.9}
        />
      </mesh>
      
      <spotLight
        position={[0, -0.35, 0.2]}
        angle={0.7}
        penumbra={0.6}
        intensity={3.5}
        distance={22}
        color="#fff8e6"
        castShadow={false}
        decay={1.6}
      />
      
      <pointLight
        position={[0, -0.3, 0.15]}
        intensity={1.2}
        distance={8}
        color="#fff9f0"
        decay={2}
      />
    </group>
  );
}

function PictureFrame({ artwork, isActive }: { artwork: ReturnType<typeof generateArtworkPositions>[number]; isActive: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [texture, setTexture] = useState<Texture | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useMemo(() => {
    let isMounted = true;
    const loader = new TextureLoader();
    loader.load(
      artwork.src,
      (tex) => {
        if (!isMounted) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.magFilter = THREE.LinearFilter;
        tex.minFilter = THREE.LinearMipMapLinearFilter;
        setTexture(tex);
        setImageLoaded(true);
      },
      undefined,
      () => {
        if (isMounted) setImageLoaded(true);
      }
    );
    return () => { isMounted = false; };
  }, [artwork.src]);

  useFrame(() => {
    if (!groupRef.current) return;
    const targetScale = isActive ? 1.06 : 1;
    groupRef.current.scale.lerp(new Vector3(targetScale, targetScale, targetScale), 0.08);
  });

  const frameWidth = 4.2;
  const frameHeight = 4.2;
  const frameDepth = 0.1;
  const frameThickness = 0.15;
  const matteWidth = 0.25;

  const isLeftWall = artwork.wall === 'left';
  const rotation: [number, number, number] = isLeftWall ? [0, Math.PI / 2, 0] : [0, -Math.PI / 2, 0];

  return (
    <group ref={groupRef} position={[artwork.position.x, artwork.position.y, artwork.position.z]} rotation={rotation}>
      {imageLoaded && (
        <mesh position={[0, 0, 0.05]} castShadow>
          <planeGeometry args={[frameWidth - matteWidth * 2 - frameThickness * 2, frameHeight - matteWidth * 2 - frameThickness * 2]} />
          {texture ? (
            <meshStandardMaterial 
              map={texture}
              toneMapped={false}
              emissive="#000000"
              emissiveIntensity={0}
            />
          ) : (
            <meshStandardMaterial color="#888" roughness={0.8} />
          )}
        </mesh>
      )}

      <mesh position={[0, 0, 0.03]} receiveShadow>
        <planeGeometry args={[frameWidth - frameThickness * 2, frameHeight - frameThickness * 2]} />
        <meshStandardMaterial color="#fafafa" roughness={0.3} metalness={0.02} />
      </mesh>

      <mesh position={[0, frameHeight / 2 - frameThickness / 2, 0.02]}>
        <boxGeometry args={[frameWidth, frameThickness, frameDepth]} />
        <meshStandardMaterial 
          color="#7a6652" 
          roughness={0.3} 
          metalness={0.08}
          envMapIntensity={0.5}
        />
      </mesh>

      <mesh position={[0, -(frameHeight / 2 - frameThickness / 2), 0.02]}>
        <boxGeometry args={[frameWidth, frameThickness, frameDepth]} />
        <meshStandardMaterial 
          color="#7a6652" 
          roughness={0.3} 
          metalness={0.08}
          envMapIntensity={0.5}
        />
      </mesh>

      <mesh position={[-(frameWidth / 2 - frameThickness / 2), 0, 0.02]}>
        <boxGeometry args={[frameThickness, frameHeight, frameDepth]} />
        <meshStandardMaterial 
          color="#7a6652" 
          roughness={0.3} 
          metalness={0.08}
          envMapIntensity={0.5}
        />
      </mesh>

      <mesh position={[(frameWidth / 2 - frameThickness / 2), 0, 0.02]}>
        <boxGeometry args={[frameThickness, frameHeight, frameDepth]} />
        <meshStandardMaterial 
          color="#7a6652" 
          roughness={0.3} 
          metalness={0.08}
          envMapIntensity={0.5}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[frameWidth + 0.01, frameHeight + 0.01, 0.02]} />
        <meshStandardMaterial 
          color="#8a7a68" 
          roughness={0.35} 
          metalness={0.1}
        />
      </mesh>

      {isActive && (
        <>
          <spotLight
            position={[0, 3.5, 3.2]}
            angle={0.45}
            penumbra={0.65}
            intensity={12}
            distance={18}
            color="#fff5e1"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.00004}
            decay={1.7}
          />
          
          <pointLight
            position={[0, 2, 2.5]}
            intensity={5.0}
            distance={12}
            color="#fff9f0"
            decay={1.8}
          />
          
          <pointLight
            position={[artwork.position.x > 0 ? 4 : -4, 4.5, artwork.position.z]}
            intensity={4.0}
            distance={10}
            color="#ffecd9"
            decay={2}
          />
          
          <pointLight
            position={[artwork.position.x > 0 ? -2 : 2, 3, artwork.position.z - 1]}
            intensity={2.2}
            distance={8}
            color="#fff4e0"
            decay={2.2}
          />
        </>
      )}
    </group>
  );
}

function GalleryEnvironment() {
  const wallTexture = useMemo(() => generateWallTexture(), []);
  const floorTexture = useMemo(() => generateWoodFloorTexture(), []);
  const ceilingTexture = useMemo(() => generateWoodCeilingTexture(), []);

  useEffect(() => {
    if (floorTexture) {
      floorTexture.repeat.set(4, galleryLength / 20);
    }
    if (ceilingTexture) {
      ceilingTexture.repeat.set(2, galleryLength / 25);
    }
    if (wallTexture) {
      wallTexture.repeat.set(1, galleryLength / 10);
    }
  }, [floorTexture, ceilingTexture, wallTexture]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -(galleryLength + ENTRANCE_ZONE) / 2 + ENTRANCE_ZONE / 2]} receiveShadow>
        <planeGeometry args={[28, galleryLength + ENTRANCE_ZONE]} />
        <meshStandardMaterial 
          map={floorTexture}
          color="#5d4e37" 
          roughness={0.7} 
          metalness={0.05}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[-14, 6.5, -(galleryLength + ENTRANCE_ZONE) / 2 + ENTRANCE_ZONE / 2]}>
        <boxGeometry args={[0.4, 13, galleryLength + ENTRANCE_ZONE]} />
        <meshStandardMaterial 
          map={wallTexture}
          color="#e8ecf0" 
          roughness={0.75} 
          metalness={0.01}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[14, 6.5, -(galleryLength + ENTRANCE_ZONE) / 2 + ENTRANCE_ZONE / 2]}>
        <boxGeometry args={[0.4, 13, galleryLength + ENTRANCE_ZONE]} />
        <meshStandardMaterial 
          map={wallTexture}
          color="#e8ecf0" 
          roughness={0.75} 
          metalness={0.01}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 13, -(galleryLength + ENTRANCE_ZONE) / 2 + ENTRANCE_ZONE / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[28, galleryLength + ENTRANCE_ZONE]} />
        <meshStandardMaterial 
          map={ceilingTexture}
          color="#6b5a47" 
          roughness={0.65} 
          metalness={0.02}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 6.5, -galleryLength + ENTRANCE_ZONE / 2 - 0.7]}>
        <boxGeometry args={[28, 13, 1.4]} />
        <meshStandardMaterial 
          map={wallTexture}
          color="#e8ecf0" 
          roughness={0.75} 
          metalness={0.01}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 6.5, ENTRANCE_ZONE / 2 + 0.7]}>
        <boxGeometry args={[28, 13, 1.4]} />
        <meshStandardMaterial 
          map={wallTexture}
          color="#e8ecf0" 
          roughness={0.75} 
          metalness={0.01}
          toneMapped={false}
        />
      </mesh>

      {[...Array(Math.ceil(galleryLength / 12))].map((_, i) => {
        const zPos = 18 - i * 12;
        const showBench = i % 2 === 0;
        
        return (
          <React.Fragment key={`furniture-${i}`}>
            {showBench && (
              <group>
                <mesh 
                  position={[0, 0.01, zPos]} 
                  rotation={[-Math.PI / 2, 0, 0]}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[3.2, 1, 0.6]} />
                  <meshStandardMaterial color="#8d7659" roughness={0.52} metalness={0.14} />
                </mesh>
                <mesh 
                  position={[-1.4, 0.01, zPos]} 
                  castShadow
                >
                  <boxGeometry args={[0.35, 0.35, 1]} />
                  <meshStandardMaterial color="#7a6349" roughness={0.5} metalness={0.12} />
                </mesh>
                <mesh 
                  position={[1.4, 0.01, zPos]} 
                  castShadow
                >
                  <boxGeometry args={[0.35, 0.35, 1]} />
                  <meshStandardMaterial color="#7a6349" roughness={0.5} metalness={0.12} />
                </mesh>
              </group>
            )}
          </React.Fragment>
        );
      })}

      {[...Array(Math.ceil(galleryLength / 10))].map((_, i) => (
        <React.Fragment key={`ceiling-detail-${i}`}>
          <mesh position={[-11, 12.6, 15 - i * 10]}>
            <boxGeometry args={[1.8, 0.2, 0.2]} />
            <meshStandardMaterial color="#5a4a38" roughness={0.58} metalness={0.06} />
          </mesh>
          <mesh position={[11, 12.6, 15 - i * 10]}>
            <boxGeometry args={[1.8, 0.2, 0.2]} />
            <meshStandardMaterial color="#5a4a38" roughness={0.58} metalness={0.06} />
          </mesh>
        </React.Fragment>
      ))}

      {[...Array(6)].map((_, i) => (
        <group key={`column-${i}`}>
          <mesh position={[-12, 6.5, 12 - i * 14]} castShadow receiveShadow>
            <cylinderGeometry args={[0.35, 0.35, 13, 12]} />
            <meshStandardMaterial color="#8a8a8a" roughness={0.65} metalness={0.05} />
          </mesh>
          <mesh position={[12, 6.5, 12 - i * 14]} castShadow receiveShadow>
            <cylinderGeometry args={[0.35, 0.35, 13, 12]} />
            <meshStandardMaterial color="#8a8a8a" roughness={0.65} metalness={0.05} />
          </mesh>
          <mesh position={[-12, 13.2, 12 - i * 14]}>
            <cylinderGeometry args={[0.5, 0.35, 0.4, 12]} />
            <meshStandardMaterial color="#7a7a7a" roughness={0.6} metalness={0.08} />
          </mesh>
          <mesh position={[12, 13.2, 12 - i * 14]}>
            <cylinderGeometry args={[0.5, 0.35, 0.4, 12]} />
            <meshStandardMaterial color="#7a7a7a" roughness={0.6} metalness={0.08} />
          </mesh>
        </group>
      ))}

      <group position={[0, 0, ENTRANCE_ZONE / 2 - 5]}>
        <mesh position={[-5, 4.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 9, 0.5]} />
          <meshStandardMaterial color="#8b7355" roughness={0.5} metalness={0.15} />
        </mesh>
        <mesh position={[5, 4.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 9, 0.5]} />
          <meshStandardMaterial color="#8b7355" roughness={0.5} metalness={0.15} />
        </mesh>
        <mesh position={[0, 9.2, 0]} castShadow>
          <boxGeometry args={[11.5, 0.8, 0.5]} />
          <meshStandardMaterial color="#8b7355" roughness={0.5} metalness={0.15} />
        </mesh>
        <mesh position={[-5.75, 7, 0]} castShadow>
          <boxGeometry args={[0.5, 4.4, 0.5]} />
          <meshStandardMaterial color="#9d8566" roughness={0.48} metalness={0.12} />
        </mesh>
        <mesh position={[5.75, 7, 0]} castShadow>
          <boxGeometry args={[0.5, 4.4, 0.5]} />
          <meshStandardMaterial color="#9d8566" roughness={0.48} metalness={0.12} />
        </mesh>
        <mesh position={[0, 9.8, 0]} castShadow>
          <boxGeometry args={[12, 0.3, 0.6]} />
          <meshStandardMaterial color="#7a6349" roughness={0.45} metalness={0.2} />
        </mesh>
      </group>

      {[...Array(Math.ceil(galleryLength / 20))].map((_, i) => (
        <Chandelier 
          key={`chandelier-${i}`}
          position={[0, 11, 10 - i * 20]} 
        />
      ))}

      {positionedArtworks.map((artwork, i) => (
        <React.Fragment key={`spotlight-${i}`}>
          <SpotlightFrame 
            position={[
              artwork.position.x,
              artwork.position.y + 3.5,
              artwork.position.z
            ]}
            direction={artwork.wall === 'left' ? 'left' : 'right'}
          />
        </React.Fragment>
      ))}
    </group>
  );
}

function LightingSetup() {
  return (
    <>
      <ambientLight intensity={0.55} color="#fefdfb" />
      
      <directionalLight
        position={[25, 40, 35]}
        intensity={1.2}
        color="#fffcf5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
        shadow-camera-near={1}
        shadow-camera-far={130}
        shadow-bias={-0.0001}
      />
      
      <hemisphereLight
        args={['#fffef8', '#9a8a7a', 0.6]}
        position={[0, 30, 0]}
      />
      
      <directionalLight
        position={[-20, 25, -20]}
        intensity={0.5}
        color="#fff9f0"
      />
      
      {positionedArtworks.map((artwork, i) => (
        <React.Fragment key={`ceiling-light-${i}`}>
          <spotLight
            position={[artwork.position.x > 0 ? 6 : -6, 11.8, artwork.position.z]}
            intensity={2.0}
            angle={0.65}
            penumbra={0.6}
            distance={20}
            color="#fffcf2"
            castShadow={false}
            decay={1.8}
          />
          <pointLight
            position={[artwork.position.x > 0 ? -4 : 4, 9, artwork.position.z]}
            intensity={1.2}
            distance={12}
            color="#fff7eb"
            decay={2}
          />
        </React.Fragment>
      ))}

      {[...Array(Math.ceil(galleryLength / 8))].map((_, i) => (
        <React.Fragment key={`ambient-${i}`}>
          <pointLight
            position={[0, 10, 20 - i * 8]}
            intensity={0.8}
            distance={16}
            color="#fffaf2"
            decay={1.9}
          />
          <pointLight
            position={[-8, 8, 20 - i * 8]}
            intensity={0.5}
            distance={12}
            color="#fff8ed"
            decay={2}
          />
          <pointLight
            position={[8, 8, 20 - i * 8]}
            intensity={0.5}
            distance={12}
            color="#fff8ed"
            decay={2}
          />
        </React.Fragment>
      ))}
      
      {[...Array(Math.ceil(galleryLength / 10))].map((_, i) => (
        <React.Fragment key={`corridor-light-${i}`}>
          <pointLight
            position={[-10, 8.5, 20 - i * 10]}
            intensity={0.7}
            distance={14}
            color="#fffbf0"
            decay={2}
          />
          <pointLight
            position={[10, 8.5, 20 - i * 10]}
            intensity={0.7}
            distance={14}
            color="#fffbf0"
            decay={2}
          />
        </React.Fragment>
      ))}
      
      {[...Array(Math.ceil(galleryLength / 12))].map((_, i) => (
        <React.Fragment key={`wall-wash-${i}`}>
          <pointLight
            position={[-12, 7, 15 - i * 12]}
            intensity={0.5}
            distance={8}
            color="#fff9f0"
            decay={2.1}
          />
          <pointLight
            position={[12, 7, 15 - i * 12]}
            intensity={0.5}
            distance={8}
            color="#fff9f0"
            decay={2.1}
          />
        </React.Fragment>
      ))}
    </>
  );
}

function GalleryScene({ currentIndex, isPlaying, onAnimComplete }: { currentIndex: number; isPlaying: boolean; onAnimComplete: () => void }) {
  const { camera } = useThree();
  const animState = useRef({ progress: 0, startPos: new Vector3(), startQuat: new Quaternion() });

  const waypoint = cameraWaypoints[Math.min(currentIndex, cameraWaypoints.length - 1)];

  useEffect(() => {
    animState.current.progress = 0;
    animState.current.startPos.copy(camera.position);
    animState.current.startQuat.copy(camera.quaternion);
  }, [currentIndex, camera]);

  useFrame(({ clock }) => {
    const state = animState.current;
    const duration = waypoint.duration * 60;

    if (state.progress < duration) {
      state.progress += 1;
      const t = easeInOutQuart(Math.min(state.progress / duration, 1));

      camera.position.lerpVectors(
        state.startPos,
        new Vector3(...waypoint.pos),
        t
      );

      const targetQuat = new Quaternion();
      const mat = new THREE.Matrix4();
      mat.lookAt(
        camera.position,
        new Vector3(...waypoint.look),
        camera.up
      );
      targetQuat.setFromRotationMatrix(mat);
      camera.quaternion.slerp(targetQuat, t);
    } else if (state.progress === duration) {
      state.progress += 1;
      onAnimComplete();
    }
    
    if (state.progress > duration) {
      const sway = Math.sin(clock.elapsedTime * 0.3) * 0.015;
      camera.position.x += sway;
    }
  });

  return (
    <>
      <LightingSetup />
      <GalleryEnvironment />
      {positionedArtworks.map((artwork, idx) => (
        <PictureFrame
          key={artwork.id}
          artwork={artwork}
          isActive={idx === currentIndex}
        />
      ))}
    </>
  );
}

function LoadingBar() {
  const { progress } = useProgress();
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 0.4 }}
      className="pointer-events-none flex h-screen items-center justify-center"
    >
      <div className="w-72 h-2.5 bg-white/10 rounded-full overflow-hidden backdrop-blur-md border border-white/20">
        <motion.div
          className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}

export default function MuseumPage() {
  const [hasEntered, setHasEntered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    setIsMobile(/iPhone|iPad|iPod|Android/i.test(userAgent));
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  useEffect(() => {
    const handleWelcomeKeydown = (e: KeyboardEvent) => {
      if (showWelcome) {
        setShowWelcome(false);
      }
    };
    const handleWelcomeTouch = () => {
      if (showWelcome) {
        setShowWelcome(false);
      }
    };
    window.addEventListener('keydown', handleWelcomeKeydown);
    window.addEventListener('touchstart', handleWelcomeTouch);
    return () => {
      window.removeEventListener('keydown', handleWelcomeKeydown);
      window.removeEventListener('touchstart', handleWelcomeTouch);
    };
  }, [showWelcome]);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((p) => Math.max(0, p - 1));
        setIsPlaying(false);
      }
      if (e.key === 'ArrowRight') {
        setCurrentIndex((p) => Math.min(cameraWaypoints.length - 1, p + 1));
        setIsPlaying(false);
      }
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    const handleTouchStart = (e: TouchEvent) => {
      setTouchStart(e.touches[0].clientX);
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStart === null) return;
      const touchEnd = e.changedTouches[0].clientX;
      const diff = touchStart - touchEnd;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          setCurrentIndex((p) => Math.min(cameraWaypoints.length - 1, p + 1));
        } else {
          setCurrentIndex((p) => Math.max(0, p - 1));
        }
        setIsPlaying(false);
      }
      setTouchStart(null);
    };
    
    window.addEventListener('keydown', handleKeydown);
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [touchStart]);

  const handleAnimComplete = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (isPlaying) {
      if (currentIndex < cameraWaypoints.length - 1) {
        timerRef.current = setTimeout(() => {
          setCurrentIndex((p) => {
            if (!isPlaying || p >= cameraWaypoints.length - 1) {
              setIsPlaying(false);
              return p;
            }
            return p + 1;
          });
        }, AUTOPLAY_DELAY * 1000);
      } else {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-gradient-to-b from-zinc-900 to-black touch-none">
      <Canvas
        camera={{ position: [0, 3.2, 12], fov: isMobile ? 75 : 65, far: 600 }}
        gl={{
          antialias: !isMobile,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isMobile ? 1.5 : 1.65,
          powerPreference: isMobile ? 'low-power' : 'high-performance',
          stencil: false,
          depth: true,
        }}
        shadows={!isMobile}
        dpr={[1, isMobile ? 1.5 : 2]}
      >
        {hasEntered && (
          <GalleryScene
            currentIndex={currentIndex}
            isPlaying={isPlaying}
            onAnimComplete={handleAnimComplete}
          />
        )}
        <fog attach="fog" args={['#2a2a2a', 40, 100]} />
      </Canvas>

      <LoadingBar />

      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 50%, rgba(217, 119, 6, 0.12) 0%, transparent 50%)',
            }}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.9 }}
              className="text-center max-w-3xl px-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <h1 className="mb-6 text-5xl sm:text-7xl md:text-9xl font-extralight tracking-[0.3em] text-white drop-shadow-2xl">
                  MUSEUM
                </h1>
              </motion.div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="h-0.5 w-24 sm:w-28 md:w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-8 md:mb-12"
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="mb-6 text-lg sm:text-2xl md:text-3xl text-gray-100 font-extralight tracking-wide"
              >
                Galeri Seni Digital Interaktif
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                className="mb-10 md:mb-14 text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed max-w-xl mx-auto px-4"
              >
                Jelajahi koleksi karya seni kontemporer dalam lingkungan virtual yang dirancang dengan cermat. 
                Setiap karya dipresentasikan dengan pencahayaan profesional dan perspektif kurasi untuk pengalaman visual yang optimal.
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.6 }}
                whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(217, 119, 6, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setHasEntered(true)}
                className="group px-10 sm:px-16 md:px-20 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-600 hover:to-amber-500 text-white font-semibold text-sm sm:text-base md:text-lg rounded-full transition-all shadow-2xl relative overflow-hidden"
              >
                <span className="relative z-10">Masuki Galeri</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-gray-500 px-4"
              >
                {!isMobile ? (
                  <>
                    <div className="flex items-center gap-2">
                      <kbd className="px-2 py-1 bg-white/5 rounded border border-white/10 text-xs">←</kbd>
                      <kbd className="px-2 py-1 bg-white/5 rounded border border-white/10 text-xs">→</kbd>
                      <span>Navigasi</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <kbd className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs">Play</kbd>
                      <span>Mulai lewat tombol</span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <span>Gestur: Geser kiri/kanan untuk navigasi</span>
                    <span>Tap tombol untuk memulai tour</span>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}

        {hasEntered && showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50"
            onClick={() => setShowWelcome(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ duration: 0.4 }}
              className="text-center max-w-2xl px-8"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-extralight text-white mb-6 tracking-widest"
              >
                SELAMAT DATANG
              </motion.h2>
              
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="h-px w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-8"
              />
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-lg md:text-2xl text-gray-300 mb-12 font-light leading-relaxed"
              >
                Nikmati perjalanan visual melalui koleksi karya seni yang dipilih dengan cermat. 
                Setiap karya dipresentasikan dengan pencahayaan museum yang autentik.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="flex items-center gap-3 text-sm text-amber-400">
                  <kbd className="px-4 py-2 bg-white/10 rounded-lg border border-amber-500/30 font-mono">
                    Tekan tombol apa saja atau tap di mana saja
                  </kbd>
                </div>
                
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-4"
                >
                  <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasEntered && (
        <>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-lg md:rounded-xl bg-black/60 backdrop-blur-lg border border-white/10 z-20 shadow-xl"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-lg shadow-amber-500/50" />
              <span className="text-xs sm:text-sm text-gray-300 font-light whitespace-nowrap">
                {isPlaying ? 'Tour Aktif' : 'Mode Manual'}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="absolute bottom-24 sm:bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 w-48 sm:w-64 md:w-72 z-20"
          >
            <div className="h-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-md border border-white/20">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600"
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / cameraWaypoints.length) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
            <div className="mt-2 text-center text-xs sm:text-sm text-gray-400 font-light">
              {currentIndex + 1} / {cameraWaypoints.length}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y:0 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 md:gap-4 z-20"
          >
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
              disabled={currentIndex === 0}
              className="rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed p-2 sm:p-3 md:p-4 text-white transition-all backdrop-blur-lg border border-white/20 shadow-lg"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="rounded-full bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 p-2 sm:p-3 md:p-4 text-white transition-all shadow-xl"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                {isPlaying ? (
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                ) : (
                  <path d="M8 5v14l11-7z" />
                )}
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentIndex((p) => Math.min(cameraWaypoints.length - 1, p + 1))}
              disabled={currentIndex === cameraWaypoints.length - 1}
              className="rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-20 disabled:cursor-not-allowed p-2 sm:p-3 md:p-4 text-white transition-all backdrop-blur-lg border border-white/20 shadow-lg"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        </>
      )}

      {hasEntered && positionedArtworks[currentIndex] && (
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="absolute top-6 sm:top-8 md:top-10 left-4 sm:left-6 md:left-10 max-w-xs sm:max-w-sm md:max-w-lg z-20"
        >
          <div className="rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-br from-black/70 via-black/60 to-black/70 p-4 sm:p-6 md:p-10 backdrop-blur-xl border border-white/10 shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extralight text-white mb-2 md:mb-3 tracking-wide line-clamp-2">
                {positionedArtworks[currentIndex].title}
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-xs sm:text-xs md:text-xs text-gray-400 mb-3 md:mb-5 tracking-wide">
                {positionedArtworks[currentIndex].year}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="h-px bg-gradient-to-r from-amber-400 via-amber-500 to-transparent mb-4 md:mb-6"
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-xs sm:text-sm md:text-sm text-gray-300 leading-relaxed mb-6 md:mb-8 font-light line-clamp-3 md:line-clamp-none">
                {positionedArtworks[currentIndex].description}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-xs sm:text-xs md:text-xs text-gray-500 pt-4 md:pt-6 border-t border-white/10"
            >
              <span className="font-medium">Karya {currentIndex + 1} dari {positionedArtworks.length}</span>
              <span className="text-amber-400 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                Navigasi dengan panah
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}