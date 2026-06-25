import React, { useState, useEffect } from 'react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function PrefixSumVisualizer() {
  const [array] = useState([2, 4, 1, 5, 3]);
  const [prefix, setPrefix] = useState([]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step > 0 && step <= array.length) {
      const prev = step === 1 ? 0 : prefix[step - 2];
      const newPrefix = [...prefix];
      newPrefix[step - 1] = prev + array[step - 1];
      setPrefix(newPrefix);
    }
  }, [step]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold mb-8">Prefix Sum Visualizer</h1>
        
        <div className="bg-card p-6 rounded-2xl border shadow-sm mb-8 flex gap-4">
          <Button onClick={() => setStep(s => Math.min(s + 1, array.length))} disabled={step === array.length}>Next Step</Button>
          <Button onClick={() => { setStep(0); setPrefix([]); }} variant="outline">Reset</Button>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Original Array</h3>
            <div className="flex gap-4">
              {array.map((val, idx) => (
                <div key={idx} className={`w-16 h-16 flex items-center justify-center rounded-xl border-2 ${idx === step - 1 ? 'border-primary bg-primary/10' : 'border-border bg-card'}`}>
                  <span className="text-xl font-bold">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Prefix Sum Array</h3>
            <div className="flex gap-4">
              {array.map((_, idx) => (
                <div key={idx} className="w-16 h-16 flex items-center justify-center rounded-xl border-2 border-border bg-muted/30">
                  <span className="text-xl font-bold text-primary">{prefix[idx] !== undefined ? prefix[idx] : ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}