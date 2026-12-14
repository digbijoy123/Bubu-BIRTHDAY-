import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, PerspectiveCamera, ContactShadows, Html } from '@react-three/drei';
import { Suspense } from 'react';

function House({ position, color, roof, scale = 1 }: { position: [number, number, number]; color: string; roof: string; scale?: number }) {
  return <group position={position} scale={scale}>
    <mesh position={[0,.34,0]} castShadow><boxGeometry args={[.68,.68,.62]}/><meshStandardMaterial color={color} roughness={.88}/></mesh>
    <mesh position={[0,.82,0]} rotation={[0,Math.PI/4,0]} castShadow><coneGeometry args={[.56,.55,4]}/><meshStandardMaterial color={roof} roughness={.9}/></mesh>
    <mesh position={[0,.22,.316]}><planeGeometry args={[.18,.32]}/><meshStandardMaterial color="#8b625f"/></mesh>
    <mesh position={[-.2,.49,.318]}><planeGeometry args={[.13,.13]}/><meshStandardMaterial color="#f8e9c8" emissive="#f8dca4" emissiveIntensity={.25}/></mesh>
    <mesh position={[.2,.49,.318]}><planeGeometry args={[.13,.13]}/><meshStandardMaterial color="#f8e9c8" emissive="#f8dca4" emissiveIntensity={.25}/></mesh>
  </group>;
}
function Tree({ position, color, scale = 1 }: { position: [number,number,number]; color: string; scale?: number }) {
  return <group position={position} scale={scale}>
    <mesh position={[0,.2,0]}><cylinderGeometry args={[.055,.08,.42,7]}/><meshStandardMaterial color="#9b7666"/></mesh>
    <mesh position={[0,.55,0]} castShadow><icosahedronGeometry args={[.28,1]}/><meshStandardMaterial color={color} roughness={1}/></mesh>
    <mesh position={[.13,.72,.04]}><sphereGeometry args={[.08,8,8]}/><meshStandardMaterial color="#f3c4c7"/></mesh>
  </group>;
}
type Destination = 'garden' | 'album' | 'arcade' | 'gifts';
function IslandModel({ onNavigate }: { onNavigate: (destination: Destination) => void }) {
  return <group rotation={[-.08,-.3,0]}>
    <mesh receiveShadow position={[0,-.2,0]} scale={[3.45,.45,2.35]}><sphereGeometry args={[1,48,32]}/><meshStandardMaterial color="#c9a6b0" roughness={1}/></mesh>
    <mesh receiveShadow position={[0,.02,0]} scale={[3.3,.28,2.22]}><cylinderGeometry args={[1,1,1,64]}/><meshStandardMaterial color="#a9b997" roughness={1}/></mesh>
    <mesh position={[0,.18,0]} scale={[3.15,.08,2.08]}><cylinderGeometry args={[1,1,1,64]}/><meshStandardMaterial color="#d6c7a7" roughness={1}/></mesh>
    <House position={[-1.1,.22,-.15]} color="#f0c7b8" roof="#b87986" scale={.9}/>
    <House position={[.35,.22,-.55]} color="#e8c5d3" roof="#9c829e" scale={.72}/>
    <House position={[1.25,.22,.45]} color="#f2d8ad" roof="#bd8c81" scale={.58}/>
    <Html position={[-1.75,.78,.75]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={(event)=>{event.stopPropagation();onNavigate('garden')}}>🌷 Garden</button></Html>
    <Html position={[-.45,1.02,-.95]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={(event)=>{event.stopPropagation();onNavigate('album')}}>📷 Memories</button></Html>
    <Html position={[1.35,.85,.92]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={(event)=>{event.stopPropagation();onNavigate('arcade')}}>✧ Arcade</button></Html>
    <Html position={[1.75,.98,-.65]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={(event)=>{event.stopPropagation();onNavigate('gifts')}}>🎁 Gifts</button></Html>
    <Tree position={[-2,.18,.3]} color="#91ad91"/><Tree position={[-.15,.18,1.05]} color="#a4b99b" scale={.8}/><Tree position={[1.95,.18,-.45]} color="#9db59e" scale={.85}/>
    {Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2;return <group key={i} position={[Math.cos(a)*2.55,.2,Math.sin(a)*1.6]}><mesh position={[0,.13,0]}><sphereGeometry args={[.09,8,8]}/><meshStandardMaterial color={i%2?'#e8a6b5':'#f3d9b5'}/></mesh><mesh position={[0,.23,0]}><sphereGeometry args={[.035,6,6]}/><meshStandardMaterial color="#fff4df"/></mesh></group>;})}
    <Float speed={1.3} rotationIntensity={.15} floatIntensity={.22}><mesh position={[-2.4,1.7,.1]}><sphereGeometry args={[.3,18,18]}/><meshStandardMaterial color="#fff5ec" transparent opacity={.9}/></mesh></Float>
    <Float speed={1} rotationIntensity={.2} floatIntensity={.3}><mesh position={[2.2,1.55,-.2]}><octahedronGeometry args={[.17]}/><meshStandardMaterial color="#f5d99e" emissive="#f5d99e" emissiveIntensity={.2}/></mesh></Float>
  </group>;
}
function Scene({ onNavigate }: { onNavigate: (destination: Destination) => void }) {
  return <>
    <color attach="background" args={['#f3e5dc']}/>
    <PerspectiveCamera makeDefault position={[0,4.9,8.6]} fov={38}/>
    <ambientLight intensity={1.45}/>
    <directionalLight position={[-4,8,5]} intensity={2.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
    <pointLight position={[4,3,-3]} intensity={.8} color="#f5c7d1"/>
    <IslandModel onNavigate={onNavigate}/>
    <ContactShadows position={[0,-.62,0]} opacity={.28} scale={8} blur={2.5} far={2}/>
    <OrbitControls enablePan={false} minDistance={7} maxDistance={11} minPolarAngle={.75} maxPolarAngle={1.5} autoRotate autoRotateSpeed={.45} enableDamping dampingFactor={.06}/>
  </>;
}
export default function Island3D({ onNavigate }: { onNavigate: (destination: Destination) => void }) {
  return <div className="island-3d">
    <Canvas shadows dpr={[1,1.5]} gl={{antialias:true,alpha:true}} fallback={<div className="island-fallback">A tiny island, made just for you ♡</div>}>
      <Suspense fallback={null}><Scene onNavigate={onNavigate}/></Suspense>
    </Canvas>
    <div className="island-caption">SHREYA’S LITTLE WORLD ♡</div>
  </div>;
}