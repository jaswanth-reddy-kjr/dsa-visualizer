import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function RoadmapInfoBlocks({ blocks = [], prev, next }) {
  return (
    <section className="mt-12 space-y-6">
      {blocks.map((block, index) => (
        <div
          key={index}
          className={`p-6 rounded-2xl border ${
            index % 3 === 0
              ? 'bg-emerald-500/5 border-emerald-500/20'
              : index % 3 === 1
              ? 'bg-yellow-500/5 border-yellow-500/20'
              : 'bg-red-500/5 border-red-500/20'
          }`}
        >
          <h2
            className={`text-2xl font-bold mb-4 ${
              index % 3 === 0
                ? 'text-emerald-400'
                : index % 3 === 1
                ? 'text-yellow-400'
                : 'text-red-400'
            }`}
          >
            {block.title}
          </h2>

          <p className="text-zinc-400 leading-8 whitespace-pre-line">
            {block.content}
          </p>
        </div>
      ))}

      <div className="flex items-center justify-between gap-4 pt-6">
        {prev ? (
          <Link
            to={prev.path}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-zinc-900/60 text-white font-bold hover:bg-zinc-800 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            {prev.label}
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            to={next.path}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold transition"
          >
            {next.label}
            <ArrowRight className="w-5 h-5" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </section>
  );
}