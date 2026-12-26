
import { useRef, useEffect } from 'react'
import { useAnimations, useGLTF } from '@react-three/drei'

import planeScene from '../assets/3d/plane.glb'

const Plane = ({ isRotating, ...props }) => {
  const ref = useRef()
  const { scene, animations } = useGLTF(planeScene)
  const { actions } = useAnimations(animations, ref)

  useEffect(() => {
    const planeAnimation = actions['Take 001']

    if (isRotating) {
      planeAnimation?.reset().play()
    } else {
      planeAnimation?.stop()
    }

    return () => {
      planeAnimation?.stop()
    }
  }, [actions, isRotating])

  return (
    <mesh {...props} ref={ref}>
      <primitive object={scene} />
    </mesh>
  )
}

export default Plane
