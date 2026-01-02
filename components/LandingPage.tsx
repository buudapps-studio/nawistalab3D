
import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, Environment, ContactShadows, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface LandingPageProps {
  onEnter: () => void;
}

// 3D Holographic Core Component
const MedicalCore = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.2;
      sphereRef.current.position.y = Math.sin(t) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.1;
      ringRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group>
      {/* Central Pulsing Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Sphere ref={sphereRef} args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="#3b82f6"
            speed={3}
            distort={0.4}
            radius={1}
            emissive="#1d4ed8"
            emissiveIntensity={2}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.8}
          />
        </Sphere>
      </Float>

      {/* Outer Tech Rings */}
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.8, 0.01, 16, 100]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.2, 0.005, 16, 100]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.2} />
        </mesh>
      </group>

      {/* Floating Data Points (DNA-ish) */}
      {Array.from({ length: 20 }).map((_, i) => (
        <Float key={i} speed={1} rotationIntensity={2} floatIntensity={2}>
          <mesh position={[Math.sin(i) * 3, Math.cos(i) * 3, Math.sin(i * 2) * 2]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#93c5fd" />
          </mesh>
        </Float>
      ))}
      
      <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
};

const curriculum = [
  {
    semester: "Semester 1",
    title: "Foundations of Lab Science",
    modules: ["Introduction to Medical Laboratory", "General Chemistry", "Cell Biology & Genetics", "Medical Terminology"]
  },
  {
    semester: "Semester 2",
    title: "Anatomical Systems",
    modules: ["Human Anatomy & Physiology", "Organic Biochemistry", "Laboratory Math & Statistics", "Biosafety Protocols"]
  },
  {
    semester: "Semester 3",
    title: "Clinical Core I",
    modules: ["Basic Hematology", "General Microbiology", "Clinical Chemistry I", "Phlebotomy Techniques"]
  },
  {
    semester: "Semester 4",
    title: "Clinical Core II",
    modules: ["Immunology & Serology", "Urinalysis & Body Fluids", "Systemic Bacteriology", "Mycology & Virology"]
  },
  {
    semester: "Semester 5",
    title: "Advanced Diagnostics",
    modules: ["Clinical Parasitology", "Blood Banking (Immunohematology)", "Anatomical Pathology", "Cytology Fundamentals"]
  },
  {
    semester: "Semester 6",
    title: "Specialized Lab Ops",
    modules: ["Molecular Diagnostics", "Laboratory Management", "Quality Assurance & Control", "Toxicology & TDM"]
  },
  {
    semester: "Semester 7",
    title: "Clinical Internship I",
    modules: ["Hospital Rotation", "Case Study Analysis", "Advanced Research Methods", "Laboratory Information Systems"]
  },
  {
    semester: "Semester 8",
    title: "Final Integration",
    modules: ["Professional Ethics", "Clinical Internship II", "Thesis Project Defense", "Certification Board Prep"]
  }
];

