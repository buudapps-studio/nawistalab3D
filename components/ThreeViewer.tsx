
import React, { Suspense, useEffect, useState, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  OrbitControls, 
  Stage, 
  useGLTF, 
  Bounds, 
  useBounds,
  ContactShadows, 
  Environment,
  Html,
  PerspectiveCamera,
  Float,
  TransformControls
} from '@react-three/drei';
import * as THREE from 'three';
import { ModelData, MedicalToolId } from '../types';

// Component to trigger Bounds fit
const BoundsController = ({ trigger }: { trigger: number }) => {
  const bounds = useBounds();
  useEffect(() => {
    if (trigger > 0) {
      bounds.refresh().clip().fit();
    }
  }, [trigger, bounds]);
  return null;
};

interface LabModelProps {
  url: string;
  position: [number, number, number];
  isExploded: boolean;
  isStained: boolean;
  isUV: boolean;
  isCutting: boolean;
  cutDepth: number; // Controlled depth of the incision
  isSelected: boolean;
  onSelect: () => void;
  onRef: (ref: THREE.Group) => void;
}

const LabModel: React.FC<LabModelProps> = ({ 
  url, 
  position, 
  isExploded, 
  isStained, 
  isUV,
  isCutting,
  cutDepth,
  isSelected,
  onSelect,
  onRef
}) => {
  const { scene } = useGLTF(url);
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null!);
  
  // Incision plane (Y-axis cross section)
  const localClippingPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), []);

  const clonedScene = useMemo(() => {
    const s = scene.clone();
    s.traverse((node) => {
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        
        // Setup surgical clipping
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.clippingPlanes = isCutting ? [localClippingPlane] : null;
        mat.clipShadows = true;
        mat.side = THREE.DoubleSide; // Critical for seeing internal anatomy

        if (isUV) {
          mat.emissive = new THREE.Color('#4338ca');
          mat.emissiveIntensity = 2;
        } else if (isStained) {
          mat.color.lerp(new THREE.Color('#db2777'), 0.3);
          mat.emissiveIntensity = 0;
        } else {
          mat.emissiveIntensity = 0;
        }
      }
    });
    return s;
  }, [scene, isStained, isUV, isCutting, localClippingPlane]);

  useEffect(() => {
    gl.localClippingEnabled = true;
  }, [gl]);

  useEffect(() => {
    if (groupRef.current) {
      onRef(groupRef.current);
    }
  }, [clonedScene]);

  useFrame(() => {
    // Smoothly apply the cut depth to the clipping plane
    // depth 0 is fully uncut, depth 1 is fully cut (depending on model scale)
    // Adjust constant based on model bounds for a 0-1 normalized range if possible, 
    // but here we use a fixed range for the demonstration.
    if (isCutting) {
      localClippingPlane.constant = THREE.MathUtils.lerp(localClippingPlane.constant, (cutDepth - 0.5) * 2, 0.1);
    } else {
      localClippingPlane.constant = 5; // Move plane outside model view
    }

    clonedScene.traverse((node) => {
      if (node.userData.originalLocalPos === undefined) {
        node.userData.originalLocalPos = node.position.clone();
      }
      const targetPos = isExploded 
        ? node.userData.originalLocalPos.clone().multiplyScalar(1.5) 
        : node.userData.originalLocalPos;
      node.position.lerp(targetPos, 0.1);
    });
  });

  return (
    <group 
      ref={groupRef} 
      position={position} 
      onPointerDown={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <primitive object={clonedScene} />
      {isSelected && (
        <mesh>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.1} />
        </mesh>
      )}
    </group>
  );
};

const LoadingState = ({ label }: { label: string }) => (
  <Html center>
    <div className="flex flex-col items-center justify-center space-y-4 whitespace-nowrap bg-slate-900/90 p-8 rounded-3xl backdrop-blur-2xl border border-blue-500/20 shadow-2xl">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-blue-400 font-bold uppercase text-[10px] tracking-[0.3em]">{label}</p>
    </div>
  </Html>
);

interface LabTool {
  id: string;
  name: string;
  mode?: 'translate' | 'rotate' | 'scale';
  icon: React.ReactNode;
  description: string;
}

