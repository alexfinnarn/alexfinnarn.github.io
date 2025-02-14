import React from 'react';
import ReactDOM from 'react-dom/client';
import {Canvas, useLoader} from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export const title = 'Projects!!!';
export const layout = "layouts/base.njk";

export default function Projects() {
    return (
        <div>
            <div className="container">
                <h1>{title}</h1>
            </div>
            <div id="info-panel"></div>
            <div id="scene">
                <Scene />
            </div>
        </div>
    );
}

function Scene() {
    return (
        <Canvas
            camera={{ position: [0, 10, 35], fov: 75 }}
            style={{ width: '100vw', height: '100vh' }}
        >
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <OrbitControls enableDamping dampingFactor={0.05} />

            {/* Add deck */}
            <Deck />

            {/* Add container */}
            <Container />
        </Canvas>
    );
}

function Deck() {
    const woodTexture = useLoader(THREE.TextureLoader, '/images/wood-plank-texture.jpg');
    woodTexture.wrapS = THREE.RepeatWrapping;
    woodTexture.wrapT = THREE.RepeatWrapping;
    woodTexture.repeat.set(10, 20);

    const handleClick = (event) => {
        console.log('Clicked the deck!', event);
    };

    return (
        <mesh position={[-10, 0, 8]} onClick={handleClick}>
            <boxGeometry args={[16, 0.4, 24]} />
            <meshBasicMaterial map={woodTexture} />
        </mesh>
    );
}

function Container() {
    const containerTexture = useLoader(THREE.TextureLoader, '/images/shipping-container-texture.jpg');
    containerTexture.wrapS = THREE.RepeatWrapping;
    containerTexture.wrapT = THREE.RepeatWrapping;

    return (
        <group position={[0, 0, 0]}>
            <mesh position={[8, 4.45, 0]}>
                <boxGeometry args={[8, 8.5, 40]} />
                <meshBasicMaterial map={containerTexture} />
            </mesh>
            <Windows />
            <Door />
        </group>
    );
}

function Windows() {
    return (
        <>
            {/* Front window */}
            <mesh position={[5, 2, 12]} rotation={[0, Math.PI / 2, 0]}>
                <boxGeometry args={[3, 3, 0.1]} />
                <meshBasicMaterial color={0x87ceeb} transparent opacity={0.5} />
            </mesh>

            {/* Back window */}
            <mesh position={[5, 2, -12]} rotation={[0, Math.PI / 2, 0]}>
                <boxGeometry args={[3, 3, 0.1]} />
                <meshBasicMaterial color={0x87ceeb} transparent opacity={0.5} />
            </mesh>
        </>
    );
}

function Door() {
    return (
        <mesh position={[-5, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[3, 5, 0.1]} />
            <meshBasicMaterial color={0x8B4513} />
        </mesh>
    );
}

// Render the Projects component
// const container = document.getElementById('root'); // Assuming a root div
// if (container) {
//     const root = ReactDOM.createRoot(container);
//     root.render(<Projects />);
// }