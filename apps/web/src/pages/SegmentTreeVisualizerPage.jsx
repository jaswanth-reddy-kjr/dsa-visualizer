import TopicNavigation from '@/components/TopicNavigation.jsx';
import React, { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, Pause, StepForward, RotateCcw, Shuffle, BookOpen } from 'lucide-react';
import { SegmentTreeAnimationEngine } from '@/utils/SegmentTreeAnimationEngine.js';
import SegmentTreeVisualizer from '@/components/visualizers/SegmentTreeVisualizer.jsx';
import { Link } from 'react-router-dom';

const SegmentTreeVisualizerPage = () => {
  const [operation, setOperation] = useState('build');
  const [arrayStr, setArrayStr] = useState('1, 3, 5, 7, 9, 11');
  const [queryRange, setQueryRange] = useState('1, 4');
  
  const [state, setState] = useState({
    treeLayout: { nodes: [], edges: [] },
    activeNodes: [],
    highlightNodes: [],
    array: [],
    explanation: 'Ready to start. Enter array and click Start to Build Tree.',
    complete: false
  });
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const engineRef = useRef(null);

  useEffect(() => {
    if (!engineRef.current) {
      engineRef.current = new SegmentTreeAnimationEngine(
        (step) => {
          setState(prev => ({ ...prev, ...step }));
        },
        () => {
          setIsPlaying(false);
          setState(prev => ({ ...prev, complete: true }));
        }
      );
    }
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => {
    engineRef.current?.setSpeed?.(speed);
  }, [speed]);

  const generateRandomArray = () => {
    let arr = Array.from({ length: 6 }, () => Math.floor(Math.random() * 20));
    setArrayStr(arr.join(', '));
    setOperation('build');
  };

  const startAnimation = () => {
    const parsedArr = arrayStr.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
    if (parsedArr.length === 0 || parsedArr.length > 8) {
      alert("Please provide an array length between 1 and 8 for optimal visualization.");
      return;
    }

    let gen;
    if (operation === 'build') {
      gen = engineRef.current.buildTree(parsedArr);
    } else if (operation === 'query') {
      if (engineRef.current.arr.length === 0) {
        alert("Please build the tree first!");
        setOperation('build');
        return;
      }
      const range = queryRange.split(',').map(n => parseInt(n.trim(), 10));
      if (range.length === 2 && !isNaN(range[0]) && !isNaN(range[1])) {
        gen = engineRef.current.query(range[0], range[1]);
      } else {
        alert("Invalid query range format. Use 'start, end'.");
        return;
      }
    }
    
    if (gen) {
      engineRef.current.setSteps(gen);
      engineRef.current.play();
      setIsPlaying(true);
    }
  };

  const stopAnimation = () => {
    engineRef.current?.pause();
    setIsPlaying(false);
  };

  const nextStep = () => {
    engineRef.current?.nextStep();
  };

  const resetTree = () => {
    engineRef.current = new SegmentTreeAnimationEngine(
      (step) => {
        setState(prev => ({ ...prev, ...step }));
      },
      () => {
        setIsPlaying(false);
        setState(prev => ({ ...prev, complete: true }));
      }
    );
    engineRef.current.setSpeed(speed);
    setState({
      treeLayout: { nodes: [], edges: [] },
      activeNodes: [],
      highlightNodes: [],
      array: [],
      explanation: 'Tree cleared.',
      complete: false
    });
    setIsPlaying(false);
    setOperation('build');
  };

  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
        <title>Segment Tree Visualizer - Advanced Range Query Visualization</title>
        <meta name="description" content="Visualize Segment Tree construction and queries dynamically." />
        <meta property="og:title" content="Segment Tree Visualizer - Advanced Range Query Visualization" />
        <meta property="og:description" content="Visualize Segment Tree construction and queries dynamically." />
        <meta property="og:url" content="https://dsasimulator.com/segment-tree-visualizer" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Segment Tree Visualizer - Advanced Range Query Visualization" />
        <meta name="twitter:description" content="Visualize Segment Tree construction and queries dynamically." />
        <link rel="canonical" href="https://dsasimulator.com/segment-tree-visualizer" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 py-8 container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
  <h1 className="text-3xl md:text-4xl font-bold text-balance">
    Segment Tree Visualizer
  </h1>

  <Link
    to="/theory/segment-tree"
    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0"
  >
    <BookOpen className="w-5 h-5" />
    Read Theory
  </Link>
</div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-card p-6 rounded-2xl border shadow-sm flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Operation</label>
                  <Select value={operation} onValueChange={(val) => { setOperation(val); }}>
                    <SelectTrigger className="text-foreground">
                      <SelectValue placeholder="Select operation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="build">Build Tree (Sum)</SelectItem>
                      <SelectItem value="query">Range Sum Query</SelectItem>
                      <SelectItem value="update" disabled>Point Update (Coming Soon)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Array Values</label>
                  <Input className="text-foreground placeholder:text-muted-foreground" value={arrayStr} onChange={(e) => setArrayStr(e.target.value)} disabled={operation !== 'build'} />
                </div>

                {operation === 'query' && (
                  <div>
                    <label className="text-sm font-medium mb-1.5 block text-foreground">Query Range (start, end)</label>
                    <Input className="text-foreground placeholder:text-muted-foreground" value={queryRange} onChange={(e) => setQueryRange(e.target.value)} placeholder="e.g. 1, 4" />
                  </div>
                )}

                {operation === 'build' && (
                  <Button variant="secondary" onClick={generateRandomArray} className="w-full">
                    <Shuffle className="w-4 h-4 mr-2" /> Random Array
                  </Button>
                )}

                <div className="pt-4 border-t flex flex-wrap gap-2">
                  <Button variant={isPlaying ? "default" : "outline"} onClick={startAnimation} disabled={isPlaying} className="flex-1">
                    <Play className="w-4 h-4 mr-2" /> Start
                  </Button>
                  <Button variant="outline" onClick={stopAnimation} disabled={!isPlaying} className="flex-1">
                    <Pause className="w-4 h-4 mr-2" /> Pause
                  </Button>
                  <Button variant="outline" onClick={nextStep} disabled={isPlaying || state.complete} className="flex-1">
                    <StepForward className="w-4 h-4 mr-2" /> Step
                  </Button>
                  <Button variant="destructive" onClick={resetTree} className="flex-1">
                    <RotateCcw className="w-4 h-4 mr-2" /> Reset
                  </Button>
                </div>

                <div className="pt-4 border-t">
                  <label className="text-sm font-medium mb-1.5 block text-foreground">Speed: {speed}x</label>
                  <input 
                    type="range" 
                    min="0.5" max="3" step="0.5" 
                    value={speed} 
                    onChange={(e) => setSpeed(parseFloat(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-6 rounded-2xl border">
                <h3 className="font-semibold mb-2">Complexity</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Build Time: <strong className="text-foreground">O(n)</strong></p>
                  <p>Query Time: <strong className="text-foreground">O(log n)</strong></p>
                  <p>Space: <strong className="text-foreground">O(n)</strong></p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              <div className="bg-card rounded-2xl border shadow-sm p-6 lg:p-8 min-h-[500px] flex flex-col">
                <div className="mb-8 p-4 bg-muted/50 border rounded-xl flex justify-between items-center">
                  <p className="text-lg font-medium text-foreground">{state.explanation}</p>
                </div>
                
                <div className="flex-1 flex items-center justify-center bg-background/50 rounded-xl border border-dashed p-4">
                  <SegmentTreeVisualizer 
                    treeLayout={state.treeLayout}
                    activeNodes={state.activeNodes}
                    highlightNodes={state.highlightNodes}
                    array={state.array}
                  />
                </div>
              </div>
            </div>
          </div>
          <TopicNavigation currentTopicId="segment-tree" isTheory={false} />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default SegmentTreeVisualizerPage;