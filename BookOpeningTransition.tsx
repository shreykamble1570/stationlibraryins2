
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface BookOpeningTransitionProps {
  onAnimationComplete: () => void;
  title: string;
  mode?: 'open' | 'close';
}

const BookOpeningTransition: React.FC<BookOpeningTransitionProps> = ({ onAnimationComplete, title, mode = 'open' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 8, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const spotLight = new THREE.SpotLight(0xffd700, 1000);
    spotLight.position.set(5, 15, 10);
    spotLight.castShadow = true;
    scene.add(spotLight);

    // Explicitly using the requested INS SHIVAJI LOGO
    const LOGO_URL = "https://bandishstudios.com/wp-content/uploads/2026/01/SHIVAJI-LOGO.webp";

    // Front Cover Exterior Texture
    const createCoverTexture = (isInterior = false) => {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1448;
        const ctx = canvas.getContext('2d');
        if (!ctx) return new THREE.CanvasTexture(canvas);

        if (isInterior) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, 1024, 1448);
        } else {
            // Background Burgundy
            ctx.fillStyle = '#5D0016';
            ctx.fillRect(0, 0, 1024, 1448);

            // Gold border filigree
            ctx.strokeStyle = '#DAA520';
            ctx.lineWidth = 20;
            ctx.strokeRect(40, 40, 944, 1368);
            ctx.lineWidth = 5;
            ctx.strokeRect(65, 65, 894, 1318);

            // Text Branding
            ctx.textAlign = 'center';
            ctx.fillStyle = '#DAA520';
            
            // H1
            ctx.font = 'bold 85px "Cinzel", serif';
            ctx.fillText("INS SHIVAJI", 512, 240);

            // H2
            ctx.font = 'bold 55px "Cinzel", serif';
            ctx.fillText("STATION LIBRARY", 512, 330);

            // Draw Logo image at the dead center
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.src = LOGO_URL;
            img.onload = () => {
                const centerX = 512;
                const centerY = 780; // Optical center
                const radius = 220;

                ctx.save();
                
                // Draw Gold Outer Rim
                ctx.beginPath();
                ctx.arc(centerX, centerY, radius + 12, 0, Math.PI * 2);
                ctx.fillStyle = '#DAA520';
                ctx.fill();
                
                // Draw White Circle Background
                ctx.beginPath();
                ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
                ctx.fillStyle = '#FFFFFF';
                ctx.fill();
                
                // Clipping mask for image
                ctx.clip();

                // Draw the logo image
                const aspect = img.width / img.height;
                const drawWidth = radius * 1.7;
                const drawHeight = drawWidth / aspect;
                ctx.drawImage(img, centerX - drawWidth / 2, centerY - drawHeight / 2, drawWidth, drawHeight);
                
                ctx.restore();
                
                // Established at the bottom
                ctx.fillStyle = '#DAA520';
                ctx.font = 'italic 35px "Cinzel", serif';
                ctx.fillText("ESTABLISHED 1945", 512, 1340);
                
                tex.needsUpdate = true;
            };
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        return tex;
    };

    // Right Page Texture
    const createRightPageTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1448;
        const ctx = canvas.getContext('2d');
        if (!ctx) return new THREE.CanvasTexture(canvas);

        ctx.fillStyle = '#fdfbf7';
        ctx.fillRect(0, 0, 1024, 1448);
        ctx.strokeStyle = '#DAA520';
        ctx.lineWidth = 15;
        ctx.strokeRect(40, 40, 944, 1368);

        ctx.fillStyle = '#000046';
        ctx.textAlign = 'center';
        ctx.font = 'bold 70px "Cinzel", serif';
        ctx.fillText("INS SHIVAJI", 512, 400);
        ctx.font = 'bold 50px "Cinzel", serif';
        ctx.fillText("STATION LIBRARY", 512, 500);
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 40px serif';
        ctx.fillText(title.toUpperCase(), 512, 1150);

        const tex = new THREE.CanvasTexture(canvas);
        return tex;
    };

    const coverTex = createCoverTexture(false);
    const plainWhiteTex = createCoverTexture(true);
    const rightPageTex = createRightPageTexture();

    const coverMaterial = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.6, metalness: 0.3 });
    const interiorMaterial = new THREE.MeshStandardMaterial({ map: plainWhiteTex });
    const brandedPaperMaterial = new THREE.MeshStandardMaterial({ map: rightPageTex });
    const spineMaterial = new THREE.MeshStandardMaterial({ color: 0x2E000B });

    const bookGroup = new THREE.Group();
    scene.add(bookGroup);

    const bookW = 3.2, bookH = 4.4, bookD = 0.25;
    const centeredAnchor = new THREE.Group();
    centeredAnchor.position.x = -bookW / 2;
    bookGroup.add(centeredAnchor);

    const backGroup = new THREE.Group();
    backGroup.position.y = -0.1;
    centeredAnchor.add(backGroup);

    const pagesGeo = new THREE.BoxGeometry(bookW - 0.1, bookD * 4, bookH - 0.2);
    const pagesMesh = new THREE.Mesh(pagesGeo, [spineMaterial, spineMaterial, brandedPaperMaterial, spineMaterial, spineMaterial, spineMaterial]);
    pagesMesh.position.set(bookW/2, bookD*2, 0);
    backGroup.add(pagesMesh);

    const frontGroup = new THREE.Group();
    frontGroup.position.set(0, bookD * 4, 0);
    centeredAnchor.add(frontGroup);

    const frontCoverGeo = new THREE.BoxGeometry(bookW, bookD, bookH);
    const frontCover = new THREE.Mesh(
        frontCoverGeo, 
        [spineMaterial, spineMaterial, coverMaterial, interiorMaterial, spineMaterial, spineMaterial]
    );
    frontCover.position.set(bookW / 2, 0, 0);
    frontGroup.add(frontCover);

    const startTime = Date.now();
    const duration = 4500; 
    let frameId: number;

    const animate = () => {
        const now = Date.now();
        let progress = Math.min((now - startTime) / duration, 1);
        if (mode === 'close') progress = 1 - progress;

        const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        const angle = ease * (Math.PI - 0.2);
        frontGroup.rotation.z = angle;

        camera.position.z = 10 - (ease * 3);
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);

        if ((mode === 'open' && progress < 1) || (mode === 'close' && progress > 0)) {
            frameId = requestAnimationFrame(animate);
        } else {
            setTimeout(onAnimationComplete, 500);
        }
    };

    animate();
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(frameId);
        renderer.dispose();
    };
  }, [onAnimationComplete, title, mode]);

  return <div ref={containerRef} className="fixed inset-0 z-[100] bg-black" />;
};

export default BookOpeningTransition;
