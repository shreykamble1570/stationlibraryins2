
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AudioBookTransitionProps {
  onAnimationComplete: () => void;
}

const AudioBookTransition: React.FC<AudioBookTransitionProps> = ({ onAnimationComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a1a);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 5, 12);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Lights
    const light1 = new THREE.PointLight(0xdaa520, 500);
    light1.position.set(5, 5, 5);
    scene.add(light1);
    scene.add(new THREE.AmbientLight(0x404040, 2));

    // Book
    const bookGeo = new THREE.BoxGeometry(3, 4, 0.5);
    const bookMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a });
    const book = new THREE.Mesh(bookGeo, bookMat);
    scene.add(book);

    // Headset group
    const headset = new THREE.Group();
    const earPadGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.4, 32);
    const earPadMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
    
    const leftPad = new THREE.Mesh(earPadGeo, earPadMat);
    leftPad.rotation.z = Math.PI / 2;
    leftPad.position.x = -2;
    
    const rightPad = new THREE.Mesh(earPadGeo, earPadMat);
    rightPad.rotation.z = Math.PI / 2;
    rightPad.position.x = 2;
    
    headset.add(leftPad, rightPad);
    headset.position.y = 5;
    scene.add(headset);

    // Aux Cable
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2, 4.8, 0),
      new THREE.Vector3(-1, 2, 1),
      new THREE.Vector3(0, 0.5, 0.5)
    ]);
    const cableGeo = new THREE.TubeGeometry(curve, 20, 0.05, 8, false);
    const cableMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    scene.add(cable);

    const startTime = Date.now();
    const duration = 2000;

    const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        headset.position.y = 5 - (ease * 4.5);
        headset.rotation.y = ease * 0.5;
        
        // Cable "Plugging" effect
        cable.scale.set(1, ease, 1);

        renderer.render(scene, camera);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            setTimeout(onAnimationComplete, 300);
        }
    };

    animate();
    return () => { renderer.dispose(); };
  }, [onAnimationComplete]);

  return <div ref={containerRef} className="fixed inset-0 z-[100]" />;
};

export default AudioBookTransition;
