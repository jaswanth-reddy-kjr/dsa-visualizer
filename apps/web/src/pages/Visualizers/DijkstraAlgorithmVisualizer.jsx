import React from 'react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

export default function DijkstraAlgorithmVisualizer() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-12 container mx-auto px-4 max-w-5xl text-center flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Dijkstra's Algorithm Visualizer</h1>
        <p className="text-muted-foreground mb-8">Graph visualization layout engine is being initialized.</p>
        <div className="w-full max-w-3xl h-64 border rounded-2xl bg-muted/10 flex items-center justify-center text-muted-foreground">
          Visualizer Coming Soon
        </div>
      </main>
      <Footer />
    </div>
  );
}