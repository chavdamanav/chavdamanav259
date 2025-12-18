import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useKeyboardControls } from "./Controls";
import { flightDataRef } from "@/lib/flightStore";

export default function Aircraft() {
  const group = useRef<THREE.Group>(null);
  const input = useKeyboardControls();
  const [view, setView] = useState<"chase" | "cockpit">("chase");
  const lastCameraToggle = useRef(0);

  // Physics state
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const speed = useRef(0);
  const throttle = useRef(0); // 0 to 1
  const fuel = useRef(100);

  // Constants
  const MAX_THRUST = 0.5;
  const GRAVITY = 0.005;
  const LIFT_COEFFICIENT = 0.008;
  const DRAG_COEFFICIENT = 0.0002;
  const ROTATION_SPEED = 0.03;

  useFrame((state, delta) => {
    if (!group.current || flightDataRef.current.crashed) return;

    // Camera toggle debounce
    if (input.current.cameraToggle && state.clock.elapsedTime - lastCameraToggle.current > 0.5) {
      setView((v) => (v === "chase" ? "cockpit" : "chase"));
      lastCameraToggle.current = state.clock.elapsedTime;
    }

    // Input handling
    if (input.current.throttleUp) throttle.current = Math.min(throttle.current + 0.01, 1);
    if (input.current.throttleDown) throttle.current = Math.max(throttle.current - 0.01, 0);

    // Fuel consumption
    if (throttle.current > 0) {
      fuel.current -= throttle.current * 0.005;
      if (fuel.current <= 0) {
        fuel.current = 0;
        throttle.current = 0;
      }
    }

    // Rotation (Local axes)
    if (input.current.pitchUp) group.current.rotateX(ROTATION_SPEED);
    if (input.current.pitchDown) group.current.rotateX(-ROTATION_SPEED);
    if (input.current.rollLeft) group.current.rotateZ(ROTATION_SPEED);
    if (input.current.rollRight) group.current.rotateZ(-ROTATION_SPEED);
    if (input.current.yawLeft) group.current.rotateY(ROTATION_SPEED * 0.5);
    if (input.current.yawRight) group.current.rotateY(-ROTATION_SPEED * 0.5);

    // Physics
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(group.current.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(group.current.quaternion);

    // Thrust
    const thrustForce = forward.clone().multiplyScalar(throttle.current * MAX_THRUST);

    // Lift (simplified: lift is proportional to speed and acts "up" relative to plane)
    // Real lift depends on angle of attack, but for simple sim, we just apply lift upwards
    // based on speed and how "flat" the plane is flying relative to world up.
    // For this arcade sim, we'll just apply lift in the plane's local Up direction.
    const liftForce = up.clone().multiplyScalar(speed.current * LIFT_COEFFICIENT);

    // Gravity (World down)
    const gravityForce = new THREE.Vector3(0, -GRAVITY, 0);

    // Drag (Opposite to velocity)
    const dragForce = velocity.current.clone().multiplyScalar(-1).multiplyScalar(speed.current * DRAG_COEFFICIENT);

    // Apply forces
    velocity.current.add(thrustForce);
    velocity.current.add(liftForce);
    velocity.current.add(gravityForce);
    velocity.current.add(dragForce);

    // Move plane
    group.current.position.add(velocity.current);

    // Ground collision
    if (group.current.position.y < 0.5) {
      group.current.position.y = 0.5;
      if (speed.current > 0.5 || Math.abs(velocity.current.y) > 0.2) {
         // Crash
         flightDataRef.current.crashed = true;
         // Stop
         velocity.current.set(0,0,0);
         speed.current = 0;
      } else {
        // Safe landing / Taxiing
        velocity.current.y = 0;
        velocity.current.multiplyScalar(0.95); // Ground friction
      }
    }

    speed.current = velocity.current.length();

    // Update global data ref for HUD
    flightDataRef.current.altitude = group.current.position.y;
    flightDataRef.current.speed = speed.current * 100; // Arbitrary scale
    flightDataRef.current.fuel = fuel.current;
    flightDataRef.current.heading = group.current.rotation.y;
    flightDataRef.current.pitch = group.current.rotation.x;
    flightDataRef.current.roll = group.current.rotation.z;
    flightDataRef.current.position = [group.current.position.x, group.current.position.y, group.current.position.z];
  });

  return (
    <group ref={group} position={[0, 10, 0]}>
      {/* Cameras */}
      <PerspectiveCamera makeDefault={view === "chase"} position={[0, 5, 15]} fov={60} />
      <PerspectiveCamera makeDefault={view === "cockpit"} position={[0, 0.5, -0.5]} fov={75} />

      {/* Plane Model - A simple jet shape */}
      {/* Fuselage - Rotated mesh instead of geometry */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.8, 6, 16]} />
        <meshStandardMaterial color="#333" roughness={0.4} metalness={0.6} />
      </mesh>
      
      {/* Cockpit */}
       <mesh position={[0, 0.6, -1.5]}>
        <boxGeometry args={[0.7, 0.4, 1.2]} />
        <meshStandardMaterial color="#88ccee" roughness={0.1} metalness={0.9} transparent opacity={0.7} />
      </mesh>

      {/* Wings */}
      <mesh position={[0, 0, 0.5]}>
        <boxGeometry args={[6, 0.1, 1.5]} />
        <meshStandardMaterial color="#444" roughness={0.5} metalness={0.5} />
      </mesh>

      {/* Tail Vertical */}
      <mesh position={[0, 1, 2.5]}>
        <boxGeometry args={[0.1, 1.5, 1]} />
        <meshStandardMaterial color="#444" roughness={0.5} metalness={0.5} />
      </mesh>

      {/* Tail Horizontal */}
      <mesh position={[0, 0.2, 2.5]}>
        <boxGeometry args={[2.5, 0.1, 0.8]} />
        <meshStandardMaterial color="#444" roughness={0.5} metalness={0.5} />
      </mesh>

      {/* Engine Glow */}
      {throttle.current > 0 && (
         <pointLight position={[0, 0, 3]} intensity={throttle.current * 5} color="orange" distance={5} />
      )}
    </group>
  );
}
