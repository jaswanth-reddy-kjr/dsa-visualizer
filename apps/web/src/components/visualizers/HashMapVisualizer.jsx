import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Trash2 } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

const NUM_BUCKETS = 5;

export default function HashMapVisualizer() {
  const [buckets, setBuckets] = useState(Array.from({ length: NUM_BUCKETS }, () => []));
  const [keyInput, setKeyInput] = useState('');
  const [valInput, setValInput] = useState('');
  const [explanation, setExplanation] = useState('Enter a Key and Value to insert.');
  const [activeBucket, setActiveBucket] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [speed, setSpeed] = useState(1);

  const hashFunction = (key) => {
    let sum = 0;
    for (let i = 0; i < key.length; i++) {
      sum += key.charCodeAt(i);
    }
    return sum % NUM_BUCKETS;
  };

  const delay = (ms) => new Promise(res => setTimeout(res, ms / speed));

  const handleInsert = async () => {
    if (!keyInput || !valInput || isProcessing) return;
    setIsProcessing(true);
    
    setExplanation(`1. Calculating hash code for key "${keyInput}"...`);
    await delay(1000);
    
    const index = hashFunction(keyInput);
    setActiveBucket(index);
    setExplanation(`2. Hash code maps to bucket index [${index}].`);
    await delay(1000);
    
    const newBuckets = [...buckets];
    const bucket = [...newBuckets[index]];
    const existingIdx = bucket.findIndex(item => item.k === keyInput);
    
    if (existingIdx >= 0) {
      setExplanation(`3. Key exists! Updating value to "${valInput}".`);
      bucket[existingIdx].v = valInput;
    } else {
      if (bucket.length > 0) {
        setExplanation(`3. Collision at index [${index}]! Appending to chain.`);
      } else {
        setExplanation(`3. Inserting at empty bucket [${index}].`);
      }
      bucket.push({ k: keyInput, v: valInput });
    }
    
    newBuckets[index] = bucket;
    setBuckets(newBuckets);
    await delay(1000);
    
    setActiveBucket(null);
    setKeyInput('');
    setValInput('');
    setExplanation(`Insertion complete. Load factor: ${(newBuckets.flat().length / NUM_BUCKETS).toFixed(2)}`);
    setIsProcessing(false);
  };

  const handleSearch = async () => {
    if (!keyInput || isProcessing) return;
    setIsProcessing(true);
    
    const index = hashFunction(keyInput);
    setActiveBucket(index);
    setExplanation(`Searching... Hash code for "${keyInput}" maps to bucket [${index}].`);
    await delay(1200);
    
    const found = buckets[index].find(item => item.k === keyInput);
    if (found) {
      setExplanation(`Found key "${keyInput}" with value "${found.v}"!`);
    } else {
      setExplanation(`Key "${keyInput}" not found in bucket [${index}].`);
    }
    
    await delay(1500);
    setActiveBucket(null);
    setIsProcessing(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      {/* Controls */}
      <div className="flex flex-wrap items-end gap-4 border-b border-border pb-6">
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm font-medium text-muted-foreground">Key (String)</label>
            <Input value={keyInput} onChange={e => setKeyInput(e.target.value)} disabled={isProcessing} placeholder="e.g. apple" />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label className="text-sm font-medium text-muted-foreground">Value</label>
            <Input value={valInput} onChange={e => setValInput(e.target.value)} disabled={isProcessing} placeholder="e.g. 100" />
          </div>
        </div>
        
        <div className="flex gap-2 ml-auto w-full md:w-auto mt-4 md:mt-0">
          <Button onClick={handleInsert} disabled={isProcessing || !keyInput || !valInput} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Plus className="w-4 h-4 mr-2" /> Insert
          </Button>
          <Button variant="secondary" onClick={handleSearch} disabled={isProcessing || !keyInput}>
            <Search className="w-4 h-4 mr-2" /> Search
          </Button>
          <Button variant="outline" onClick={() => setBuckets(Array.from({length: NUM_BUCKETS}, ()=>[]))} disabled={isProcessing}>
            <Trash2 className="w-4 h-4 mr-2" /> Clear
          </Button>
        </div>
      </div>

      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isProcessing} />

      <div className="bg-primary/10 text-primary-foreground border border-primary/20 p-4 rounded-xl font-medium">
        <p className="text-primary">{explanation}</p>
      </div>

      <div className="flex flex-col gap-4 py-4">
        {buckets.map((chain, idx) => {
          const isActive = activeBucket === idx;
          return (
            <div key={idx} className={`flex items-stretch gap-4 p-3 rounded-xl border-2 transition-colors duration-300 ${isActive ? 'border-sky-500 bg-sky-500/5' : 'border-transparent hover:border-border/50'}`}>
              <div className={`w-16 flex-shrink-0 flex flex-col items-center justify-center rounded-lg font-mono font-bold text-lg border-2 ${isActive ? 'bg-sky-500 text-white border-sky-600' : 'bg-muted text-muted-foreground border-border'}`}>
                [{idx}]
              </div>
              
              <div className="flex-1 flex gap-3 overflow-x-auto py-1 items-center min-h-[4rem]">
                <AnimatePresence>
                  {chain.map((item, i) => (
                    <motion.div
                      key={item.k}
                      initial={{ opacity: 0, scale: 0.8, x: -20 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      className="flex-shrink-0 flex items-center bg-card border-2 border-primary/40 rounded-lg overflow-hidden shadow-sm"
                    >
                      <div className="px-3 py-2 bg-primary/10 font-semibold border-r border-primary/20">
                        {item.k}
                      </div>
                      <div className="px-3 py-2 text-muted-foreground">
                        {item.v}
                      </div>
                      {i < chain.length - 1 && (
                        <div className="w-4 h-px bg-primary/40 mx-2" />
                      )}
                    </motion.div>
                  ))}
                  {chain.length === 0 && (
                    <span className="text-muted-foreground italic px-4">empty</span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}