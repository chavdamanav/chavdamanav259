import { useEffect, useState, useRef } from "react";
import { flightDataRef, resetFlightData } from "@/lib/flightStore";
import { useLocation } from "wouter";

export default function HUD() {
  const [, setLocation] = useLocation();
  const [data, setData] = useState(flightDataRef.current);
  const requestRef = useRef<number>(0);

  const update = () => {
    setData({ ...flightDataRef.current });
    requestRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  if (data.crashed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
        <div className="text-center space-y-4 p-8 border border-destructive bg-black text-destructive rounded-lg max-w-md w-full animate-in zoom-in duration-300">
          <h1 className="text-6xl font-black tracking-widest uppercase">CRITICAL FAILURE</h1>
          <p className="text-xl font-mono text-white">AIRCRAFT DESTROYED</p>
          <div className="flex gap-4 justify-center pt-8">
            <button 
              onClick={() => {
                resetFlightData();
                window.location.reload(); // Simple reload to reset scene
              }}
              className="px-6 py-2 bg-primary text-black font-bold hover:bg-primary/90 transition-colors uppercase tracking-wider"
            >
              Restart Mission
            </button>
            <button 
              onClick={() => setLocation("/")}
              className="px-6 py-2 border border-white/20 text-white font-bold hover:bg-white/10 transition-colors uppercase tracking-wider"
            >
              Abort
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between font-mono text-primary select-none">
      {/* Top Bar - Compass/Heading */}
      <div className="flex justify-center">
        <div className="relative w-96 h-12 bg-black/40 border-x border-b border-primary/30 backdrop-blur-sm rounded-b-xl overflow-hidden">
          <div 
            className="absolute top-0 h-full flex items-center transition-transform duration-75"
            style={{ transform: `translateX(calc(50% - ${(data.heading * 180 / Math.PI + 180) % 360 * 2}px))` }}
          >
            {/* Compass Strip Mockup */}
            <div className="flex gap-8 text-xs font-bold whitespace-nowrap px-40">
              {Array.from({ length: 36 }).map((_, i) => (
                <span key={i} className="w-8 text-center border-t-4 border-transparent pt-1 relative">
                  {i % 3 === 0 ? <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-primary"></span> : null}
                  {i * 10}
                </span>
              ))}
            </div>
          </div>
          {/* Center Marker */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-red-500 z-10"></div>
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs text-primary font-bold">
            {Math.round((data.heading * 180 / Math.PI + 360) % 360)}°
          </div>
        </div>
      </div>

      {/* Main Center Area */}
      <div className="flex-1 flex items-center justify-between px-12 relative">
        {/* Left: Speed Tape */}
        <div className="h-64 w-20 bg-black/20 border-r border-primary/30 backdrop-blur-sm relative overflow-hidden flex flex-col items-end py-2 pr-2">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-primary"></div>
          <div className="flex flex-col gap-4 text-right transition-transform duration-75" style={{ transform: `translateY(${data.speed % 10 * 2}px)` }}>
             {/* Mock tape numbers */}
             <div className="text-xs opacity-50">{Math.round(data.speed + 20)}</div>
             <div className="text-xs opacity-70">{Math.round(data.speed + 10)}</div>
             <div className="text-xl font-bold text-white drop-shadow-md">{Math.round(data.speed)}</div>
             <div className="text-xs opacity-70">{Math.round(data.speed - 10)}</div>
             <div className="text-xs opacity-50">{Math.round(data.speed - 20)}</div>
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] uppercase text-primary/60">KNOTS</div>
        </div>

        {/* Center: Attitude Indicator (Artificial Horizon) Overlay */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary/20 rounded-full flex items-center justify-center opacity-50">
           <div 
             className="w-48 h-0.5 bg-primary shadow-[0_0_5px_rgba(34,197,94,0.8)] transition-transform duration-75"
             style={{ transform: `rotate(${-data.roll}rad) translateY(${data.pitch * 50}px)` }}
           ></div>
           {/* Crosshair */}
           <div className="absolute w-4 h-4 border-2 border-primary rounded-full"></div>
        </div>

        {/* Right: Altitude Tape */}
        <div className="h-64 w-20 bg-black/20 border-l border-primary/30 backdrop-blur-sm relative overflow-hidden flex flex-col items-start py-2 pl-2">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-primary"></div>
          <div className="flex flex-col gap-4 text-left transition-transform duration-75" style={{ transform: `translateY(${data.altitude % 10 * 2}px)` }}>
             <div className="text-xs opacity-50">{Math.round(data.altitude * 10 + 200)}</div>
             <div className="text-xs opacity-70">{Math.round(data.altitude * 10 + 100)}</div>
             <div className="text-xl font-bold text-white drop-shadow-md">{Math.round(data.altitude * 10)}</div>
             <div className="text-xs opacity-70">{Math.round(data.altitude * 10 - 100)}</div>
             <div className="text-xs opacity-50">{Math.round(data.altitude * 10 - 200)}</div>
          </div>
          <div className="absolute bottom-2 left-2 text-[10px] uppercase text-primary/60">ALT FT</div>
        </div>
      </div>

      {/* Bottom Bar - Systems */}
      <div className="flex justify-between items-end">
        {/* Fuel */}
        <div className="bg-black/40 backdrop-blur-md p-4 rounded-tr-xl border-t border-r border-primary/30 w-64">
          <div className="flex justify-between mb-1 text-xs uppercase tracking-wider">
            <span>Fuel Quantity</span>
            <span className={data.fuel < 20 ? "text-destructive animate-pulse" : "text-primary"}>{Math.round(data.fuel)}%</span>
          </div>
          <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-primary/20">
            <div 
              className={`h-full transition-all duration-300 ${data.fuel < 20 ? "bg-destructive" : "bg-primary"}`} 
              style={{ width: `${data.fuel}%` }}
            ></div>
          </div>
        </div>

        {/* Controls Hint */}
        <div className="text-[10px] text-primary/40 text-center space-y-1">
           <div>↑ ↓ PITCH | ← → ROLL | Q E YAW</div>
           <div>SHIFT: THRUST + | CTRL: THRUST -</div>
           <div>C: CAMERA VIEW</div>
        </div>

        {/* Status */}
        <div className="bg-black/40 backdrop-blur-md p-4 rounded-tl-xl border-t border-l border-primary/30 w-64 text-right">
          <div className="text-xs uppercase tracking-wider text-primary/60">System Status</div>
          <div className="text-sm font-bold text-primary">ALL SYSTEMS NOMINAL</div>
          <div className="text-[10px] text-primary/40 mt-1">GEAR DOWN | FLAPS 0</div>
        </div>
      </div>
    </div>
  );
}
