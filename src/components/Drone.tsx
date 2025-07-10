import React, { forwardRef } from 'react'
import Wing from './wings/Wing'
import type { WingPosition } from '../types/drone'

const wingPositions: WingPosition[] = [
  { position: [0.7, 0, 0], rotation: [0, 0, 0] },
  { position: [-0.7, 0, 0], rotation: [0, 0, 0] },
  { position: [0, 0.7, 0], rotation: [0, 0, Math.PI / 2] },
  { position: [0, -0.7, 0], rotation: [0, 0, Math.PI / 2] }
]

const Drone = forwardRef<THREE.Group, {}>(function Drone(_, ref) {
  return (
    <group ref={ref} position={[0, 0, 0]}>
      {/* Body */}
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 0.2, 32]} />
        <meshStandardMaterial color="gray" />
      </mesh>
      {/* Wings */}
      {wingPositions.map((wing, idx) => (
        <Wing key={idx} position={wing.position} rotation={wing.rotation} />
      ))}
    </group>
  )
})

export default Drone