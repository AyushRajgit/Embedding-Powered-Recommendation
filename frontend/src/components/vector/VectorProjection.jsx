import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const clusterColors = [0x9e6cff, 0x42cbea, 0xe87cff, 0xf2a85e, 0x6fe3bf];
const colorForCluster = (cluster) => clusterColors[[...String(cluster || '')].reduce((hash, char) => hash + char.charCodeAt(0), 0) % clusterColors.length];

export default function VectorProjection({ points, highlightedIds = [], onSelect }) {
  const hostRef = useRef(null);
  const callbackRef = useRef(onSelect);
  const [hovered, setHovered] = useState(null);
  const [webglAvailable, setWebglAvailable] = useState(true);
  callbackRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060812);
    const camera = new THREE.PerspectiveCamera(46, 1, .1, 100);
    camera.position.set(0, .45, 4.1);
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
    } catch {
      setWebglAvailable(false);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setClearColor(0x060812, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0x9ab0ff, 1.2);
    scene.add(ambient);
    const key = new THREE.PointLight(0x9265ff, 10);
    key.position.set(1.2, 2.2, 2.5);
    scene.add(key);

    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.38, 24, 20), new THREE.MeshBasicMaterial({ color: 0x8a6bd4, wireframe: true, transparent: true, opacity: .075 }));
    scene.add(sphere);
    const axes = new THREE.AxesHelper(1.7);
    axes.material.transparent = true;
    axes.material.opacity = .22;
    scene.add(axes);

    const meshes = [];
    points.forEach((point, index) => {
      const highlighted = highlightedIds.some((id) => String(id) === String(point.id));
      const color = colorForCluster(point.cluster);
      const geometry = new THREE.SphereGeometry(highlighted ? .075 : .052, 14, 12);
      const material = new THREE.MeshStandardMaterial({ color, emissive: highlighted ? color : 0x100c1e, emissiveIntensity: highlighted ? .8 : .28, roughness: .28, metalness: .22 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...point.projection);
      mesh.userData.movie = point;
      mesh.userData.baseEmissive = material.emissiveIntensity;
      scene.add(mesh);
      meshes.push(mesh);
    });

    // Demo cluster links are only visual scaffolding for the illustrative projection.
    const clusterGroups = new Map();
    points.forEach((point) => {
      const items = clusterGroups.get(point.cluster) || [];
      items.push(point);
      clusterGroups.set(point.cluster, items);
    });
    for (const group of clusterGroups.values()) {
      for (let index = 0; index < group.length - 1; index += 1) {
        const geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(...group[index].projection),
          new THREE.Vector3(...group[index + 1].projection),
        ]);
        const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x785ba6, transparent: true, opacity: .2 }));
        scene.add(line);
      }
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = .055;
    controls.minDistance = 2.45;
    controls.maxDistance = 7;
    controls.rotateSpeed = .7;
    controls.enablePan = false;

    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = .1;
    const pointer = new THREE.Vector2();
    let lastPointer = null;
    const onPointerMove = (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      lastPointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(meshes, false)[0]?.object;
      meshes.forEach((mesh) => { mesh.material.emissiveIntensity = mesh === hit ? 1.35 : mesh.userData.baseEmissive; });
      setHovered(hit ? { movie: hit.userData.movie, x: lastPointer.x, y: lastPointer.y } : null);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };
    const onClick = (event) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(meshes, false)[0]?.object;
      if (hit) callbackRef.current?.(hit.userData.movie);
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);
    renderer.domElement.style.cursor = 'grab';

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    let frame = 0;
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      scene.traverse((child) => {
        child.geometry?.dispose();
        if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
        else child.material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [points, highlightedIds]);

  return <div className="projection-shell">
    <div className="projection-canvas" ref={hostRef} />
    {!webglAvailable && <div className="projection-fallback">3D graphics are unavailable in this browser. Use the movie list below to explore the demo projection.</div>}
    {hovered && <div className="projection-tooltip" style={{ left: Math.min(hovered.x + 18, 680), top: Math.max(hovered.y - 12, 12) }}><strong>{hovered.movie.title}</strong><span>{hovered.movie.year} · {hovered.movie.cluster}</span><small>Click to open details</small></div>}
    <div className="projection-hint"><span>DRAG TO ROTATE</span><i /><span>SCROLL TO ZOOM</span></div>
  </div>;
}
