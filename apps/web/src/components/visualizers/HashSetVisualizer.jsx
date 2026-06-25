import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Trash2 } from 'lucide-react';
import SpeedController from '@/components/SpeedController.jsx';

const NUM_BUCKETS = 5;

export default function HashSetVisualizer() {
  const [buckets, setBuckets] = useState(Array.from({ length: NUM_BUCKETS }, () => []));
  const [valInput, setValInput] = useState('');
  const [explanation, setExplanation] = useState('Enter an element to add to the Set.');
  const [activeBucket, setActiveBucket] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [speed, setSpeed] = useState(1);

  const hashFunction = (val) => {
    let sum = 0;
    for (let i = 0; i < val.length; i++) {
      sum += val.charCodeAt(i);
    }
    return sum % NUM_BUCKETS;
  };

  const delay = (ms) => new Promise(res => setTimeout(res, ms / speed));

  const handleAdd = async () => {
    if (!valInput || isProcessing) return;
    setIsProcessing(true);
    
    setExplanation(`1. Calculating hash code for "${valInput}"...`);
    await delay(1000);
    
    const index = hashFunction(valInput);
    setActiveBucket(index);
    setExplanation(`2. Hash maps to bucket [${index}]. Checking for duplicates...`);
    await delay(1000);
    
    const newBuckets = [...buckets];
    const bucket = [...newBuckets[index]];
    
    if (bucket.includes(valInput)) {
      setExplanation(`3. "${valInput}" already exists! Set requires unique elements. Ignored.`);
    } else {
      if (bucket.length > 0) setExplanation(`3. Collision! Appending to chain.`);
      else setExplanation(`3. Inserting at empty bucket [${index}].`);
      bucket.push(valInput);
    }
    
    newBuckets[index] = bucket;
    setBuckets(newBuckets);
    await delay(1200);
    
    setActiveBucket(null);
    setValInput('');
    setExplanation(`Add complete. Unique items: ${newBuckets.flat().length}`);
    setIsProcessing(false);
  };

  const handleContains = async () => {
    if (!valInput || isProcessing) return;
    setIsProcessing(true);
    
    const index = hashFunction(valInput);
    setActiveBucket(index);
    setExplanation(`Searching... Hash code for "${valInput}" maps to bucket [${index}].`);
    await delay(1200);
    
    if (buckets[index].includes(valInput)) {
      setExplanation(`True! Found "${valInput}" in bucket [${index}].`);
    } else {
      setExplanation(`False. "${valInput}" not found in bucket [${index}].`);
    }
    
    await delay(1500);
    setActiveBucket(null);
    setIsProcessing(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-2xl shadow-sm border border-border flex flex-col gap-6">
      {/* Controls */}
      <div className="flex flex-wrap items-end gap-4 border-b border-border pb-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-muted-foreground">Element Value</label>
          <Input value={valInput} onChange={e => setValInput(e.target.value)} disabled={isProcessing} placeholder="e.g. apple" className="w-64" />
        </div>
        
        <div className="flex gap-2 ml-auto">
          <Button onClick={handleAdd} disabled={isProcessing || !valInput} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Plus className="w-4 h-4 mr-2" /> Add
          </Button>
          <Button variant="secondary" onClick={handleContains} disabled={isProcessing || !valInput}>
            <Search className="w-4 h-4 mr-2" /> Contains
          </Button>
          <Button variant="outline" onClick={() => setBuckets(Array.from({length: NUM_BUCKETS}, ()=>[]))} disabled={isProcessing}>
            <Trash2 className="w-4 h-4 mr-2" /> Clear
          </Button>
        </div>
      </div>

      <SpeedController speed={speed} setSpeed={setSpeed} disabled={isProcessing} />

      <div className="bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 p-4 rounded-xl font-medium">
        <p>{explanation}</p>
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
                  {chain.map((item) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, scale: 0.8, x: -20 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      className="flex-shrink-0 px-4 py-2 bg-card border-2 border-emerald-500/40 rounded-lg shadow-sm font-semibold text-foreground"
                    >
                      {item}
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