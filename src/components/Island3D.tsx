import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, PerspectiveCamera, ContactShadows, Html } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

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
function Water(){
 const water=useRef<THREE.Mesh>(null);
 useFrame(({clock})=>{if(water.current){water.current.position.y=-.67+Math.sin(clock.elapsedTime*.7)*.018;water.current.rotation.y=Math.sin(clock.elapsedTime*.12)*.025}});
 return <group>
  <mesh ref={water} position={[0,-.67,0]} scale={[5.2,.12,3.9]}><cylinderGeometry args={[1,1,1,80]}/><meshStandardMaterial color="#b9d5d1" roughness={.32} metalness={.08} transparent opacity={.88}/></mesh>
  {[0,1,2].map(i=><mesh key={i} rotation={[-Math.PI/2,0,0]} position={[0,-.59-i*.012,0]} scale={[4.1+i*.38,2.85+i*.28,1]}><ringGeometry args={[.91,1,80]}/><meshBasicMaterial color={i===1?"#eaf2e8":"#d8e9e4"} transparent opacity={.25-i*.045} side={THREE.DoubleSide}/></mesh>)}
 </group>;
}
function Path({points}:{points:THREE.Vector3[]}) {
 const curve=new THREE.CatmullRomCurve3(points);
 return <mesh position={[0,.235,0]}><tubeGeometry args={[curve,.01, .045,6,false]}/><meshStandardMaterial color="#e9d5b9" roughness={1}/></mesh>;
}
type Destination = 'garden' | 'album' | 'arcade' | 'gifts';
function IslandModel({ onNavigate }: { onNavigate: (destination: Destination) => void }) {
 return <>
  <Water/>
  <group rotation={[-.08,-.3,0]}>
   <mesh receiveShadow position={[0,-.2,0]} scale={[3.45,.45,2.35]}><sphereGeometry args={[1,48,32]}/><meshStandardMaterial color="#c9a6b0" roughness={1}/></mesh>
   <mesh receiveShadow position={[0,.02,0]} scale={[3.3,.28,2.22]}><cylinderGeometry args={[1,1,1,64]}/><meshStandardMaterial color="#a9b997" roughness={1}/></mesh>
   <mesh position={[0,.18,0]} scale={[3.15,.08,2.08]}><cylinderGeometry args={[1,1,1,64]}/><meshStandardMaterial color="#d6c7a7" roughness={1}/></mesh>
   <Path points={[new THREE.Vector3(-2.25,.24,.75),new THREE.Vector3(-1.55,.25,.82),new THREE.Vector3(-.8,.25,.35),new THREE.Vector3(-.2,.25,.05),new THREE.Vector3(.5,.25,.45),new THREE.Vector3(1.65,.25,.5)]}/>
   <House position={[-1.1,.22,-.15]} color="#f0c7b8" roof="#b87986" scale={.9}/>
   <House position={[.35,.22,-.55]} color="#e8c5d3" roof="#9c829e" scale={.72}/>
   <House position={[1.25,.22,.45]} color="#f2d8ad" roof="#bd8c81" scale={.58}/>
   <group position={[-.1,.2,1.42]}><mesh position={[0,.12,0]}><boxGeometry args={[.75,.12,.36]}/><meshStandardMaterial color="#b88d83"/></mesh>{[-.28,-.1,.1,.28].map(x=><mesh key={x} position={[x,.05,0]}><boxGeometry args={[.035,.2,.4]}/><meshStandardMaterial color="#9c766d"/></mesh>)}</group>
   <Html position={[-1.75,.78,.75]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={e=>{e.stopPropagation();onNavigate('garden')}}>🌷 Garden</button></Html>
   <Html position={[-.45,1.02,-.95]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={e=>{e.stopPropagation();onNavigate('album')}}>📷 Memories</button></Html>
   <Html position={[1.35,.85,.92]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={e=>{e.stopPropagation();onNavigate('arcade')}}>✧ Arcade</button></Html>
   <Html position={[1.75,.98,-.65]} center distanceFactor={8} style={{pointerEvents:'auto'}}><button className="island-hotspot" onClick={e=>{e.stopPropagation();onNavigate('gifts')}}>🎁 Gifts</button></Html>
   <Tree position={[-2,.18,.3]} color="#91ad91"/><Tree position={[-.15,.18,1.05]} color="#a4b99b" scale={.8}/><Tree position={[1.95,.18,-.45]} color="#9db59e" scale={.85}/><Tree position={[2.2,.18,.65]} color="#b4b99a" scale={.65}/><Tree position={[-2.2,.18,-.72]} color="#b5a3ad" scale={.7}/>
   {Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2;return <group key={i} position={[Math.cos(a)*2.55,.2,Math.sin(a)*1.6]}><mesh position={[0,.13,0]}><sphereGeometry args={[.09,8,8]}/><meshStandardMaterial color={i%2?'#e8a6b5':'#f3d9b5'}/></mesh><mesh position={[0,.23,0]}><sphereGeometry args={[.035,6,6]}/><meshStandardMaterial color="#fff4df"/></mesh></group>})}
   {Array.from({length:7},(_,i)=><Float key={i} speed={.7+i*.12} rotationIntensity={.12} floatIntensity={.13}><mesh position={[-2.35+i*.78,1.65+(i%2)*.38,-.2-(i%3)*.18]}><sphereGeometry args={[.16+(i%2)*.05,12,12]}/><meshStandardMaterial color="#fff5ec" transparent opacity={.8}/></mesh></Float>)}
   <Float speed={1} rotationIntensity={.2} floatIntensity={.3}><mesh position={[2.2,1.55,-.2]}><octahedronGeometry args={[.17]}/><meshStandardMaterial color="#f5d99e" emissive="#f5d99e" emissiveIntensity={.2}/></mesh></Float>
  </group>
 </>;
}
function Scene({ onNavigate }: { onNavigate: (destination: Destination) => void }) {
 return <>
  <color attach="background" args={['#f3e5dc']}/>
  <PerspectiveCamera makeDefault position={[0,4.9,8.6]} fov={38}/>
  <ambientLight intensity={1.35}/>
  <directionalLight position={[-4,8,5]} intensity={1.9} castShadow shadow-mapSize-width={768} shadow-mapSize-height={768}/>
  <pointLight position={[4,3,-3]} intensity={.7} color="#f5c7d1"/>
  <IslandModel onNavigate={onNavigate}/>
  <ContactShadows position={[0,-.62,0]} opacity={.28} scale={8} blur={2.5} far={2}/>
  <OrbitControls enablePan={false} minDistance={7} maxDistance={11} minPolarAngle={.75} maxPolarAngle={1.5} autoRotate autoRotateSpeed={.32} enableDamping dampingFactor={.06}/>
 </>;
}
export default function Island3D({ onNavigate }: { onNavigate: (destination: Destination) => void }) {
 return <div className="island-3d">
  <Canvas shadows dpr={[1,1.35]} gl={{antialias:true,alpha:true}} fallback={<div className="island-fallback">A tiny island, made just for you ♡</div>}>
   <Suspense fallback={null}><Scene onNavigate={onNavigate}/></Suspense>
  </Canvas>
  <div className="island-caption">SHREYA’S LITTLE WORLD ♡</div>
 </div>;
}
