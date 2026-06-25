import React, { useState } from 'react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function HashMapVisualizer() {
  const size = 5;
  const [buckets, setBuckets] = useState(Array.from({ length: size }, () => []));
  const [keyInput, setKeyInput] = useState('');
  const [valInput, setValInput] = useState('');

  const hash = (key) => {
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    return sum % size;
  };

  const insert = () => {
    if (!keyInput) return;
    const index = hash(keyInput);
    const newBuckets = [...buckets];
    newBuckets[index] = [...newBuckets[index], { k: keyInput, v: valInput }];
    setBuckets(newBuckets);
    setKeyInput(''); setValInput('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-bold mb-8">Hash Map Visualizer (Chaining)</h1>
        
        <div className="bg-card p-6 rounded-2xl border shadow-sm mb-8 flex gap-4">
          <Input placeholder="Key" value={keyInput} onChange={(e) => setKeyInput(e.target.value)} className="w-32 bg-background text-foreground" />
          <Input placeholder="Value" value={valInput} onChange={(e) => setValInput(e.target.value)} className="w-32 bg-background text-foreground" />
          <Button onClick={insert}>Insert</Button>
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
                  <div key={i} className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-primary font-medium flex gap-2 items-center">
                    <span className="text-muted-foreground">{item.k}:</span>
                    <span>{item.v}</span>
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