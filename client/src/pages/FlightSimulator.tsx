import Scene from "@/components/sim/Scene";
import HUD from "@/components/sim/HUD";
import { resetFlightData } from "@/lib/flightStore";
import { useEffect } from "react";

export default function FlightSimulator() {
  useEffect(() => {
    resetFlightData();
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden relative bg-black">
      <Scene />
      <HUD />
    </div>
  );
}
