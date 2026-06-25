import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { AnimationEngine } from '@/utils/AnimationEngine.js';
import { algorithms } from '@/utils/SortingAlgorithms.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import AlgorithmSelector from '@/components/sorting/AlgorithmSelector.jsx';
import ControlPanel from '@/components/sorting/ControlPanel.jsx';
import InputPanel from '@/components/sorting/InputPanel.jsx';
import ExplanationPanel from '@/components/sorting/ExplanationPanel.jsx';
import VisualizationCanvas from '@/components/sorting/VisualizationCanvas.jsx';
import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen } from 'lucide-react';
import TopicNavigation from '@/components/TopicNavigation.jsx';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

const generateInitialArray = (size = 20) => Array.from({ length: size }, (_, i) => ({ id: `bar-${i}`, value: Math.floor(Math.random() * 99) + 1, color: 'hsl(var(--color-default))' }));

const SortingVisualizerPage = () => {
  const [initialArray, setInitialArray] = useState(generateInitialArray());
  const [bars, setBars] = useState(initialArray);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubble');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [currentExplanation, setCurrentExplanation] = useState('Ready to start');
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);
  const [currentAnimationStep, setCurrentAnimationStep] = useState(null);

  const engineRef = useRef(null);

  const onStepChange = useCallback(({ arrayState, step }) => {
    if (!engineRef.current) return;
    setCurrentStep(engineRef.current.getCurrentStep());
    setTotalSteps(engineRef.current.getTotalSteps());
    setCurrentExplanation(engineRef.current.getCurrentExplanation());
    setCurrentAnimationStep(step);
    const engColors = engineRef.current.getCurrentColors();
    setBars(prevBars => {
      let baseArray = (arrayState && arrayState.length > 0) ? arrayState : prevBars;
      return baseArray.map((item, idx) => ({ ...item, color: (engColors && engColors[idx]) ? engColors[idx] : (item.color === 'hsl(var(--color-sorted))' ? item.color : 'hsl(var(--color-default))') }));
    });
  }, []);

  const onAnimationComplete = useCallback(() => { setIsPlaying(false); setIsPaused(false); setIsComplete(true); if (engineRef.current) setCurrentExplanation("Sorting complete!"); }, []);

  useEffect(() => {
    engineRef.current = new AnimationEngine(onStepChange, onAnimationComplete);
    engineRef.current.setAlgorithm(algorithms[selectedAlgorithm].fn, initialArray);
    engineRef.current.reset();
    return () => { if (engineRef.current) engineRef.current.stop(); };
  }, []);

  useEffect(() => {
    if (engineRef.current) { engineRef.current.setAlgorithm(algorithms[selectedAlgorithm].fn, initialArray); engineRef.current.reset(); setIsComplete(false); setIsPlaying(false); setIsPaused(false); }
  }, [selectedAlgorithm, initialArray]);

  return (
    <>
      <Helmet><title>Sorting Algorithm Visualizer</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">Sorting Algorithm Visualizer</h1>
                <p className="text-muted-foreground text-lg max-w-3xl">Watch sorting algorithms execute step-by-step.</p>
              </div>
              <Link to="/theory/sorting" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0"><BookOpen className="w-5 h-5 fill-current" /> Read Theory</Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-8 space-y-6">
                <VisualizationCanvas bars={bars} animationStep={currentAnimationStep} algorithm={selectedAlgorithm} />
                <ExplanationPanel explanation={currentExplanation} currentStep={currentStep} totalSteps={totalSteps} algorithm={selectedAlgorithm} isPlaying={isPlaying} isPaused={isPaused} />
              </div>
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-card rounded-2xl border shadow-sm p-6 space-y-8 sticky top-24">
                  <AlgorithmSelector selectedAlgorithm={selectedAlgorithm} onAlgorithmChange={setSelectedAlgorithm} disabled={isPlaying} />
                  <ControlPanel isPlaying={isPlaying} isPaused={isPaused} isComplete={isComplete} onPlay={()=>{engineRef.current.play();setIsPlaying(true);setIsPaused(false);}} onPause={()=>{engineRef.current.pause();setIsPlaying(false);setIsPaused(true);}} onResume={()=>{engineRef.current.resume();setIsPlaying(true);setIsPaused(false);}} onReset={()=>{engineRef.current.reset();setIsPlaying(false);setIsPaused(false);setIsComplete(false);}} onStep={()=>{engineRef.current.nextStep();}} speed={speed} onSpeedChange={(s)=>{setSpeed(s);engineRef.current.setSpeed(s);}} />
                  <div className="pt-6 border-t"><InputPanel onArrayChange={(v)=>setInitialArray(v.map((val, i)=>({id:`bar-${i}`, value:val, color:'hsl(var(--color-default))'})))} disabled={isPlaying} /></div>
                </div>
              </div>
            </div>
            <TopicNavigation currentTopicId="array" isTheory={false} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};
export default SortingVisualizerPage;