const TOOLS: LabTool[] = [
  { id: 'select', name: 'Select', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/></svg>, description: 'Selection & orbit' },
  { id: 'hand', name: 'Pan View', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v11"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>, description: 'Navigate space' },
  { id: 'move', mode: 'translate', name: 'Move', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 9-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/></svg>, description: 'Slide model' },
  { id: 'rotate', mode: 'rotate', name: 'Rotate', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>, description: 'Orient model' },
  { id: 'scale', mode: 'scale', name: 'Scale', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>, description: 'Resize model' },
  { id: 'dissect', name: 'Explode', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 21 21 14.5"/><path d="m22 22-5-5"/><path d="M8.5 14.5 2.5 8.5"/><path d="m2 2 5 5"/><path d="m10 10 4 4"/></svg>, description: 'Component view' },
  { id: 'stain', name: 'H&E Stain', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m19 11-8-8"/><path d="m20 12-8-8"/><path d="m21 13-8-8"/><path d="M12 20.94c1.88 0 3.05-1.4 3.05-3.05 0-1.64-3.05-3.05-3.05-3.05s-3.05 1.41-3.05 3.05c0 1.65 1.17 3.05 3.05 3.05z"/></svg>, description: 'Clinical contrast' },
  { id: 'uv', name: 'Fluoresce', icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>, description: 'UV Light inspection' },
];

interface ThreeViewerProps {
  anatomyModel: ModelData | null;
  equipmentModel: ModelData | null;
  activeMedicalTool: MedicalToolId;
}

const ThreeViewer: React.FC<ThreeViewerProps> = ({ anatomyModel, equipmentModel, activeMedicalTool }) => {
  const [activeTool, setActiveTool] = useState('select');
  const [resetTrigger, setResetTrigger] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<'anatomy' | 'equipment' | null>(null);
  const [cutDepth, setCutDepth] = useState(0.5); // 0 to 1
  
  const anatomyRef = useRef<THREE.Group | null>(null);
  const equipmentRef = useRef<THREE.Group | null>(null);
  const controlsRef = useRef<any>(null);

  const handleResetView = () => {
    setResetTrigger(prev => prev + 1);
    setActiveTool('select');
    setSelectedSlot(null);
    setCutDepth(0.5);
    if (controlsRef.current) controlsRef.current.reset();
  };

  const transformMode = TOOLS.find(t => t.id === activeTool)?.mode;
  const currentSelectedRef = selectedSlot === 'anatomy' ? anatomyRef.current : (selectedSlot === 'equipment' ? equipmentRef.current : null);

  return (
    <div className="w-full h-full bg-[#020617] relative flex">
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col bg-slate-900/95 border border-slate-700/40 rounded-2xl p-2 shadow-2xl backdrop-blur-3xl">
        <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[70vh] custom-scrollbar p-0.5">
          {TOOLS.map((tool) => (
            <div key={tool.id} className="relative group">
              <button
                onClick={() => setActiveTool(tool.id)}
                className={`p-3.5 rounded-xl transition-all flex items-center justify-center ${
                  activeTool === tool.id 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40' 
                    : 'text-slate-500 hover:bg-slate-800 hover:text-slate-300'
                }`}
              >
                {tool.icon}
              </button>
              <div className="absolute left-full ml-4 px-3.5 py-2 bg-slate-800 text-white text-[10px] font-black rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 border border-slate-700 shadow-2xl">
                <span className="uppercase tracking-[0.2em]">{tool.name}</span>
                <p className="text-slate-400 font-medium normal-case mt-1 tracking-normal">{tool.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full h-px bg-slate-800 my-3 opacity-50"></div>
        <button onClick={handleResetView} className="p-3.5 text-slate-500 hover:text-blue-400 hover:bg-slate-800 rounded-xl transition-all flex items-center justify-center group relative">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
        </button>
      </div>

      <div className="flex-1 relative">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 7], fov: 45 }} onPointerMissed={() => setSelectedSlot(null)}>
          <Suspense fallback={<LoadingState label="Constructing Clinical Space..." />}>
            <Stage intensity={activeTool === 'uv' ? 0.2 : 1} environment="city" adjustCamera={false} shadows={{ type: 'contact', opacity: 0.4, blur: 2 }}>
              <Bounds fit clip observe margin={1.2}>
                <BoundsController trigger={resetTrigger} />
                <group>
                  {anatomyModel && (
                    <LabModel 
                      url={anatomyModel.url} 
                      position={[-2.5, 0, 0]} 
                      isExploded={activeTool === 'dissect'}
                      isStained={activeTool === 'stain'}
                      isUV={activeTool === 'uv'}
                      isCutting={activeMedicalTool === 'scalpel'}
                      cutDepth={cutDepth}
                      isSelected={selectedSlot === 'anatomy'}
                      onSelect={() => setSelectedSlot('anatomy')}
                      onRef={(r) => anatomyRef.current = r}
                    />
                  )}
                  {equipmentModel && (
                    <LabModel 
                      url={equipmentModel.url} 
                      position={[2.5, 0, 0]} 
                      isExploded={activeTool === 'dissect'}
                      isStained={activeTool === 'stain'}
                      isUV={activeTool === 'uv'}
                      isCutting={false}
                      cutDepth={0.5}
                      isSelected={selectedSlot === 'equipment'}
                      onSelect={() => setSelectedSlot('equipment')}
                      onRef={(r) => equipmentRef.current = r}
                    />
                  )}
                  {!anatomyModel && !equipmentModel && (
                    <mesh><boxGeometry /><meshStandardMaterial wireframe color="#334155" opacity={0.3} transparent /></mesh>
                  )}
                </group>
              </Bounds>
            </Stage>
          </Suspense>

          {transformMode && currentSelectedRef && (
            <TransformControls 
              object={currentSelectedRef} 
              mode={transformMode} 
              onMouseDown={() => { if(controlsRef.current) controlsRef.current.enabled = false }}
              onMouseUp={() => { if(controlsRef.current) controlsRef.current.enabled = true }}
            />
          )}
          
          <OrbitControls ref={controlsRef} makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} enableDamping />
          <Environment preset={activeTool === 'uv' ? 'night' : 'city'} />
        </Canvas>

        {/* HUD Info */}
        <div className="absolute top-6 left-20 z-10 flex gap-6">
          <div className={`transition-all duration-300 bg-slate-900/60 backdrop-blur-xl border px-5 py-4 rounded-2xl shadow-2xl min-w-[180px] ${selectedSlot === 'anatomy' ? 'border-blue-500 scale-105' : 'border-slate-700/30'}`}>
            <div className="flex items-center gap-2 mb-1.5">
              <div className={`w-2 h-2 rounded-full ${anatomyModel ? 'bg-blue-500' : 'bg-slate-700'}`}></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient</span>
              {activeMedicalTool === 'scalpel' && <span className="text-[8px] font-bold bg-red-500 text-white px-1 rounded ml-auto animate-pulse uppercase tracking-tighter">Surgical View</span>}
            </div>
            <h2 className="text-white font-bold text-sm truncate">{anatomyModel?.name || 'Empty'}</h2>
          </div>
          <div className={`transition-all duration-300 bg-slate-900/60 backdrop-blur-xl border px-5 py-4 rounded-2xl shadow-2xl min-w-[180px] ${selectedSlot === 'equipment' ? 'border-cyan-500 scale-105' : 'border-slate-700/30'}`}>
            <div className="flex items-center gap-2 mb-1.5">
              <div className={`w-2 h-2 rounded-full ${equipmentModel ? 'bg-cyan-500' : 'bg-slate-700'}`}></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Equipment</span>
            </div>
            <h2 className="text-white font-bold text-sm truncate">{equipmentModel?.name || 'Empty'}</h2>
          </div>
        </div>

        {/* Surgical HUD: Cut Depth Slider */}
        {activeMedicalTool === 'scalpel' && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-slate-900/90 backdrop-blur-2xl border border-red-500/30 px-6 py-4 rounded-3xl shadow-2xl flex flex-col gap-3 min-w-[300px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Incision Depth Control</span>
                <span className="text-xs font-mono text-white bg-red-500/20 px-2 py-0.5 rounded">{Math.round(cutDepth * 100)}%</span>
              </div>
              <div className="relative group/slider">
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={cutDepth} 
                  onChange={(e) => setCutDepth(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500 hover:accent-red-400 transition-all"
                />
                <div className="flex justify-between mt-2">
                   <span className="text-[8px] text-slate-500 font-bold uppercase">Surface</span>
                   <span className="text-[8px] text-slate-500 font-bold uppercase">Deep Pathology</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThreeViewer;
