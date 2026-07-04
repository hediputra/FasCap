import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function Waves3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [volatility, setVolatility] = useState<number>(1.2); // Interactive parameter multiplier

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = 450;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.015);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 12);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    const waveGroup = new THREE.Group();
    scene.add(waveGroup);

    // Generate waving grids/lines representing 3 different crypto assets:
    // 1. BTC (Orange Ribbon)
    // 2. ETH (Cyan Ribbon)
    // 3. SOL (Violet Ribbon)

    const linesCount = 3;
    const pointsPerLine = 80;
    const lineSpacing = 1.5;

    const lineGeometries: THREE.BufferGeometry[] = [];
    const positionsList: Float32Array[] = [];

    // Colors mapping to coins
    const colors = [
      new THREE.Color(0xf7931a), // BTC Orange
      new THREE.Color(0x627eea), // ETH Cyan
      new THREE.Color(0x14f195), // SOL Purple-Green
    ];

    for (let l = 0; l < linesCount; l++) {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(pointsPerLine * 3);
      
      // Initialize points on a row
      for (let p = 0; p < pointsPerLine; p++) {
        const x = (p / pointsPerLine) * 12 - 6; // -6 to 6
        const y = 0;
        const z = (l - 1) * lineSpacing; // Centered rows

        positions[p * 3] = x;
        positions[p * 3 + 1] = y;
        positions[p * 3 + 2] = z;
      }

      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      lineGeometries.push(geo);
      positionsList.push(positions);

      // Create a nice thick glowing Line
      const mat = new THREE.LineBasicMaterial({
        color: colors[l],
        linewidth: 3, // WebGL limits this mostly to 1, but nice fallback
        transparent: true,
        opacity: 0.85,
      });

      const line = new THREE.Line(geo, mat);
      waveGroup.add(line);

      // Create supporting meshes (connecting vertical drop lines for a futuristic technical grid aesthetic)
      const pointsGeo = new THREE.BufferGeometry();
      pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pointsMat = new THREE.PointsMaterial({
        color: colors[l],
        size: 0.1,
        transparent: true,
        opacity: 0.9,
      });
      const points = new THREE.Points(pointsGeo, pointsMat);
      waveGroup.add(points);
    }

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00d4ff, 1.5, 30);
    pointLight.position.set(0, 4, 4);
    scene.add(pointLight);

    // Simple interaction rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotSpeedY = 0.001;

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

      waveGroup.rotation.y += deltaMove.x * 0.005;
      
      const nextX = waveGroup.rotation.x + deltaMove.y * 0.003;
      if (nextX > -0.4 && nextX < 0.4) {
        waveGroup.rotation.x = nextX;
      }

      rotSpeedY = deltaMove.x * 0.001;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Dynamic wave simulation ticker variables
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Slow auto-rotate
      if (!isDragging) {
        waveGroup.rotation.y += rotSpeedY;
        rotSpeedY += (0.0006 - rotSpeedY) * 0.05;
      }

      // Update positions of wave points using a complex multi-octave wave equation
      for (let l = 0; l < linesCount; l++) {
        const positions = positionsList[l];
        const geo = lineGeometries[l];

        for (let p = 0; p < pointsPerLine; p++) {
          const x = positions[p * 3];
          
          // Wave equation: Math.sin(frequency * position + time) * amplitude
          const freq1 = 0.8;
          const amp1 = 0.6 * volatility;
          const wave1 = Math.sin(freq1 * x + elapsedTime * 2.5 + l * 1.5) * amp1;

          const freq2 = 1.8;
          const amp2 = 0.2 * volatility;
          const wave2 = Math.cos(freq2 * x - elapsedTime * 4.0 + l * 0.8) * amp2;

          // Attenuate waves near the left and right margins to keep look sleek and self-contained
          const edgeAttenuation = Math.cos((x / 6.5) * Math.PI / 2);
          
          positions[p * 3 + 1] = (wave1 + wave2) * edgeAttenuation;
        }

        geo.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    animate();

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
      window.removeEventListener("resize", handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [volatility]);

  return (
    <div id="waves-view-container" className="relative glass-card border border-slate-800 rounded-2xl p-6 overflow-hidden shadow-2xl glow-border-cyan animate-fade-in">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 glow-cyan">
            3D Price Volatility Oscilloscope
          </span>
        </h3>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">
          Interactive waveforms representing real-time token movements. Increase the volatility dial to simulate high levered market distribution spikes.
        </p>
      </div>

      <div className="absolute top-6 right-6 z-10 flex items-center gap-3 glass-card px-3 py-1.5 rounded-lg">
        <span className="text-xs font-mono text-slate-400 uppercase">Volatility Shift</span>
        <input
          type="range"
          min="0.3"
          max="3.0"
          step="0.1"
          value={volatility}
          onChange={(e) => setVolatility(parseFloat(e.target.value))}
          className="w-24 accent-emerald-500 cursor-pointer"
        />
        <span className="text-xs font-mono font-bold text-emerald-400 w-8">{volatility.toFixed(1)}x</span>
      </div>

      {/* 3D Canvas */}
      <div ref={containerRef} className="w-full h-[450px] cursor-grab active:cursor-grabbing flex justify-center items-center" />

      {/* Volatility Details Grid */}
      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-4 glass-card p-3.5 rounded-xl max-w-lg shadow-xl">
        <div className="flex flex-col gap-0.5 border-r border-slate-800">
          <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">BTC Wave Frequency</span>
          <span className="text-sm font-bold text-amber-500 font-mono">2.85 GHz</span>
        </div>
        <div className="flex flex-col gap-0.5 border-r border-slate-800 pl-2">
          <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">ETH Pulse Offset</span>
          <span className="text-sm font-bold text-indigo-400 font-mono">+1.50 RAD</span>
        </div>
        <div className="flex flex-col gap-0.5 pl-2">
          <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">SOL Sine Amplitude</span>
          <span className="text-sm font-bold text-emerald-400 font-mono">{(volatility * 0.8).toFixed(2)}m</span>
        </div>
      </div>
    </div>
  );
}
