import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LinkedList } from '@/utils/LinkedList.js';
import { DataStructureAnimationEngine } from '@/utils/DataStructureAnimationEngine.js';
import LinkedListVisualizer from '@/components/visualizers/LinkedListVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const LinkedListVisualizerPage = () => {
  const [list] = useState(new LinkedList('singly'));
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [explanation, setExplanation] = useState('Ready to start');
  const [activeNodeId, setActiveNodeId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new DataStructureAnimationEngine((step) => {
      setExplanation(step.explanation);
      if (step.array) setData(step.array);
      if (step.nodeId) setActiveNodeId(step.nodeId);
      else setActiveNodeId(null);
    }, () => setIsPlaying(false));
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => { 
    engineRef.current?.setSpeed?.(speed); 
  }, [speed]);

  const handleInsert = () => {
    if (!inputValue) return;
    const gen = list.insertEnd(inputValue);
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
    setInputValue('');
  };

  const handleDelete = () => {
    const gen = list.deleteNode(list.size - 1);
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
  };

  return (
    <>
      <Helmet><title>Linked List Visualizer</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div><h1 className="text-3xl font-bold mb-2">Linked List Simulator</h1><p className="text-muted-foreground">Watch how memory nodes connect via explicit pointers.</p></div>
            <Link to="/theory/linked-list" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0"><BookOpen className="w-5 h-5 fill-current" /> Read Theory</Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 space-y-6 bg-card p-6 rounded-2xl border shadow-sm">
              <h2 className="font-semibold text-lg">Controls</h2>
              <div className="flex gap-2"><Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Value" /><Button onClick={handleInsert} disabled={isPlaying}>Append</Button></div>
              <Button onClick={handleDelete} variant="destructive" className="w-full" disabled={isPlaying || data.length === 0}>Remove Last</Button>
              <div className="pt-4 border-t flex justify-center gap-2"><Button size="icon" variant="outline" onClick={() => { engineRef.current.play(); setIsPlaying(true); }} disabled={isPlaying}><Play className="w-4 h-4" /></Button><Button size="icon" variant="outline" onClick={() => { engineRef.current.pause(); setIsPlaying(false); }} disabled={!isPlaying}><Pause className="w-4 h-4" /></Button><Button size="icon" variant="outline" onClick={() => engineRef.current.nextStep()} disabled={isPlaying}><StepForward className="w-4 h-4" /></Button></div>
              <SpeedController speed={speed} setSpeed={setSpeed} />
            </div>
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[400px] flex flex-col">
                <div className="mb-4 p-4 bg-muted rounded-lg text-sm font-medium">{explanation}</div>
                <div className="flex-1 flex items-center justify-center overflow-x-auto"><LinkedListVisualizer data={data} activeNodeId={activeNodeId} /></div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="linked-list" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default LinkedListVisualizerPage;