import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const DifficultyBadge = ({ level }) => {
  const colors = {
    Easy: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    Hard: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800"
  };
  
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colors[level]}`}>
      {level}
    </span>
  );
};

const PracticeLayout = ({ title, description, problems, simulatorLink, articleLink }) => {
  return (
    <>
      <Helmet>
        <meta name="google-site-verification" content="tSJu_5N8f-g4aVcW3-Ksx6R6vfuxK8td2u8-6dH4Qkg" />
        <title>{title} Practice Questions - DSA Visualizer</title>
        <meta name="description" content={description} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Link to={articleLink} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Article
            </Link>

            <header className="mb-12 pb-8 border-b flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                  {title} Practice
                </h1>
                <p className="text-lg text-muted-foreground">
                  {description}
                </p>
              </div>
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white shrink-0">
                <Link to={simulatorLink}>
                  <Play className="w-4 h-4 mr-2" />
                  Open Visualizer
                </Link>
              </Button>
            </header>

            <div className="space-y-6">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {problems.map((problem, index) => (
                  <AccordionItem key={problem.id} value={problem.id} className="bg-card border rounded-xl overflow-hidden shadow-sm px-2">
                    <AccordionTrigger className="hover:no-underline py-6 px-4">
                      <div className="flex items-center gap-4 text-left">
                        <span className="text-muted-foreground font-mono text-lg">{index + 1}.</span>
                        <span className="text-lg font-semibold">{problem.title}</span>
                        <DifficultyBadge level={problem.difficulty} />
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-6 pt-2">
                      <div className="space-y-6 text-base text-muted-foreground">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Problem Statement</h4>
                          <p>{problem.statement}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-muted/50 p-4 rounded-lg border">
                            <h4 className="font-semibold text-foreground mb-2 text-sm">Input Format</h4>
                            <p className="text-sm font-mono">{problem.inputFormat}</p>
                          </div>
                          <div className="bg-muted/50 p-4 rounded-lg border">
                            <h4 className="font-semibold text-foreground mb-2 text-sm">Output Format</h4>
                            <p className="text-sm font-mono">{problem.outputFormat}</p>
                          </div>
                        </div>

                        <div className="bg-zinc-950 text-zinc-50 p-4 rounded-lg font-mono text-sm shadow-inner">
                          <div className="mb-2"><span className="text-zinc-400">Input:</span> {problem.sampleInput}</div>
                          <div className="mb-2"><span className="text-zinc-400">Output:</span> {problem.sampleOutput}</div>
                          <div><span className="text-zinc-400">Explanation:</span> {problem.explanation}</div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Constraints</h4>
                          <pre className="bg-muted/50 p-3 rounded-lg border text-sm font-mono whitespace-pre-wrap">
                            {problem.constraints}
                          </pre>
                        </div>

                        <div className="pt-6 border-t space-y-3">
                          <h4 className="font-semibold text-foreground mb-4">Need help?</h4>
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="hint-1" className="border-b-0 mb-2">
                              <AccordionTrigger className="bg-muted/30 px-4 py-3 rounded-lg border hover:bg-muted/50 transition-colors text-sm">
                                Hint 1 (General Approach)
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 text-sm">
                                {problem.hints[0]}
                              </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="hint-2" className="border-b-0 mb-2">
                              <AccordionTrigger className="bg-muted/30 px-4 py-3 rounded-lg border hover:bg-muted/50 transition-colors text-sm">
                                Hint 2 (Specific Technique)
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 text-sm">
                                {problem.hints[1]}
                              </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="hint-3" className="border-b-0">
                              <AccordionTrigger className="bg-muted/30 px-4 py-3 rounded-lg border hover:bg-muted/50 transition-colors text-sm">
                                Hint 3 (Implementation Detail)
                              </AccordionTrigger>
                              <AccordionContent className="px-4 py-3 text-sm">
                                {problem.hints[2]}
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PracticeLayout;