const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#020617] text-white overflow-x-hidden selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 19V5L18 19V5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tighter">NawistaLab <span className="text-blue-500">3D</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition-colors">About</button>
            <button onClick={() => scrollToSection('curriculum')} className="hover:text-blue-400 transition-colors">Curriculum</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-blue-400 transition-colors">Contact</button>
            <button 
              onClick={onEnter}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              Enter Simulator
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-bold tracking-widest uppercase animate-bounce">
            The Future of Medical Learning
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
            Next-Gen <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">Virtual Lab</span> Experience
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed">
            Revolutionizing medical laboratory training with 3D anatomical visualization, equipment simulation, and integrated Gemini AI medical intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button 
              onClick={onEnter}
              className="group relative px-8 py-4 bg-white text-black rounded-xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2 overflow-hidden shadow-xl"
            >
              Launch 3D Simulator
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="px-8 py-4 bg-slate-900 border border-slate-800 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all"
            >
              Learn More
            </button>
          </div>

          {/* Interactive 3D Visual Core */}
          <div className="relative max-w-5xl mx-auto group">
             <div className="aspect-video rounded-3xl bg-slate-900/40 border border-white/10 backdrop-blur-md overflow-hidden shadow-[0_0_50px_rgba(37,99,235,0.2)] relative">
                <div className="absolute inset-0 z-0">
                  <Canvas shadows>
                    <PerspectiveCamera makeDefault position={[0, 0, 6]} />
                    <Suspense fallback={null}>
                      <MedicalCore />
                      <Environment preset="city" />
                    </Suspense>
                    <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} />
                  </Canvas>
                </div>
                
                {/* HUD Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none z-10">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="h-1 w-12 bg-blue-500 rounded"></div>
                      <div className="text-[10px] font-mono text-blue-400 tracking-[0.2em] uppercase">System Analysis Active</div>
                      <div className="text-xs text-slate-500 font-mono">CORE_LATENCY: 12ms</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-slate-500 uppercase">Sector 7-G</div>
                      <div className="text-xs font-bold text-white uppercase tracking-widest">Nawista V-Core 2.5</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl text-[10px] font-bold tracking-[0.3em] uppercase text-white/40 animate-pulse">
                      Interactive AR Mode Enabled
                    </div>
                  </div>
                </div>
             </div>

             {/* Dynamic Floating Elements */}
             <div className="absolute -top-8 -right-8 w-40 p-5 bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-2xl hidden md:block animate-float shadow-2xl">
                <div className="text-[10px] text-blue-400 font-bold mb-2 uppercase tracking-tighter">Biometric Scan</div>
                <div className="flex items-end gap-1 h-8">
                  <div className="w-2 h-full bg-blue-500 rounded-sm animate-[h-pulse_2s_infinite]"></div>
                  <div className="w-2 h-3/4 bg-blue-500/50 rounded-sm animate-[h-pulse_1.5s_infinite]"></div>
                  <div className="w-2 h-1/2 bg-blue-500 rounded-sm animate-[h-pulse_2.5s_infinite]"></div>
                  <div className="w-2 h-full bg-blue-500/30 rounded-sm animate-[h-pulse_1.2s_infinite]"></div>
                </div>
             </div>
             
             <div className="absolute -bottom-10 -left-10 w-56 p-6 bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-2xl hidden md:block animate-float-delayed shadow-2xl">
                <div className="flex gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">A.I. Diagnostic Engine</div>
                </div>
                <div className="space-y-3">
                  <div className="h-1 w-full bg-white/5 rounded overflow-hidden">
                    <div className="h-full w-2/3 bg-blue-500"></div>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded overflow-hidden">
                    <div className="h-full w-1/2 bg-blue-500"></div>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">PROCESSING_STREAM: 98%</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 tracking-tight">Advanced Medical Visualization & AI Integration</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                NawistaLab provides an immersive environment where medical students and professionals can interact with highly accurate 3D anatomical models and complex laboratory equipment.
              </p>
              <ul className="space-y-4">
                {[
                  "Hyper-realistic 3D rendering for GLB/GLTF models",
                  "Real-time clinical analysis powered by Gemini AI",
                  "Cross-platform compatibility for laboratory equipment training",
                  "Interactive curriculum integration for streamlined learning"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4">
                  <div className="h-48 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 flex flex-col justify-end">
                    <span className="text-3xl font-black">99%</span>
                    <span className="text-xs font-bold uppercase tracking-widest opacity-80">Accuracy Rate</span>
                  </div>
                  <div className="h-64 rounded-2xl bg-slate-900 border border-white/5 p-6">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m16 12-4-4-4 4"/><path d="M12 16V8"/></svg>
                    </div>
                    <h4 className="font-bold mb-2">Cloud Synced</h4>
                    <p className="text-xs text-slate-500">Access your 3D repository from anywhere, anytime.</p>
                  </div>
               </div>
               <div className="space-y-4 pt-8">
                  <div className="h-64 rounded-2xl bg-slate-900 border border-white/5 p-6">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/><path d="M12 8v4l3 3"/></svg>
                    </div>
                    <h4 className="font-bold mb-2">AI Expert</h4>
                    <p className="text-xs text-slate-500">24/7 Medical Assistant for instant diagnostic support.</p>
                  </div>
                  <div className="h-48 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 flex flex-col justify-end">
                    <span className="text-3xl font-black">4K+</span>
                    <span className="text-xs font-bold uppercase tracking-widest opacity-80">Active Models</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-24 bg-[#050b1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Comprehensive Curriculum</h2>
            <p className="text-slate-500 max-w-xl mx-auto">From fundamental science to professional internship. A complete roadmap for modern medical laboratory specialists.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curriculum.map((item, index) => (
              <div 
                key={index} 
                className="group p-6 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-blue-500/30 transition-all hover:-translate-y-1"
              >
                <div className="text-blue-500 text-xs font-black uppercase tracking-widest mb-2 group-hover:text-blue-400">{item.semester}</div>
                <h3 className="text-lg font-bold mb-4">{item.title}</h3>
                <div className="space-y-2">
                  {item.modules.map((mod, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-700"></div>
                      {mod}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl p-12 text-center shadow-2xl shadow-blue-900/40">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Lab?</h2>
            <p className="text-blue-100 mb-10 text-lg opacity-80">Contact us today for institutional partnerships, bespoke 3D module development, or technical support.</p>
            
            <div className="flex flex-col items-center gap-6">
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 inline-flex flex-col items-center">
                <span className="text-xs font-bold uppercase tracking-[0.2em] mb-1 opacity-70">Nawista Digitech Official</span>
                <a href="tel:085717612168" className="text-2xl font-black hover:text-blue-200 transition-colors tracking-tight">
                  0857 1761 2168
                </a>
              </div>
              
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-lg">Get a Quote</button>
                <a href="https://wa.me/6285717612168" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-transparent border border-white/30 text-white rounded-xl font-bold hover:bg-white/10 transition-all text-center">WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 19V5L18 19V5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="font-bold text-lg">NawistaLab</span>
              </div>
              <p className="text-xs text-slate-500 text-center md:text-left">
                Empowering the next generation of medical lab scientists with immersive technology.
              </p>
            </div>
            
            <div className="flex gap-8 text-xs font-medium text-slate-500 uppercase tracking-widest">
              <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition-colors">Privacy Policy</button>
              <button onClick={() => scrollToSection('curriculum')} className="hover:text-blue-400 transition-colors">Terms of Service</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-blue-400 transition-colors">Institutional Access</button>
            </div>
            
            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
              © 2024 NAWISTA DIGITECH. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes h-pulse {
          0%, 100% { height: 100%; opacity: 1; }
          50% { height: 40%; opacity: 0.5; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 8s ease-in-out infinite 1s; }
        html { scroll-behavior: smooth; }
      `}} />
    </div>
  );
};

export default LandingPage;
