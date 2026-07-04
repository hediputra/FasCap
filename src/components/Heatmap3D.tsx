import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Coin } from "../types.js";

interface Heatmap3DProps {
  coins: Coin[];
}

export default function Heatmap3D({ coins }: Heatmap3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);

  // Take the top 15 highest volume coins to render a beautifully sparse and legible 3D landscape
  const heatmapCoins = [...coins]
    .sort((a, b) => b.volume24h - a.volume24h)
    .slice(0, 15);

  useEffect(() => {
    if (!containerRef.current || heatmapCoins.length === 0) return;

    const width = containerRef.current.clientWidth;
    const height = 450;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.012);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 10, 18);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Group to hold the bars
    const landscapeGroup = new THREE.Group();
    landscapeGroup.position.set(0, -2, 0); // Position slightly lower
    scene.add(landscapeGroup);

    // Draw floor grid with glowing line material
    const gridHelper = new THREE.GridHelper(20, 20, 0x00d4ff, 0x1e293b);
    gridHelper.position.y = -0.01;
    landscapeGroup.add(gridHelper);

    // Map volumes to heights organically
    const maxVol = Math.max(...heatmapCoins.map(c => c.volume24h));
    const barWidth = 0.8;
    const spacing = 1.6;

    const barMeshes: { mesh: THREE.Mesh; coin: Coin }[] = [];

    // Calculate row/column coordinates for a 3x5 layout
    heatmapCoins.forEach((coin, idx) => {
      const row = Math.floor(idx / 5) - 1; // -1 to 1 range
      const col = (idx % 5) - 2; // -2 to 2 range

      const relativeVol = coin.volume24h / maxVol;
      const heightVal = Math.max(1, relativeVol * 6); // Heights between 1 and 6

      const barGeo = new THREE.BoxGeometry(barWidth, heightVal, barWidth);

      // Determine color based on 24h change (green for buy, red for sell)
      const colorVal = coin.change24h >= 0 ? 0x10b981 : 0xef4444; // Tailwind Emerald-500 or Red-500
      
      const barMat = new THREE.MeshPhongMaterial({
        color: colorVal,
        emissive: colorVal,
        emissiveIntensity: 0.15,
        shininess: 80,
        specular: 0xffffff,
        transparent: true,
        opacity: 0.85,
      });

      const barMesh = new THREE.Mesh(barGeo, barMat);
      
      // Position base on grid, offset y so the bottom is on the ground
      barMesh.position.set(col * spacing, heightVal / 2, row * spacing);
      landscapeGroup.add(barMesh);

      // Save for animations / selections
      barMeshes.push({ mesh: barMesh, coin });

      // Add small glowing beacon light on top of the bars
      const lightCapGeo = new THREE.SphereGeometry(0.1, 8, 8);
      const lightCapMat = new THREE.MeshBasicMaterial({
        color: coin.change24h >= 0 ? 0x00ffcc : 0xff3366,
      });
      const lightCap = new THREE.Mesh(lightCapGeo, lightCapMat);
      lightCap.position.set(col * spacing, heightVal + 0.1, row * spacing);
      landscapeGroup.add(lightCap);
    });

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00d4ff, 1.2);
    dirLight1.position.set(5, 15, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x6c3ce1, 0.8);
    dirLight2.position.set(-5, 10, -5);
    scene.add(dirLight2);

    // Set default selection
    setSelectedCoin(heatmapCoins[0]);

    // Simple interaction state
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotSpeedY = 0.0015;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y,
      };

      landscapeGroup.rotation.y += deltaMove.x * 0.005;
      
      // Limit pitch/tilt
      const nextRotX = landscapeGroup.rotation.x + deltaMove.y * 0.003;
      if (nextRotX > -0.5 && nextRotX < 0.5) {
        landscapeGroup.rotation.x = nextRotX;
      }

      rotSpeedY = deltaMove.x * 0.001;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Mobile touch controls
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaMove = {
        x: e.touches[0].clientX - previousMousePosition.x,
        y: e.touches[0].clientY - previousMousePosition.y,
      };

      landscapeGroup.rotation.y += deltaMove.x * 0.005;
      const nextRotX = landscapeGroup.rotation.x + deltaMove.y * 0.003;
      if (nextRotX > -0.5 && nextRotX < 0.5) {
        landscapeGroup.rotation.x = nextRotX;
      }

      rotSpeedY = deltaMove.x * 0.001;
      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    dom.addEventListener("touchstart", handleTouchStart);
    dom.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleMouseUp);

    // Raycasting for clicking columns
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = dom.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(landscapeGroup.children, true);

      if (intersects.length > 0) {
        // Find if intersected object is one of our bars
        const clickedMesh = intersects[0].object;
        const found = barMeshes.find(b => b.mesh === clickedMesh);
        if (found) {
          setSelectedCoin(found.coin);
          
          // Temporary punch animation
          found.mesh.scale.set(1.2, 1.0, 1.2);
          setTimeout(() => {
            if (found.mesh) found.mesh.scale.set(1, 1, 1);
          }, 150);
        }
      }
    };
    dom.addEventListener("click", handleCanvasClick);

    // Animation loop
    let animationId: number;
    let time = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Auto-spin slightly when idle
      if (!isDragging) {
        landscapeGroup.rotation.y += rotSpeedY;
        rotSpeedY += (0.001 - rotSpeedY) * 0.03;
      }

      // Dynamic floating animation for bars height fluctuation (small aesthetic effect)
      time += 0.01;
      barMeshes.forEach((item, index) => {
        const offset = index * 0.3;
        const scaleY = 1 + Math.sin(time * 2 + offset) * 0.03;
        item.mesh.scale.y = scaleY;
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      dom.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      dom.removeEventListener("touchstart", handleTouchStart);
      dom.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
      dom.removeEventListener("click", handleCanvasClick);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [coins]);

  return (
    <div id="heatmap-view-container" className="relative glass-card border border-slate-800 rounded-2xl p-6 overflow-hidden shadow-2xl glow-border-purple animate-fade-in">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
          </span>
          <span className="font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 glow-purple">
            3D Volume Landscape Heatmap
          </span>
        </h3>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">
          A high-performance bar layout comparing the top coins by 24h trading volume. Click any 3D column to view active metrics.
        </p>
      </div>

      <div className="absolute top-6 right-6 z-10 flex flex-col gap-1 max-w-xs text-right hidden md:flex">
        <span className="text-[10px] font-mono tracking-widest text-purple-400 font-bold glow-purple">ACCELERATED LANDSCAPE</span>
        <span className="text-xs font-mono text-slate-500">Scale: log_10(Vol)</span>
      </div>

      {/* 3D Canvas */}
      <div ref={containerRef} className="w-full h-[450px] cursor-grab active:cursor-grabbing flex justify-center items-center" />

      {/* Active Selection Panel */}
      {selectedCoin && (
        <div className="absolute bottom-6 left-6 right-6 md:right-auto z-10 glass-card rounded-xl p-4 max-w-md shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-2.5 mb-2.5">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-slate-100">{selectedCoin.name}</span>
              <span className="font-mono text-xs bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                {selectedCoin.symbol}
              </span>
            </div>
            <span className={`text-xs font-mono font-bold ${selectedCoin.change24h >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
              {selectedCoin.change24h >= 0 ? "▲" : "▼"} {Math.abs(selectedCoin.change24h)}%
            </span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-mono">
            <div>
              <div className="text-slate-500 text-[10px] uppercase">Spot Price</div>
              <div className="text-slate-100 font-bold mt-0.5">${selectedCoin.price.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[10px] uppercase">24h Trading Vol</div>
              <div className="text-slate-100 font-bold mt-0.5">${selectedCoin.volume24h.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[10px] uppercase">Market Cap</div>
              <div className="text-slate-100 font-bold mt-0.5">${selectedCoin.marketCap.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[10px] uppercase">Active Addresses</div>
              <div className="text-slate-100 font-bold mt-0.5">{selectedCoin.onChainData.activeAddresses.toLocaleString()}</div>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-1 text-[10px] font-mono bg-slate-900/80 border border-slate-800/80 px-3.5 py-2.5 rounded-lg hidden sm:flex">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span>
          <span className="text-slate-300">Price Gainers (24h)</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block"></span>
          <span className="text-slate-300">Price Losers (24h)</span>
        </div>
      </div>
    </div>
  );
}
