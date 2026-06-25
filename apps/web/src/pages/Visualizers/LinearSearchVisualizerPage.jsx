import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import LinearSearchVisualizer from '@/components/visualizers/LinearSearchVisualizer.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';

export default function LinearSearchVisualizerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet><title>Linear Search Visualizer</title></Helmet>
      <Header />
      <main className="flex-1 py-8 container mx-auto px-4 max-w-7xl">
        <div className="mb-8 border-b pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Linear Search Visualizer</h1>
            <p className="text-muted-foreground text-lg">Search elements sequentially from start to end.</p>
          </div>
          <Link to="/linear-search-theory" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0">
            <BookOpen className="w-5 h-5 fill-current" /> Read Theory
          </Link>
        </div>
        <LinearSearchVisualizer />
        <TopicNavigation currentTopicId="linear-search" isTheory={false} />
      </main>
      <Footer />
    </div>
  );
}