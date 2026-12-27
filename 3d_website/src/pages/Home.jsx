
import { useState, Suspense } from 'react'
import { Canvas, useThree } from '@react-three/fiber';

import Loader from '../components/Loader';
import Island from '../models/Island';
import Sky from '../models/Sky';
import Bird from '../models/Bird';
import Plane from '../models/Plane';
import HomeInfo from '../components/HomeInfo';

const ResponsiveScene = ({
  isRotating,
  setIsRotating,
  setCurrentStage
}) => {
  const { width } = useThree((state) => state.size);

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;

  const islandScale = isMobile
    ? [0.65, 0.65, 0.65]
    : isTablet
      ? [0.82, 0.82, 0.82]
      : [1, 1, 1];

  const planeScale = isMobile
    ? [1.2, 1.2, 1.2]
    : isTablet
      ? [2, 2, 2]
      : [3, 3, 3];

  const planePosition = isMobile
    ? [0, -1.5, 0]
    : isTablet
      ? [0, -2.5, -2]
      : [0, -4, -4];

  return (
    <>
      <directionalLight position={[5, 1, 1]} intensity={2} />
      <ambientLight intensity={0.5} />
      <hemisphereLight
        skyColor="#b1e1ff"
        groundColor="#000000"
        intensity={1}
      />

      <Bird isRotating={isRotating} />
      <Sky isRotating={isRotating} />

      <Island
        position={[0, -6.5, -43]}
        scale={islandScale}
        rotation={[0.1, 4.7, 0]}
        isRotating={isRotating}
        setIsRotating={setIsRotating}
        setCurrentStage={setCurrentStage}
      />

      <Plane
        isRotating={isRotating}
        scale={planeScale}
        position={planePosition}
        rotation={[0, 20, 0]}
      />
    </>
  );
};

const Home = () => {
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1);

  return (
    <section className="w-full h-screen relative">
      <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center pointer-events-none">
        {currentStage !== 0 && (
          <HomeInfo currentStage={currentStage} />
        )}
      </div>

      <Canvas
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        style={{ touchAction: 'pan-y' }}
        className={`w-full h-screen bg-transparent touch-pan-y ${
          isRotating ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        camera={{ near: 0.1, far: 1000 }}
      >
        <Suspense fallback={<Loader />}>
          <ResponsiveScene
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}
          />
        </Suspense>
      </Canvas>
    </section>
  );
};

export default Home;
