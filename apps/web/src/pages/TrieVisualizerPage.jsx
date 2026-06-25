import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, RotateCcw, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TrieAnimationEngine } from '@/utils/TrieAnimationEngine.js';
import TrieVisualizer from '@/components/visualizers/TrieVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const TrieVisualizerPage = () => {
  const [operation, setOperation] = useState('insert');
  const [word, setWord] = useState('apple');
  const [state, setState] = useState({ tree: { nodes: [{id:'root', char:'', x:400, y:40}], edges: [] }, activeNodes: [], word: '', currentChar: '', charIndex: 0, explanation: 'Initialize Trie. Ready to start.', complete: false });
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const engineRef = useRef(null);

  useEffect(() => {
    if (!engineRef.current) {
      engineRef.current = new TrieAnimationEngine((step) => setState(prev => ({ ...prev, ...step })), () => { setIsPlaying(false); setState(prev => ({ ...prev, complete: true })); });
      setState(prev => ({...prev, tree: engineRef.current.getTreeLayout()}));
    }
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => { 
    engineRef.current?.setSpeed?.(speed); 
  }, [speed]);

  const startAnimation = () => {
    if (!word.trim()) return;
    let gen;
    if (operation === 'insert') gen = engineRef.current.insert(word.toLowerCase().trim());
    else if (operation === 'search') gen = engineRef.current.search(word.toLowerCase().trim(), false);
    else if (operation === 'prefix') gen = engineRef.current.search(word.toLowerCase().trim(), true);
    if (gen) { engineRef.current.setSteps(gen); engineRef.current.play(); setIsPlaying(true); }
  };

  const resetTrie = () => {
    engineRef.current = new TrieAnimationEngine((step) => setState(prev => ({ ...prev, ...step })), () => { setIsPlaying(false); setState(prev => ({ ...prev, complete: true })); });
    engineRef.current.setSpeed(speed);
    setState({ tree: engineRef.current.getTreeLayout(), activeNodes: [], word: '', currentChar: '', charIndex: 0, explanation: 'Trie cleared.', complete: false });
    setIsPlaying(false);
  };

  return (
    <>
      <Helmet><title>Trie Visualizer</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div><h1 className="text-3xl font-bold mb-2">Trie Visualizer</h1><p className="text-muted-foreground">Visualize Prefix Tree operations.</p></div>
            <Link to="/theory/trie" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0"><BookOpen className="w-5 h-5 fill-current" /> Read Theory</Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-card p-6 rounded-2xl border shadow-sm flex flex-col gap-4">
                <div><label className="text-sm font-medium mb-1.5 block">Operation</label><Select value={operation} onValueChange={(val) => { setOperation(val); }}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="insert">Insert</SelectItem><SelectItem value="search">Search</SelectItem><SelectItem value="prefix">Prefix Search</SelectItem></SelectContent></Select></div>
                <div><label className="text-sm font-medium mb-1.5 block">Word</label><Input value={word} onChange={(e) => setWord(e.target.value)} /></div>
                <div className="pt-4 border-t flex flex-wrap gap-2"><Button variant={isPlaying?"default":"outline"} onClick={startAnimation} disabled={isPlaying} className="flex-1"><Play className="w-4 h-4" /></Button><Button variant="outline" onClick={() => { engineRef.current?.pause(); setIsPlaying(false); }} disabled={!isPlaying} className="flex-1"><Pause className="w-4 h-4" /></Button><Button variant="outline" onClick={() => engineRef.current?.nextStep()} disabled={isPlaying || state.complete} className="flex-1"><StepForward className="w-4 h-4" /></Button><Button variant="destructive" onClick={resetTrie} className="flex-1"><RotateCcw className="w-4 h-4" /></Button></div>
                <SpeedController speed={speed} setSpeed={setSpeed} />
              </div>
            </div>
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted/50 border rounded-xl"><p className="text-lg font-medium">{state.explanation}</p></div>
                <div className="flex-1 flex items-center justify-center bg-background/50 rounded-xl border border-dashed p-4"><TrieVisualizer tree={state.tree} activeNodes={state.activeNodes} word={state.word} currentChar={state.currentChar} charIndex={state.charIndex} /></div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="trie" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default TrieVisualizerPage;