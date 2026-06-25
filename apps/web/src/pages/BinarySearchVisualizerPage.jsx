import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, RotateCcw, Shuffle, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BinarySearchAnimationEngine } from '@/utils/BinarySearchAnimationEngine.js';
import BinarySearchVisualizer from '@/components/visualizers/BinarySearchVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const BinarySearchVisualizerPage = () => {
  const [arrayStr, setArrayStr] = useState('2, 4, 6, 8, 10, 12, 14, 16, 18, 20');
  const [targetVal, setTargetVal] = useState('14');
  const [problem, setProblem] = useState('standard');
  const [state, setState] = useState({ array: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], left: 0, right: 9, mid: null, target: 14, found: null, result: null, iteration: 0, explanation: 'Ready to start.', complete: false });
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new BinarySearchAnimationEngine((step) => setState(prev => ({ ...prev, ...step })), () => { setIsPlaying(false); setState(prev => ({ ...prev, complete: true })); });
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => { 
    engineRef.current?.setSpeed?.(speed); 
  }, [speed]);

  const generateRandomArray = () => {
    let arr = Array.from({ length: 12 }, () => Math.floor(Math.random() * 50) + 1).sort((a, b) => a - b);
    setArrayStr(arr.join(', '));
    const target = arr[Math.floor(Math.random() * arr.length)];
    setTargetVal(target.toString());
    resetState(arr, target);
  };

  const resetState = (arr = null, target = null) => {
    engineRef.current?.stop();
    setIsPlaying(false);
    const parsedArr = arr || arrayStr.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
    const parsedTarget = target !== null ? target : parseInt(targetVal, 10);
    setState({ array: parsedArr, left: 0, right: Math.max(0, parsedArr.length - 1), mid: null, target: parsedTarget, found: null, result: null, iteration: 0, explanation: 'Ready to start.', complete: false });
  };

  const startAnimation = () => {
    const parsedArr = arrayStr.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
    const target = parseInt(targetVal, 10);
    let gen;
    if (problem === 'standard') gen = engineRef.current.binarySearch(parsedArr, target);
    else if (problem === 'first') gen = engineRef.current.firstOccurrence(parsedArr, target);
    else if (problem === 'last') gen = engineRef.current.lastOccurrence(parsedArr, target);
    if (gen) { engineRef.current.setSteps(gen); engineRef.current.play(); setIsPlaying(true); }
  };

  return (
    <>
      <Helmet><title>Binary Search Visualizer</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Binary Search Visualizer</h1>
              <p className="text-muted-foreground text-lg">Visualize binary search space shrinking dynamically.</p>
            </div>
            <Link to="/theory/binary-search" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0">
              <BookOpen className="w-5 h-5 fill-current" /> Read Theory
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-card p-6 rounded-2xl border shadow-sm flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Variant</label>
                  <Select value={problem} onValueChange={(val) => { setProblem(val); resetState(); }}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="standard">Standard</SelectItem><SelectItem value="first">First Occur</SelectItem><SelectItem value="last">Last Occur</SelectItem></SelectContent></Select>
                </div>
                <div><label className="text-sm font-medium mb-1.5 block">Array</label><Input value={arrayStr} onChange={(e) => setArrayStr(e.target.value)} /></div>
                <div><label className="text-sm font-medium mb-1.5 block">Target</label><Input type="number" value={targetVal} onChange={(e) => setTargetVal(e.target.value)} /></div>
                <Button variant="secondary" onClick={generateRandomArray} className="w-full"><Shuffle className="w-4 h-4 mr-2" /> Random</Button>
                <div className="pt-4 border-t flex flex-wrap gap-2">
                  <Button variant={isPlaying?"default":"outline"} onClick={startAnimation} disabled={isPlaying || state.complete} className="flex-1"><Play className="w-4 h-4" /></Button>
                  <Button variant="outline" onClick={() => { engineRef.current?.pause(); setIsPlaying(false); }} disabled={!isPlaying} className="flex-1"><Pause className="w-4 h-4" /></Button>
                  <Button variant="outline" onClick={() => engineRef.current?.nextStep()} disabled={isPlaying || state.complete} className="flex-1"><StepForward className="w-4 h-4" /></Button>
                  <Button variant="outline" onClick={() => resetState()} className="flex-1"><RotateCcw className="w-4 h-4" /></Button>
                </div>
                <SpeedController speed={speed} setSpeed={setSpeed} />
              </div>
            </div>
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted/50 border rounded-xl flex justify-between items-center"><p className="text-lg font-medium">{state.explanation}</p>{state.iteration > 0 && <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">Step {state.iteration}</span>}</div>
                <div className="flex-1 flex items-center justify-center bg-background/50 rounded-xl border border-dashed p-4">
                  <BinarySearchVisualizer array={state.array} left={state.left} right={state.right} mid={state.mid} target={state.target} found={state.found} result={state.result} />
                </div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="binary-search" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default BinarySearchVisualizerPage;