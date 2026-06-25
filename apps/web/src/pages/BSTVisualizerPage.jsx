import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, RotateCcw, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BST } from '@/utils/BST.js';
import { TreeAnimationEngine } from '@/utils/TreeAnimationEngine.js';
import BSTVisualizer from '@/components/visualizers/BSTVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const BSTVisualizerPage = () => {
  const [tree] = useState(new BST());
  const [root, setRoot] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [explanation, setExplanation] = useState('Ready to start');
  const [activeNodeId, setActiveNodeId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new TreeAnimationEngine(
      (step) => {
        setExplanation(step.explanation);
        if (step.root !== undefined) setRoot(step.root);
        if (step.nodeId) setActiveNodeId(step.nodeId);
        else setActiveNodeId(null);
      },
      () => setIsPlaying(false)
    );
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => {
    engineRef.current?.setSpeed?.(speed);
  }, [speed]);

  const handleInsert = () => {
    if (!inputValue) return;
    const gen = tree.insert(parseInt(inputValue, 10) || inputValue);
    engineRef.current.setSteps(gen);
    engineRef.current.play();
    setIsPlaying(true);
    setInputValue('');
  };

  return (
    <>
      <Helmet>
        <title>Binary Search Tree Visualizer - BST Data Structure</title>
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">Binary Search Tree Visualizer</h1>
              <p className="text-muted-foreground text-lg max-w-3xl">Observe logarithmic search paradigms in action.</p>
            </div>
            <Link to="/theory/binary-search-tree" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0">
              <BookOpen className="w-5 h-5 fill-current" /> Read Theory
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            <div className="lg:col-span-3 space-y-6 bg-card p-6 rounded-2xl border shadow-sm h-fit">
              <h2 className="font-semibold text-lg">Tree Controls</h2>
              <div className="flex gap-2">
                <Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Node Value" type="number" />
                <Button onClick={handleInsert} disabled={isPlaying}>Insert</Button>
              </div>
              <div className="pt-4 border-t flex justify-center gap-2 flex-wrap">
                <Button variant="outline" onClick={() => { engineRef.current.play(); setIsPlaying(true); }} disabled={isPlaying}>
                  <Play className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={() => { engineRef.current.pause(); setIsPlaying(false); }} disabled={!isPlaying}>
                  <Pause className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={() => engineRef.current.nextStep()} disabled={isPlaying}>
                  <StepForward className="w-4 h-4" />
                </Button>
              </div>
              <SpeedController speed={speed} setSpeed={setSpeed} />
            </div>
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted rounded-lg text-sm font-medium">{explanation}</div>
                <div className="flex-1 flex items-center justify-center overflow-x-auto">
                  <BSTVisualizer root={root} activeNodeId={activeNodeId} />
                </div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="bst" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default BSTVisualizerPage;