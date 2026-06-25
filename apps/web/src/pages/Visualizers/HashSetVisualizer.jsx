import React, { useState } from 'react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function HashSetVisualizer() {
  const size = 5;
  const [buckets, setBuckets] = useState(Array.from({ length: size }, () => []));
  const [valInput, setValInput] = useState('');

  const hash = (val) => {
    let sum = 0;
    for (let i = 0; i < val.length; i++) sum += val.charCodeAt(i);
    return sum % size;
  };

  const insert = () => {
    if (!valInput) return;
    const index = hash(valInput);
    if (buckets[index].includes(valInput)) {
      setValInput('');
      return; // Set doesn't allow duplicates
    }
    const newBuckets = [...buckets];
    newBuckets[index] = [...newBuckets[index], valInput];
    setBuckets(newBuckets);
    setValInput('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold mb-8">Hash Set Visualizer</h1>
        
        <div className="bg-card p-6 rounded-2xl border shadow-sm mb-8 flex gap-4">
          <Input placeholder="Value" value={valInput} onChange={(e) => setValInput(e.target.value)} className="w-32 bg-background text-foreground" />
          <Button onClick={insert}>Add</Button>
          <Button onClick={() => setBuckets(Array.from({ length: size }, () => []))} variant="outline">Clear</Button>
        </div>

        <div className="space-y-4">
          {buckets.map((chain, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-muted text-muted-foreground font-mono font-bold">
                {idx}
              </div>
              <div className="flex gap-2">
                {chain.map((item, i) => (
                  <div key={i} className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-green-600 font-medium">
                    {item}
                  </div>
                ))}
                {chain.length === 0 && <span className="text-muted-foreground italic my-auto">empty</span>}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}