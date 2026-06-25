import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Play, Pause, StepForward, RotateCcw, BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BacktrackingAnimationEngine } from '@/utils/BacktrackingAnimationEngine.js';
import BacktrackingVisualizer from '@/components/visualizers/BacktrackingVisualizer.jsx';
import SpeedController from '@/components/SpeedController.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

const BacktrackingVisualizerPage = () => {
  const [problem, setProblem] = useState('n-queens');
  const [boardSize, setBoardSize] = useState('4');
  
  const [state, setState] = useState({
    board: [],
    activeCell: null,
    invalid: false,
    success: false,
    explanation: 'Ready to start. Select board size and click Start.',
    complete: false
  });
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new BacktrackingAnimationEngine(
      (step) => {
        setState(prev => ({ ...prev, ...step }));
      },
      () => {
        setIsPlaying(false);
        setState(prev => ({ ...prev, complete: true }));
      }
    );
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => {
    engineRef.current?.setSpeed?.(speed);
  }, [speed]);

  const resetState = () => {
    engineRef.current?.stop();
    setIsPlaying(false);
    const n = parseInt(boardSize, 10) || 4;
    setState({
      board: Array(n).fill().map(() => Array(n).fill('.')),
      activeCell: null,
      invalid: false,
      success: false,
      explanation: 'Ready to start.',
      complete: false
    });
  };

  useEffect(() => {
    resetState();
  }, [boardSize]);

  const startAnimation = () => {
    const n = parseInt(boardSize, 10) || 4;
    const boundedN = Math.min(Math.max(n, 4), 8);
    setBoardSize(boundedN.toString());
    
    if (problem === 'n-queens') {
      const gen = engineRef.current.nQueens(boundedN);
      engineRef.current.setSteps(gen);
      engineRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <>
      <Helmet>
        <title>Backtracking Visualizer - Constraint Validation</title>
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Backtracking Visualizer</h1>
              <p className="text-muted-foreground text-lg">Visualize backtracking constraints dynamically.</p>
            </div>
            <Link to="/theory/backtracking" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0">
              <BookOpen className="w-5 h-5 fill-current" /> Read Theory
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-card p-6 rounded-2xl border shadow-sm flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Problem</label>
                  <Select value={problem} onValueChange={(val) => { setProblem(val); resetState(); }}>
                    <SelectTrigger><SelectValue placeholder="Select problem" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="n-queens">N-Queens Solver</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Board Size (N)</label>
                  <Input type="number" value={boardSize} onChange={(e) => setBoardSize(e.target.value)} min="4" max="8" />
                </div>

                <div className="pt-4 border-t flex flex-wrap gap-2">
                  <Button variant={isPlaying ? "default" : "outline"} onClick={startAnimation} disabled={isPlaying || state.complete} className="flex-1">
                    <Play className="w-4 h-4 mr-2" /> Start
                  </Button>
                  <Button variant="outline" onClick={() => { engineRef.current?.pause(); setIsPlaying(false); }} disabled={!isPlaying} className="flex-1">
                    <Pause className="w-4 h-4 mr-2" /> Pause
                  </Button>
                  <Button variant="outline" onClick={() => engineRef.current?.nextStep()} disabled={isPlaying || state.complete} className="flex-1">
                    <StepForward className="w-4 h-4 mr-2" /> Step
                  </Button>
                  <Button variant="outline" onClick={() => resetState()} className="flex-1">
                    <RotateCcw className="w-4 h-4 mr-2" /> Reset
                  </Button>
                </div>
                <SpeedController speed={speed} setSpeed={setSpeed} />
              </div>
            </div>

            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 min-h-[500px] flex flex-col">
                <div className="mb-4 p-4 bg-muted/50 border rounded-xl"><p className="text-lg font-medium">{state.explanation}</p></div>
                <div className="flex-1 flex items-center justify-center bg-background/50 rounded-xl border border-dashed p-4">
                  <BacktrackingVisualizer board={state.board} activeCell={state.activeCell} invalid={state.invalid} success={state.success} />
                </div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="backtracking" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default BacktrackingVisualizerPage;