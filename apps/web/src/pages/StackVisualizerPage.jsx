import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Stack } from '@/utils/Stack.js';
import { DataStructureAnimationEngine } from '@/utils/DataStructureAnimationEngine.js';
import StackVisualizer from '@/components/visualizers/StackVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const StackVisualizerPage = () => {
  const [stack] = useState(new Stack());
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [explanation, setExplanation] = useState('Ready to start');
  const [activeIndex, setActiveIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new DataStructureAnimationEngine((step) => {
      setExplanation(step.explanation);
      if (step.array) setData(step.array);
      if (step.index !== undefined) setActiveIndex(step.index);
      else setActiveIndex(null);
    }, () => setIsPlaying(false));
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => { 
    engineRef.current?.setSpeed?.(speed); 
  }, [speed]);

  const handlePush = () => {
    if (!inputValue) return;
    const gen = stack.push(inputValue);
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
    setInputValue('');
  };

  const handlePop = () => {
    const gen = stack.pop();
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
  };

  return (
    <>
      <Helmet><title>Stack Visualizer</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div><h1 className="text-3xl font-bold mb-2">Stack Visualizer</h1><p className="text-muted-foreground">Interactive LIFO data structure operations.</p></div>
            <Link to="/theory/stack" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0"><BookOpen className="w-5 h-5 fill-current" /> Read Theory</Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 space-y-6 bg-card p-6 rounded-2xl border shadow-sm">
              <h2 className="font-semibold text-lg">Controls</h2>
              <div className="flex gap-2"><Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Value" /><Button onClick={handlePush} disabled={isPlaying}>Push</Button></div>
              <Button onClick={handlePop} variant="destructive" className="w-full" disabled={isPlaying || data.length === 0}>Pop</Button>
              <div className="pt-4 border-t flex justify-center gap-2"><Button size="icon" variant="outline" onClick={() => { engineRef.current.play(); setIsPlaying(true); }} disabled={isPlaying}><Play className="w-4 h-4" /></Button><Button size="icon" variant="outline" onClick={() => { engineRef.current.pause(); setIsPlaying(false); }} disabled={!isPlaying}><Pause className="w-4 h-4" /></Button><Button size="icon" variant="outline" onClick={() => engineRef.current.nextStep()} disabled={isPlaying}><StepForward className="w-4 h-4" /></Button></div>
              <SpeedController speed={speed} setSpeed={setSpeed} />
            </div>
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted rounded-lg text-sm font-medium">{explanation}</div>
                <div className="flex-1 flex items-center justify-center"><StackVisualizer data={data} activeIndex={activeIndex} /></div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="stack" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default StackVisualizerPage;