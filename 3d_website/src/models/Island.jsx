
import { useRef, useEffect, useCallback } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { a } from '@react-spring/three'

import islandScene from '../assets/3d/island.glb';

const Island = ({ isRotating, setIsRotating, setCurrentStage, ...props }) => {
  const islandRef = useRef();

  const { viewport } = useThree();
  const { nodes, materials } = useGLTF(islandScene);

  const lastX = useRef(0);
  const rotationSpeed = useRef(0);
  const currentStageRef = useRef(1);
  const dampingFactor = 0.95;
  const activePointerId = useRef(null);
  const dragTarget = useRef(null);
  
  const handlePointerDown = useCallback((e) => {
    const area = e.target.closest?.('.home-drag-area');

    if (!area) return;

    activePointerId.current = e.pointerId;
    dragTarget.current = area;

    area.setPointerCapture(e.pointerId);

    setIsRotating(true);
    lastX.current = e.clientX;
  }, [setIsRotating]);

  const handlePointerMove = useCallback((e) => {
    if (activePointerId.current !== e.pointerId || !isRotating) return;

    const delta = (e.clientX - lastX.current) / viewport.width;

    islandRef.current.rotation.y += delta * 0.01 * Math.PI;

    lastX.current = e.clientX;
    rotationSpeed.current = delta * 0.01 * Math.PI;
  }, [isRotating, viewport.width]);

  const handlePointerUp = useCallback((e) => {
    if (activePointerId.current !== e.pointerId) return;

    if (dragTarget.current?.hasPointerCapture(e.pointerId)) {
      dragTarget.current.releasePointerCapture(e.pointerId);
    }

    activePointerId.current = null;
    dragTarget.current = null;

    setIsRotating(false);
  }, [setIsRotating]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowLeft') {
      if (!isRotating) setIsRotating(true);
      islandRef.current.rotation.y += 0.01 * Math.PI;
      rotationSpeed.current = 0.0125;
    } else if (e.key === 'ArrowRight') {
      if (!isRotating) setIsRotating(true);
      islandRef.current.rotation.y -= 0.01 * Math.PI;
      rotationSpeed.current = -0.0125;
    }
  }, [isRotating, setIsRotating]);

  const handleKeyUp = useCallback((e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      setIsRotating(false);
    }
  }, [setIsRotating]);

  useFrame(() => {
    if (!isRotating) {
      rotationSpeed.current *= dampingFactor;

      if (Math.abs(rotationSpeed.current) < 0.0001) {
        rotationSpeed.current = 0;
      }

      islandRef.current.rotation.y += rotationSpeed.current;
    } else {
      const rotation = islandRef.current.rotation.y;

      const normalizedRotation =
        ((rotation % (2 * Math.PI)) + (2 * Math.PI)) % (2 * Math.PI);

      let stage;

      switch (true) {
        case normalizedRotation >= 5.45 && normalizedRotation < 5.85:
          stage = 4;
          break;
        case normalizedRotation >= 0.85 && normalizedRotation < 1.3:
          stage = 3;
          break;
        case normalizedRotation >= 2.4 && normalizedRotation < 2.6:
          stage = 2;
          break;
        case normalizedRotation >= 4.25 && normalizedRotation < 4.75:
          stage = 1;
          break;
        default:
          stage = 0;
      }

      if (stage !== currentStageRef.current) {
        currentStageRef.current = stage;
        setCurrentStage(stage);
      }
    }
  });

  useEffect(() => {
    const target = document;

    target.addEventListener('pointerdown', handlePointerDown);
    target.addEventListener('pointerup', handlePointerUp);
    target.addEventListener('pointermove', handlePointerMove);
    target.addEventListener('pointercancel', handlePointerUp);

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      target.removeEventListener('pointerdown', handlePointerDown);
      target.removeEventListener('pointerup', handlePointerUp);
      target.removeEventListener('pointermove', handlePointerMove);
      target.removeEventListener('pointercancel', handlePointerUp);

      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [
    handlePointerDown,
    handlePointerUp,
    handlePointerMove,
    handleKeyDown,
    handleKeyUp
  ]);

  return (
    <a.group ref={islandRef} {...props}>
      <mesh
        geometry={nodes.polySurface944_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface945_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface946_tree2_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface947_tree1_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface948_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.polySurface949_tree_body_0.geometry}
        material={materials.PaletteMaterial001}
      />
      <mesh
        geometry={nodes.pCube11_rocks1_0.geometry}
        material={materials.PaletteMaterial001}
      />
    </a.group>
  );
}

export default Island;
