import { type WingPosition } from '../../types/drone'

function Wing({ position, rotation }: WingPosition) {
  return (
    <group position={position} rotation={rotation}>
      {/* Arm */}
      <mesh>
        <boxGeometry args={[1.4, 0.1, 0.1]} />
        <meshStandardMaterial color="black" />
      </mesh>
      {/* Propeller */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.05, 32]} />
        <meshStandardMaterial color="blue" />
      </mesh>
    </group>
  )
}

export default Wing
