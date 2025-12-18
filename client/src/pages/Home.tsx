import { Link } from "wouter";
import { Plane, Wind, Trophy, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.8),rgba(0,0,0,0.95)),url('https://images.unsplash.com/photo-1474224017046-182ad807f1c0?q=80&w=2832&auto=format&fit=crop')] bg-cover bg-center -z-10"></div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] pointer-events-none"></div>

      <nav className="p-8 flex justify-between items-center border-b border-primary/10 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
          <Plane className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-widest uppercase font-mono">Aero<span className="text-primary">Sim</span></h1>
        </div>
        <div className="flex gap-6 text-sm font-mono tracking-wide text-muted-foreground">
          <span className="hover:text-primary cursor-pointer transition-colors">PILOT LOG</span>
          <span className="hover:text-primary cursor-pointer transition-colors">SETTINGS</span>
          <span className="hover:text-primary cursor-pointer transition-colors">SYSTEM</span>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-8 z-10">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="inline-block px-3 py-1 border border-primary/30 rounded-full text-xs font-mono text-primary bg-primary/10 mb-4">
                V1.0 STABLE RELEASE
              </div>
              <h2 className="text-6xl font-black uppercase leading-tight tracking-tighter">
                Take <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">Command</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-md">
                Experience realistic flight dynamics in a high-fidelity browser-based environment. Master the skies.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sim">
                <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary text-black hover:bg-primary/90 uppercase tracking-wider rounded-none clip-path-slant">
                  Initialize Flight
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-mono border-primary/30 hover:bg-primary/10 hover:text-primary uppercase tracking-wider rounded-none">
                Training Modules
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 opacity-80">
            <div className="bg-card/50 backdrop-blur-md border border-white/5 p-6 space-y-2 hover:border-primary/50 transition-colors group">
              <Wind className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="font-bold uppercase tracking-wider">Dynamic Physics</h3>
              <p className="text-xs text-muted-foreground">Real-time lift, drag, and gravity calculations based on velocity and angle of attack.</p>
            </div>
            <div className="bg-card/50 backdrop-blur-md border border-white/5 p-6 space-y-2 hover:border-primary/50 transition-colors group">
              <Trophy className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="font-bold uppercase tracking-wider">Skill Based</h3>
              <p className="text-xs text-muted-foreground">Master landings, fuel management, and precision maneuvers.</p>
            </div>
            <div className="bg-card/50 backdrop-blur-md border border-white/5 p-6 space-y-2 hover:border-primary/50 transition-colors group">
              <Info className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="font-bold uppercase tracking-wider">HUD Systems</h3>
              <p className="text-xs text-muted-foreground">Professional aviation instruments including altitude, speed, and heading tapes.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="p-6 border-t border-primary/10 text-center text-xs font-mono text-muted-foreground z-10">
        SYSTEM READY // CONNECTED TO SERVER // PING 12MS
      </footer>
    </div>
  );
}
