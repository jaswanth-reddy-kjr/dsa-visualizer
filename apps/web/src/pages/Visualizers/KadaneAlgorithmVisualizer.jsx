import React, { useState } from 'react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function KadaneAlgorithmVisualizer() {
  const array = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  const [step, setStep] = useState(0);

  let curMax = array[0];
  let maxSoFar = array[0];
  const steps = [{ curMax, maxSoFar, index: 0 }];

  for (let i = 1; i < array.length; i++) {
    curMax = Math.max(array[i], curMax + array[i]);
    maxSoFar = Math.max(maxSoFar, curMax);
    steps.push({ curMax, maxSoFar, index: i });
  }

  const current = steps[step];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold mb-8">Kadane's Algorithm Visualizer</h1>
        
        <div className="bg-card p-6 rounded-2xl border shadow-sm mb-8 flex gap-4">
          <Button onClick={() => setStep(s => Math.min(s + 1, array.length - 1))} disabled={step === array.length - 1}>Next Step</Button>
          <Button onClick={() => setStep(0)} variant="outline">Reset</Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {array.map((val, idx) => (
            <div key={idx} className={`w-12 h-12 flex flex-col items-center justify-center rounded-lg border-2 ${idx === current.index ? 'border-primary bg-primary/20' : 'border-border bg-card'}`}>
              <span className="font-bold">{val}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="bg-muted/30 p-6 rounded-xl border">
            <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Current Max</h3>
            <p className="text-4xl font-bold text-blue-500">{current.curMax}</p>
          </div>
          <div className="bg-muted/30 p-6 rounded-xl border">
            <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Max So Far</h3>
            <p className="text-4xl font-bold text-green-500">{current.maxSoFar}</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}