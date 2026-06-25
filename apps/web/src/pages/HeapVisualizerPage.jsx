import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, RotateCcw, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heap } from '@/utils/Heap.js';
import { HeapAnimationEngine } from '@/utils/HeapAnimationEngine.js';
import HeapVisualizer from '@/components/visualizers/HeapVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const HeapVisualizerPage = () => {
  const [heap, setHeap] = useState(new Heap('max'));
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [explanation, setExplanation] = useState('Ready to start. Insert elements to build the heap.');
  const [activeIndices, setActiveIndices] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [complete, setComplete] = useState(false);
  
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new HeapAnimationEngine(
      (step) => {
        setExplanation(step.explanation);
        if (step.array) setData(step.array);
        if (step.indices) setActiveIndices(step.indices);
        else setActiveIndices([]);
      },
      () => {
        setIsPlaying(false);
        setComplete(true);
      }
    );
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => {
    engineRef.current?.setSpeed?.(speed);
  }, [speed]);

  const handleInsert = () => {
    if (!inputValue) return;
    const gen = heap.insert(parseInt(inputValue, 10));
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
    setComplete(false);
    setInputValue('');
  };

  const handleExtract = () => {
    if (data.length === 0) return;
    const gen = heap.extractMax();
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
    setComplete(false);
  };

  const handleReset = () => {
    engineRef.current?.stop();
    setHeap(new Heap('max'));
    setData([]);
    setActiveIndices([]);
    setExplanation('Heap reset. Ready to start.');
    setIsPlaying(false);
    setComplete(false);
  };

  return (
    <>
      <Helmet>
        <title>Heap Visualizer - Data Structure Visualization</title>
        <meta name="description" content="Interactive visualization of Heap operations." />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">Heap Visualizer</h1>
              <p className="text-muted-foreground text-lg max-w-3xl">Visualize Max-Heap insertion, extraction, and heapify operations.</p>
            </div>
            <Link to="/theory/heap" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0">
              <BookOpen className="w-5 h-5 fill-current" /> Read Theory
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-3 space-y-6 bg-card p-6 rounded-2xl border shadow-sm h-fit">
              <h2 className="font-semibold text-lg">Controls</h2>
              <div className="flex gap-2">
                <Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Node Value" type="number" />
                <Button onClick={handleInsert} disabled={isPlaying}>Insert</Button>
              </div>
              <Button onClick={handleExtract} variant="destructive" className="w-full" disabled={isPlaying || data.length === 0}>
                Extract Max
              </Button>
              
              <div className="pt-4 border-t flex justify-center gap-2 flex-wrap">
                <Button variant="outline" onClick={() => { engineRef.current.play(); setIsPlaying(true); }} disabled={isPlaying}>
                  <Play className="w-4 h-4 mr-2" /> Play
                </Button>
                <Button variant="outline" onClick={() => { engineRef.current.pause(); setIsPlaying(false); }} disabled={!isPlaying}>
                  <Pause className="w-4 h-4 mr-2" /> Pause
                </Button>
                <Button variant="outline" onClick={() => engineRef.current.nextStep()} disabled={isPlaying}>
                  <StepForward className="w-4 h-4 mr-2" /> Step
                </Button>
                <Button variant="outline" onClick={handleReset} className="w-full mt-2">
                  <RotateCcw className="w-4 h-4 mr-2" /> Reset
                </Button>
              </div>

              <SpeedController speed={speed} setSpeed={setSpeed} disabled={isPlaying} />
            </div>
            
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted rounded-lg text-sm font-medium">{explanation}</div>
                <div className="flex-1 flex items-center justify-center overflow-x-auto">
                  <HeapVisualizer data={data} activeIndices={activeIndices} />
                </div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="heap" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HeapVisualizerPage;