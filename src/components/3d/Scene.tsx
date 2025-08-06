
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { SSAOPass } from 'three/examples/jsm/postprocessing/SSAOPass.js';


type GeometryType = 'icosahedron' | 'torus' | 'cone' | 'sphere' | 'cube';

interface SceneProps {
  geometryType: GeometryType;
}

const Scene = ({ geometryType }: SceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xecf0f1);


    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 1.5, 4);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    currentMount.appendChild(renderer.domElement);
    
    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 2;
    controls.maxDistance = 15;
    controls.target.set(0, 0.8, 0);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const roughnessMap = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/hardwood2_roughness.jpg');
    const metalnessMap = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/hardwood2_diffuse.jpg');
    const normalMap = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/hardwood2_bump.jpg');
    
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    metalnessMap.wrapS = metalnessMap.wrapT = THREE.RepeatWrapping;
    normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;

    // Geometry
    let geometry: THREE.BufferGeometry;
    switch (geometryType) {
      case 'icosahedron':
        geometry = new THREE.IcosahedronGeometry(0.8, 5);
        break;
      case 'torus':
        geometry = new THREE.TorusGeometry(0.6, 0.25, 64, 200);
        break;
      case 'cone':
        geometry = new THREE.ConeGeometry(0.7, 1.2, 128);
        break;
      case 'sphere':
        geometry = new THREE.SphereGeometry(0.8, 128, 128);
        break;
      case 'cube':
        geometry = new THREE.BoxGeometry(1, 1, 1);
        break;
      default:
        geometry = new THREE.IcosahedronGeometry(0.8, 5);
    }
    
    // Material
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x8e44ad, // vibrant purple
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      transmission: 0.0,
      ior: 2.33,
      envMapIntensity: 1.0,
      normalMap: normalMap,
      normalScale: new THREE.Vector2(0.3, 0.3),
      roughnessMap: roughnessMap,
      metalnessMap: metalnessMap,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.position.y = 0.8;
    scene.add(mesh);
    
    // Ground plane
    const planeGeometry = new THREE.PlaneGeometry(20, 20);
    const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xecf0f1, roughness: 0.8, metalness: 0.2 });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.receiveShadow = true;
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0;
    scene.add(plane);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.0);
    directionalLight.position.set(8, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 30;
    directionalLight.shadow.bias = -0.0001;
    scene.add(directionalLight);

    const spotLight = new THREE.SpotLight(0xf1c40f, 5, 30, Math.PI * 0.1, 0.5, 1.5);
    spotLight.position.set(-8, 12, 6);
    spotLight.castShadow = true;
    scene.add(spotLight);
    
    const fillLight = new THREE.PointLight(0x3498db, 1, 20, 2);
    fillLight.position.set(5, 5, -10);
    scene.add(fillLight);

    // Post-processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.6, 0.4, 0.3);
    composer.addPass(bloomPass);
    
    const ssaoPass = new SSAOPass(scene, camera, width, height);
    ssaoPass.kernelRadius = 16;
    ssaoPass.minDistance = 0.005;
    ssaoPass.maxDistance = 0.1;
    composer.addPass(ssaoPass);

    // Animation loop
    let animationFrameId: number;
    const clock = new THREE.Clock();
    const animate = () => {
      const delta = clock.getDelta();
      controls.update();
      mesh.rotation.y += delta * 0.1;
      composer.render();
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (currentMount) {
        const newWidth = currentMount.clientWidth;
        const newHeight = currentMount.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
        composer.setSize(newWidth, newHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      geometry.dispose();
      material.dispose();
      planeGeometry.dispose();
      planeMaterial.dispose();
    };
  }, [geometryType]);

  return <div ref={mountRef} className="w-full h-full min-h-[300px]" />;
};

export default Scene;
