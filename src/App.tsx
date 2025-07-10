import { Canvas } from '@react-three/fiber'
import { OrbitControls as DreiOrbitControls } from '@react-three/drei'
import Drone from './components/Drone'
import useExportGLTF from './hooks/useExportGLTF'
import { useRef } from 'react'

// OrbitControls component
function OrbitControls() {
  return <DreiOrbitControls target={[0, 0, 0]} />
}

function App() {
  const droneRef = useRef<THREE.Group>(null)
  const exportGLTF = useExportGLTF()

  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden', position: 'relative' }}>
      <button
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          zIndex: 10,
          padding: '8px 16px',
          fontSize: '1rem'
        }}
        onClick={() => exportGLTF(droneRef.current)}
      >
        Export Drone (glTF)
      </button>
      <Canvas camera={{ position: [3, 3, 3], fov: 60 }}>
        <ambientLight />
        <pointLight position={[10, 10, 10]} />
        <Drone ref={droneRef} />
        <OrbitControls />
      </Canvas>
    </div>
  )
}

export default App