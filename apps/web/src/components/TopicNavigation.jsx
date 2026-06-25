import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { topicOrder } from '@/data/TopicMapping.js';

export default function TopicNavigation({ currentTopicId, isTheory = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 fallback: derive ID from URL if not passed
  const derivedId =
    currentTopicId ||
    topicOrder.find(t =>
      location.pathname.includes(t.id)
    )?.id;

  const currentIndex = topicOrder.findIndex(t => t.id === derivedId);

  if (currentIndex === -1) return null;

  const prev = currentIndex > 0 ? topicOrder[currentIndex - 1] : null;
  const next = currentIndex < topicOrder.length - 1 ? topicOrder[currentIndex + 1] : null;

  const go = (topic) => {
    if (!topic) return;
    navigate(isTheory ? topic.theory : topic.visualizer);
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-12 pt-8 border-t border-border gap-4">

      {prev ? (
        <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => go(prev)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous: {prev.title}
        </Button>
      ) : <div />}

      {next ? (
        <Button variant="default" size="lg" className="w-full sm:w-auto" onClick={() => go(next)}>
          Next: {next.title}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      ) : <div />}
    </div>
  );
}