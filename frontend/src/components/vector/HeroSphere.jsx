import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function fibonacciSphere(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let index = 0; index < count; index += 1) {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index;
    points.push(new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius));
  }
  return points;
}

export default function HeroSphere({ posters = [] }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    let renderer;
    let frame = 0;
    let resizeObserver;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
    camera.position.z = 5.25;
    const root = new THREE.Group();
    scene.add(root);

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(1.34, 30, 24),
      new THREE.MeshBasicMaterial({ color: 0x8a55ff, wireframe: true, transparent: true, opacity: .13 }),
    );
    root.add(shell);

    const points = fibonacciSphere(172).map((point) => point.multiplyScalar(1.32));
    const positionArray = new Float32Array(points.length * 3);
    points.forEach((point, index) => point.toArray(positionArray, index * 3));
    const dotGeometry = new THREE.BufferGeometry();
    dotGeometry.setAttribute('position', new THREE.BufferAttribute(positionArray, 3));
    const dots = new THREE.Points(dotGeometry, new THREE.PointsMaterial({ color: 0x7de7ff, size: .027, transparent: true, opacity: .92, sizeAttenuation: true }));
    root.add(dots);

    const linePositions = [];
    points.forEach((point, i) => {
      for (let j = i + 1; j < points.length; j += 1) {
        if (point.distanceToSquared(points[j]) < .105) linePositions.push(...point.toArray(), ...points[j].toArray());
      }
    });
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const net = new THREE.LineSegments(lineGeometry, new THREE.LineBasicMaterial({ color: 0x965bff, transparent: true, opacity: .24 }));
    root.add(net);

    const rings = [
      { radius: 1.6, color: 0xb159ff, rotation: [1.1, .2, -.28] },
      { radius: 1.78, color: 0x45dcff, rotation: [.35, .8, .42] },
    ].map(({ radius, color, rotation }) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, .008, 8, 160), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .78 }));
      ring.rotation.set(...rotation);
      root.add(ring);
      return ring;
    });
    const ambient = new THREE.PointLight(0x995dff, 2.5);
    ambient.position.set(1.6, .8, 2.3);
    scene.add(ambient);

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      if (!prefersReduced) {
        root.rotation.y += .0018;
        root.rotation.x = Math.sin(performance.now() * .00022) * .045;
        rings[0].rotation.z += .0008;
        rings[1].rotation.y -= .0006;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      root.traverse((child) => {
        child.geometry?.dispose();
        if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
        else child.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hero-sphere-stage">
    <div className="hero-sphere-canvas" ref={hostRef} aria-hidden="true" />
    <div className="hero-sphere-halo" />
    <div className="hero-sphere-core">
      <div className="hero-core-icon"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M24 9 34 15v12l-10 6-10-6V15z"/><path d="M24 9v12m10-6-10 6m-10-6 10 6m0 0v12m0-12 10 6m-10-6-10 6"/><circle cx="24" cy="9" r="2"/><circle cx="34" cy="15" r="2"/><circle cx="34" cy="27" r="2"/><circle cx="24" cy="33" r="2"/><circle cx="14" cy="27" r="2"/><circle cx="14" cy="15" r="2"/><circle cx="24" cy="21" r="2.5"/></g></svg></div>
      <strong>Semantic Search</strong><span>Find movies by meaning,<br />not just words.</span>
    </div>
    <div className="hero-poster-orbit hero-poster-orbit--one" />
    <div className="hero-poster-orbit hero-poster-orbit--two" />
    {posters.filter((movie) => movie.poster || movie.imageUrl).slice(0, 7).map((movie, index) => <div className={`hero-orbit-poster hero-orbit-poster--${index + 1}`} key={movie.id} style={{ backgroundImage: `url(${movie.poster || movie.imageUrl})` }} title={movie.title} />)}
    <div className="hero-space-dot hero-space-dot--a" /><div className="hero-space-dot hero-space-dot--b" /><div className="hero-space-dot hero-space-dot--c" />
  </div>;
}
