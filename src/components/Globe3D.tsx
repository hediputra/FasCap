import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface TransactionBeacon {
  id: string;
  coin: string;
  amount: string;
  location: string;
  lat: number;
  lng: number;
  color: string;
}

export default function Globe3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeBeacon, setActiveBeacon] = useState<TransactionBeacon | null>(null);

  // Simulated live transactions with lat/lng
  const [beacons, setBeacons] = useState<TransactionBeacon[]>([
    { id: "1", coin: "BTC", amount: "2.45 BTC", location: "New York, USA", lat: 40.7128, lng: -74.0060, color: "#F7931A" },
    { id: "2", coin: "ETH", amount: "18.5 ETH", location: "London, UK", lat: 51.5074, lng: -0.1278, color: "#627EEA" },
    { id: "3", coin: "SOL", amount: "320 SOL", location: "Tokyo, Japan", lat: 35.6762, lng: 139.6503, color: "#14F195" },
    { id: "4", coin: "AVAX", amount: "540 AVAX", location: "Singapore", lat: 1.3521, lng: 103.8198, color: "#E84142" },
    { id: "5", coin: "NEAR", amount: "12,500 NEAR", location: "Paris, France", lat: 48.8566, lng: 2.3522, color: "#00C1DE" },
  ]);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = 450;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.015);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 15;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Group to hold the globe elements
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Procedural glowing globe grid
    const globeRadius = 5;
    const segments = 48;
    const globeGeo = new THREE.SphereGeometry(globeRadius, segments, segments);

    // Generate a beautiful wireframe mesh with radial light properties
    const globeMat = new THREE.MeshBasicMaterial({
      color: 0x6c3ce1,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // Add solid core with dark reflective material
    const coreGeo = new THREE.SphereGeometry(globeRadius * 0.98, segments, segments);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x050515,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // Glowing equator and longitude rings
    const ringMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.5,
    });

    const equatorGeo = new THREE.BufferGeometry().setFromPoints(
      new THREE.Path().absarc(0, 0, globeRadius + 0.05, 0, Math.PI * 2, true).getPoints(64)
    );
    const equator = new THREE.Line(equatorGeo, ringMat);
    equator.rotation.x = Math.PI / 2;
    globeGroup.add(equator);

    const primeMeridian = new THREE.Line(equatorGeo, ringMat);
    primeMeridian.rotation.y = Math.PI / 2;
    globeGroup.add(primeMeridian);

    // Dynamic floating cosmic particles around the globe
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Create a shell of particles floating at distance 6-8 from core
      const distance = 6 + Math.random() * 3;
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);

      positions[i * 3] = distance * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = distance * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = distance * Math.cos(phi);

      // Random purple/cyan glow colors
      const r = Math.random();
      colors[i * 3] = r * 0.4 + 0.4; // red
      colors[i * 3 + 1] = r * 0.3 + 0.6; // green
      colors[i * 3 + 2] = 1.0; // blue
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Custom glowing point canvas helper
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d");
    if (pCtx) {
      const gradient = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.3, "rgba(0,212,255,0.8)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      pCtx.fillStyle = gradient;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(pCanvas);

    const particleMat = new THREE.PointsMaterial({
      size: 0.15,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(particleGeo, particleMat);
    scene.add(points);

    // Beacons mapping from Lat/Lng coordinates to 3D Sphere points
    const beaconMeshes: THREE.Mesh[] = [];
    const get3DCoords = (lat: number, lng: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.sin(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      );
    };

    // Draw beacons on the globe
    beacons.forEach((b) => {
      const pos = get3DCoords(b.lat, b.lng, globeRadius);
      const beaconGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(b.color),
        transparent: true,
        opacity: 0.9,
      });
      const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
      beaconMesh.position.copy(pos);
      globeGroup.add(beaconMesh);
      beaconMeshes.push(beaconMesh);

      // Add light glow spike
      const spikeGeo = new THREE.CylinderGeometry(0.01, 0.05, 1, 8);
      spikeGeo.translate(0, 0.5, 0);
      const spikeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(b.color),
        transparent: true,
        opacity: 0.4,
      });
      const spike = new THREE.Mesh(spikeGeo, spikeMat);
      // Orient spike outwards
      spike.position.copy(pos);
      spike.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pos.clone().normalize());
      globeGroup.add(spike);
    });

    // Ambient Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00d4ff, 1.5, 50);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Interaction State
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotationSpeedX = 0.002;
    let rotationSpeedY = 0;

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

      globeGroup.rotation.y += deltaMove.x * 0.005;
      globeGroup.rotation.x += deltaMove.y * 0.005;

      rotationSpeedX = deltaMove.x * 0.001;
      rotationSpeedY = deltaMove.y * 0.001;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Touch Support for Mobile / Tablet responsive view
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

      globeGroup.rotation.y += deltaMove.x * 0.005;
      globeGroup.rotation.x += deltaMove.y * 0.005;

      rotationSpeedX = deltaMove.x * 0.001;
      rotationSpeedY = deltaMove.y * 0.001;

      previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    dom.addEventListener("touchstart", handleTouchStart);
    dom.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleMouseUp);

    // Animation Loop
    let animationId: number;
    let pulseTime = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Auto-rotate when not dragging
      if (!isDragging) {
        globeGroup.rotation.y += rotationSpeedX;
        globeGroup.rotation.x += rotationSpeedY;

        // Decelerate drag force back to slow auto-spin
        rotationSpeedX += (0.001 - rotationSpeedX) * 0.05;
        rotationSpeedY += (0.0 - rotationSpeedY) * 0.05;
      }

      // Rotate background particles slowly
      points.rotation.y += 0.0003;
      points.rotation.z += 0.0001;

      // Pulse Beacons size
      pulseTime += 0.08;
      const scaleVal = 1 + Math.sin(pulseTime) * 0.25;
      beaconMeshes.forEach((mesh) => {
        mesh.scale.set(scaleVal, scaleVal, scaleVal);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      dom.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      dom.removeEventListener("touchstart", handleTouchStart);
      dom.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [beacons]);

  // Handle transaction feed ticker interval
  useEffect(() => {
    const locations = ["Berlin, Germany", "Sydney, Australia", "Miami, USA", "Seoul, Korea", "Dubai, UAE", "Toronto, Canada", "Jakarta, ID"];
    const coins = ["BTC", "ETH", "SOL", "BNB", "AVAX", "OP", "ARB"];
    const colors = ["#F7931A", "#627EEA", "#14F195", "#F3BA2F", "#E84142", "#FF0420", "#96BED9"];

    const interval = setInterval(() => {
      const coin = coins[Math.floor(Math.random() * coins.length)];
      const amt = (Math.random() * 5 + 0.1).toFixed(2);
      const loc = locations[Math.floor(Math.random() * locations.length)];
      const color = colors[coins.indexOf(coin)];

      const newBeacon: TransactionBeacon = {
        id: Math.random().toString(),
        coin,
        amount: `${amt} ${coin}`,
        location: loc,
        lat: (Math.random() * 140 - 70), // Random latitude
        lng: (Math.random() * 280 - 140), // Random longitude
        color,
      };

      setBeacons((prev) => {
        const next = [...prev];
        next.shift(); // Remove oldest
        next.push(newBeacon); // Add newest
        return next;
      });

      setActiveBeacon(newBeacon);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="globe-view-container" className="relative glass-card border border-slate-800 rounded-2xl p-6 overflow-hidden shadow-2xl glow-border-purple animate-fade-in">
      <div className="absolute top-6 left-6 z-10">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
          </span>
          <span className="font-display tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 glow-purple">
            Live Global Market Cap Globe
          </span>
        </h3>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">
          Procedural 3D interactive layout plotting live transactions, wallet flows, and transaction nodes geographically.
        </p>
      </div>

      <div className="absolute top-6 right-6 z-10 flex flex-col gap-2 max-w-xs text-right hidden md:flex">
        <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold glow-cyan">GRID MULTI-CHAIN HUB</span>
        <span className="text-xs font-mono text-slate-500">FPS: 60 | OpenGL Hardware Accel</span>
      </div>

      {/* 3D Canvas Container */}
      <div ref={containerRef} className="w-full h-[450px] cursor-grab active:cursor-grabbing flex justify-center items-center" />

      {/* Dynamic Overlay of current transaction beacon */}
      <div className="absolute bottom-6 left-6 right-6 md:right-auto z-10 glass-card rounded-xl p-4 max-w-md shadow-lg transition-all duration-500 animate-fade-in">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-sm text-white"
            style={{ backgroundColor: `${activeBeacon?.color || "#6c3ce1"}33`, border: `1.5px solid ${activeBeacon?.color || "#6c3ce1"}` }}
          >
            {activeBeacon?.coin || "FAS"}
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">LATEST VERIFIED EX-CHAIN INFLOW</div>
            <div className="text-sm font-bold text-slate-100 mt-0.5">
              {activeBeacon?.amount || "Searching the mempools..."}
            </div>
            <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
              <span>📍 {activeBeacon?.location || "Global Nodes"}</span>
              <span className="text-slate-600">|</span>
              <span className="font-mono text-[10px]">Lat: {activeBeacon?.lat.toFixed(2) || "0"}, Lng: {activeBeacon?.lng.toFixed(2) || "0"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 z-10 flex gap-4 text-xs font-mono bg-slate-900/80 border border-slate-800/80 px-4 py-2 rounded-lg hidden sm:flex">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F7931A]"></span>
          <span className="text-slate-300">BTC</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#627EEA]"></span>
          <span className="text-slate-300">ETH</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#14F195]"></span>
          <span className="text-slate-300">SOL</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00C1DE]"></span>
          <span className="text-slate-300">NEAR</span>
        </div>
      </div>
    </div>
  );
}
