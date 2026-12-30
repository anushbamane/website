import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import birdScene from '../assets/3d/bird.glb'
import { useAnimations, useGLTF } from '@react-three/drei'

const Bird = () => {
  const birdRef = useRef();
  const { scene, animations } = useGLTF(birdScene);
  const { actions } = useAnimations(animations, birdRef);

  useEffect(() => {
    const birdAnimation = actions['Take 001'];

    birdAnimation?.reset().play();

    return () => {
      birdAnimation?.stop();
    };
  }, [actions]);

  useFrame(({ clock, camera }, delta) => {
    //using math sin shit to make the bird bob up and down
    birdRef.current.position.y = Math.sin(clock.elapsedTime) * 0.2 + 2;
    
    if(birdRef.current.position.x > camera.position.x + 10) {
      birdRef.current.rotation.y = Math.PI;
    } else if(birdRef.current.position.x < camera.position.x - 10) {
      birdRef.current.rotation.y = 0;
    }

    // Prevent large movement jumps after lag or background tab suspension
    const safeDelta = Math.min(delta, 1 / 30);
    const movement = 0.6 * safeDelta;

    if (birdRef.current.rotation.y === 0) {
      birdRef.current.position.x += movement;
      birdRef.current.position.z -= movement;
    } else {
      birdRef.current.position.x -= movement;
      birdRef.current.position.z += movement;
    }
  })
  

  return (
    <mesh 
      position={[-5, 2, 1]}
      scale={[0.003, 0.003, 0.003]}
      ref={birdRef}
    >
      <primitive object={scene} />
    </mesh>
  )
}

export default Bird