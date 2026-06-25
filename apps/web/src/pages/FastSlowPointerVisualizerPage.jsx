import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, RotateCcw, Shuffle, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FastSlowPointerAnimationEngine } from '@/utils/FastSlowPointerAnimationEngine.js';
import FastSlowPointerVisualizer from '@/components/visualizers/FastSlowPointerVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const FastSlowPointerVisualizerPage = () => {
  const defaultNodes = [{ val: 1, next: 1 }, { val: 2, next: 2 }, { val: 3, next: 3 }, { val: 4, next: 4 }, { val: 5, next: 5 }, { val: 6, next: 2 }];
  const [problem, setProblem] = useState('cycle-detect');
  const [hasCycle, setHasCycle] = useState(true);
  const [state, setState] = useState({ nodes: defaultNodes, slow: 0, fast: 0, collision: false, explanation: 'Ready to start.', complete: false });
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new FastSlowPointerAnimationEngine((step) => setState(prev => ({ ...prev, ...step })), () => { setIsPlaying(false); setState(prev => ({ ...prev, complete: true })); });
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => { 
    engineRef.current?.setSpeed?.(speed); 
  }, [speed]);

  const generateRandomList = () => {
    const makeCycle = Math.random() > 0.5;
    const len = Math.floor(Math.random() * 4) + 5;
    const nodes = [];
    for(let i=0; i<len; i++) nodes.push({ val: Math.floor(Math.random()*20)+1, next: i+1 });
    if (makeCycle) { nodes[len-1].next = Math.floor(Math.random() * (len - 1)); setHasCycle(true); } 
    else { nodes[len-1].next = null; setHasCycle(false); }
    resetState(nodes);
  };

  const resetState = (newNodes = null) => {
    engineRef.current?.stop();
    setIsPlaying(false);
    setState({ nodes: newNodes || state.nodes, slow: 0, fast: 0, collision: false, explanation: 'Ready to start.', complete: false });
  };

  const startAnimation = () => {
    if (problem === 'cycle-detect') {
      const gen = engineRef.current.detectCycle(state.nodes);
      engineRef.current.setSteps(gen);
      engineRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <Helmet><title>Fast & Slow Pointers Visualizer</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div><h1 className="text-3xl font-bold mb-3">Fast & Slow Pointer Visualizer</h1><p className="text-muted-foreground text-lg">Cycle detection in linked lists.</p></div>
            <Link to="/theory/fast-slow-pointers" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0"><BookOpen className="w-5 h-5 fill-current" /> Read Theory</Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-card p-6 rounded-2xl border shadow-sm flex flex-col gap-4">
                <div><label className="text-sm font-medium mb-1.5 block">Problem</label><Select value={problem} onValueChange={setProblem}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="cycle-detect">Cycle Detection</SelectItem></SelectContent></Select></div>
                <div className="p-3 bg-muted rounded-xl text-sm border">Viewing list {hasCycle ? "with cycle" : "without cycle"}.</div>
                <Button variant="secondary" onClick={generateRandomList}><Shuffle className="w-4 h-4 mr-2" /> Randomize</Button>
                <div className="pt-4 border-t flex flex-wrap gap-2"><Button variant={isPlaying?"default":"outline"} onClick={startAnimation} disabled={isPlaying || state.complete} className="flex-1"><Play className="w-4 h-4" /></Button><Button variant="outline" onClick={() => { engineRef.current?.pause(); setIsPlaying(false); }} disabled={!isPlaying} className="flex-1"><Pause className="w-4 h-4" /></Button><Button variant="outline" onClick={() => engineRef.current?.nextStep()} disabled={isPlaying || state.complete} className="flex-1"><StepForward className="w-4 h-4" /></Button><Button variant="outline" onClick={() => resetState()} className="flex-1"><RotateCcw className="w-4 h-4" /></Button></div>
                <SpeedController speed={speed} setSpeed={setSpeed} />
              </div>
            </div>
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted/50 border rounded-xl"><p className="text-lg font-medium">{state.explanation}</p></div>
                <div className="flex-1 flex items-center justify-center bg-background/50 rounded-xl border border-dashed p-4 overflow-hidden"><FastSlowPointerVisualizer nodes={state.nodes} slow={state.slow} fast={state.fast} collision={state.collision} /></div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="fast-slow-pointers" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default FastSlowPointerVisualizerPage;