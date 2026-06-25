import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, Copy, Check } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ComplexityGraph from '@/components/ComplexityGraph.jsx';
import TopicNavigation from '@/components/TopicNavigation.jsx';
import SEO from '@/components/SEO.jsx';
import { getGenericComplexityGraph } from '@/data/TopicMapping.js';
import { getInterviewQuestions } from '@/data/InterviewQuestionsData.js';
import { createTopicGraph } from '@/data/ComplexityGraphData.js';

const TheoryPageTemplate = ({
  title,
  description,
  visualizerRoute,
  algorithm,
  keyPoints,
  stepByStep = [],
  codeImplementations = { cpp: '', java: '', python: '', c: '' },
  interviewQuestions,
  timeComplexityData = [],
  spaceComplexityData = {},
complexityExplanation = {},
complexitySummary = {},
complexityGraphData,
  topicId,
realWorldApplications = [],
whenToUse = [],
whenNotToUse = [],
commonMistakes = [],
interviewTips = [],
relatedTopics = [],
topicIntroduction = "",
advantages = [],
disadvantages = [],
faqs = []
}) => {
  const [copiedLang, setCopiedLang] = useState(null);

  const handleCopy = (code, lang) => {
    navigator.clipboard.writeText(code);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 2000);
  };

  const pointsToRender = (algorithm && algorithm.length > 0) ? algorithm : (keyPoints || []);
  const firstComplexityRow = timeComplexityData?.[0];

const activeGraphData = firstComplexityRow
  ? createTopicGraph(
      firstComplexityRow.best,
      firstComplexityRow.average,
      firstComplexityRow.worst
    )
  : complexityGraphData || getGenericComplexityGraph(title);
  const activeQuestions = (interviewQuestions && interviewQuestions.length > 0) ? interviewQuestions : getInterviewQuestions(title);
  const mappedTopicId = topicId || title.toLowerCase().replace(/['\s]/g, '-').replace('algorithm', '').replace(/-+/g, '-').replace(/-$/, '');
  const defaultRealWorldApplications = realWorldApplications.length > 0 ? realWorldApplications : [
  `${title} is useful in computer science learning, coding interviews, competitive programming, and problem-solving tasks where this concept appears as a core pattern.`,
  `Understanding ${title} helps students recognize similar patterns in real algorithmic problems.`,
  `${title} is often connected with other DSA concepts and is useful for building stronger logical thinking.`
];

const defaultWhenToUse = whenToUse.length > 0 ? whenToUse : [
  `Use ${title} when the problem clearly matches this pattern or data structure.`,
  `Use it when its time and space complexity fit within the input constraints.`,
  `Use it when it gives a cleaner and more efficient solution than brute force.`
];

const defaultWhenNotToUse = whenNotToUse.length > 0 ? whenNotToUse : [
  `Do not use ${title} blindly for every problem.`,
  `Avoid it when a simpler approach solves the problem more clearly.`,
  `Avoid it when the input size makes its time complexity too slow.`
];

const defaultCommonMistakes = commonMistakes.length > 0 ? commonMistakes : [
  `Memorizing ${title} without understanding the logic.`,
  `Ignoring edge cases and boundary conditions.`,
  `Confusing time complexity and space complexity.`,
  `Not dry-running the algorithm on small examples.`
];

const defaultInterviewTips = interviewTips.length > 0 ? interviewTips : [
  `First explain the brute-force idea, then improve it using ${title}.`,
  `Always discuss time and space complexity clearly.`,
  `Dry run your solution with a small example before writing code.`,
  `Mention edge cases during the interview.`
];

const defaultRelatedTopics = relatedTopics.length > 0 ? relatedTopics : [
  { title: 'Recursion', path: '/theory/recursion-trees' },
  { title: 'Dynamic Programming', path: '/theory/dynamic-programming' },
  { title: 'Binary Search', path: '/theory/binary-search' },
  { title: 'Graph', path: '/theory/graph' },
  { title: 'Heap', path: '/theory/heap' }
];
const defaultTopicIntroduction = topicIntroduction || `${title} is an important Data Structures and Algorithms topic that helps students understand problem-solving patterns, improve coding logic, and prepare for technical interviews.`;

const defaultAdvantages = advantages.length > 0 ? advantages : [
  `${title} helps improve problem-solving efficiency.`,
  `${title} is useful for coding interviews and competitive programming.`,
  `${title} helps students understand important DSA patterns.`
];

const defaultDisadvantages = disadvantages.length > 0 ? disadvantages : [
  `${title} may not be suitable for every problem.`,
  `Using ${title} without understanding the constraints can lead to wrong solutions.`,
  `Students should compare it with simpler approaches before applying it.`
];

const defaultFaqs = faqs.length > 0 ? faqs : [
  {
    question: `Why should I learn ${title}?`,
    answer: `${title} is useful for understanding core DSA concepts and solving interview-level problems.`
  },
  {
    question: `Is ${title} important for coding interviews?`,
    answer: `Yes, ${title} is commonly connected with coding interview questions and problem-solving patterns.`
  }
];
const defaultComplexityExplanation = {
  time: {
    best: complexityExplanation?.time?.best || `In the best case, ${title} performs the minimum amount of work required to complete the task. This usually happens when the input is already in a favorable condition, the required answer is found early, or fewer operations are needed. The best-case time complexity helps students understand the most efficient scenario for ${title}.`,
    
    average: complexityExplanation?.time?.average || `In the average case, ${title} handles a normal or expected input where the algorithm performs a moderate number of operations. This case is often more useful than the best case because real-world inputs are usually not perfectly arranged. The average-case time complexity explains how ${title} behaves for common inputs.`,
    
    worst: complexityExplanation?.time?.worst || `In the worst case, ${title} performs the maximum number of operations before completing the task. This may happen when the input is large, badly arranged, or forces the algorithm to explore more possibilities. The worst-case time complexity is important because it shows the upper limit of how slow ${title} can become.`
  },
  space: {
    best: complexityExplanation?.space?.best || `In the best case, ${title} uses the minimum extra memory needed apart from the input. This may happen when the algorithm works in-place or avoids creating additional data structures. Best-case space complexity helps understand the least memory requirement of ${title}.`,
    
    average: complexityExplanation?.space?.average || `In the average case, ${title} uses memory based on typical execution. This can include temporary variables, recursion stack space, helper arrays, queues, maps, or other supporting structures. Average-case space complexity explains the normal memory behavior of ${title}.`,
    
    worst: complexityExplanation?.space?.worst || `In the worst case, ${title} may require the maximum amount of additional memory. This can happen when recursion becomes deep, many elements are stored, or auxiliary data structures grow with input size. Worst-case space complexity is useful for checking whether ${title} fits memory limits.`
  }
};

const defaultComplexitySummary = {
  performance:
    complexitySummary?.performance ||
    `${title} should be analyzed by looking at how its performance changes as the input size grows. The best case shows the most favorable situation, but it is usually not enough to judge the algorithm completely. The average case gives a more practical idea of how the algorithm behaves for normal inputs. The worst case is especially important because it describes the maximum amount of work the algorithm may perform.

In real software development and coding interviews, the worst-case complexity is often used as the main performance guarantee. If the worst-case complexity is acceptable for the given input constraints, the algorithm is usually considered safe to use. However, if the worst case grows too quickly, the algorithm may fail for large inputs even if it works well for small examples.`,

  tradeoff:
    complexitySummary?.tradeoff ||
    `Time complexity and space complexity should always be studied together. Some algorithms reduce running time by using extra memory, while others save memory but take more time. This is called a time-space trade-off. A good algorithm is not always the one with the lowest time complexity only; it should also use memory efficiently based on the problem requirements.

For small inputs, the difference between complexities may not be clearly visible. But as input size increases, algorithms with better growth rates become much more important. Choosing the right approach depends on input size, memory limits, expected performance, and whether the solution needs to be optimized for speed, memory, or simplicity.`,

  interview:
    complexitySummary?.interview ||
    `In interviews, complexity analysis is not just about saying Big O notation. You should explain why the time complexity occurs, why extra memory is needed, and how best, average, and worst cases differ. Interviewers usually expect candidates to connect the algorithm's steps with its complexity.

A strong explanation should mention the main operations, loops, recursion depth, data structures used, and how many times elements are processed. Being able to justify complexity clearly shows that you understand the algorithm deeply instead of memorizing it. This skill is very important for solving DSA problems, comparing approaches, and writing scalable code.`
};
  return (
    <div className="min-h-screen flex flex-col bg-background text-zinc-200 font-sans">
      <SEO
  title={`${title} Theory, Complexity & Interview Questions - DSA Visualizer`}
  description={`${description} Learn ${title} with step-by-step explanation, code examples, complexity analysis, visualizer, and interview questions.`}
  keywords={`${title}, ${title} theory, ${title} algorithm, DSA simulator, DSA visualizer, data structures and algorithms, coding interview questions`}
  url={`https://dsasimulator.com/${mappedTopicId}-theory`}
/>
      
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6 border-b border-white/10 pb-8">
            <div>
              <Link to="/" className="inline-flex items-center text-sm text-teal-400 hover:text-teal-300 transition-colors mb-4 font-medium">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
              </Link>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">{title}</h1>
              <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed">{description}</p>
            </div>
            {visualizerRoute && (
              <Link to={visualizerRoute} className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] transition-all hover:-translate-y-1 shrink-0">
                <Play className="w-5 h-5 fill-current" /> Open Visualizer
              </Link>
            )}
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-10 bg-zinc-900/80 border border-white/10 p-1.5 rounded-xl backdrop-blur-sm">
              <TabsTrigger value="overview" className="rounded-lg text-zinc-400 data-[state=active]:bg-teal-500 data-[state=active]:text-teal-950 font-semibold transition-all">Overview</TabsTrigger>
              <TabsTrigger value="complexity" className="rounded-lg text-zinc-400 data-[state=active]:bg-teal-500 data-[state=active]:text-teal-950 font-semibold transition-all">Complexity</TabsTrigger>
              <TabsTrigger value="interview" className="rounded-lg text-zinc-400 data-[state=active]:bg-teal-500 data-[state=active]:text-teal-950 font-semibold transition-all">Interview</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-12">
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
  <h2 className="text-2xl font-bold text-white mb-4">
    What is {title}?
  </h2>
  <p className="text-zinc-400 leading-relaxed text-lg">
    {defaultTopicIntroduction}
  </p>
</section>
              <section>
                <h2 className="text-2xl font-bold text-white mb-6">Algorithm</h2>
                <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-6">
                  <ol className="space-y-3">
                    {pointsToRender.map((point, idx) => (
                      <li key={idx} className="text-zinc-300 leading-relaxed">
                        <span className="text-teal-400 font-semibold">Step {idx + 1}:</span> {point}
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {stepByStep.length > 0 && (
                <section>
                   <h2 className="text-2xl font-bold text-white mb-6">Step-by-Step Visual Explanation</h2>
                   <div className="space-y-4">
                      {stepByStep.map((step, idx) => (
                         <div key={idx} className="p-6 rounded-2xl bg-zinc-900/40 border border-white/10 shadow-sm">
                            <h3 className="text-lg font-bold text-teal-400 mb-2">Step {idx + 1}: {step.title}</h3>
                            <p className="text-zinc-400 mb-4">{step.description}</p>
                            <div className="font-mono text-sm bg-zinc-950 border border-white/5 p-4 rounded-xl text-teal-100 shadow-inner whitespace-pre-wrap">
                              {step.visual}
                            </div>
                         </div>
                      ))}
                   </div>
                </section>
              )}

              <section>
                 <h2 className="text-2xl font-bold text-white mb-6">Code Implementations</h2>
                 <Tabs defaultValue="cpp" className="w-full">
                    <TabsList className="bg-zinc-900/80 border border-white/10 rounded-lg p-1 mb-4">
                       <TabsTrigger value="cpp" className="rounded-md data-[state=active]:bg-zinc-700 data-[state=active]:text-white">C++</TabsTrigger>
                       <TabsTrigger value="java" className="rounded-md data-[state=active]:bg-zinc-700 data-[state=active]:text-white">Java</TabsTrigger>
                       <TabsTrigger value="python" className="rounded-md data-[state=active]:bg-zinc-700 data-[state=active]:text-white">Python</TabsTrigger>
                       <TabsTrigger value="c" className="rounded-md data-[state=active]:bg-zinc-700 data-[state=active]:text-white">C</TabsTrigger>
                    </TabsList>
                    {Object.entries(codeImplementations).map(([lang, code]) => (
                      <TabsContent key={lang} value={lang} className="mt-0">
                        <div className="relative">
                          <button onClick={() => handleCopy(code, lang)} className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition">
                            {copiedLang === lang ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-white" />}
                          </button>
                          <pre className="p-6 rounded-2xl bg-[#0d1117] border border-white/10 shadow-inner overflow-x-auto">
                            <code className="text-white font-mono text-sm leading-relaxed">{code}</code>
                          </pre>
                        </div>
                      </TabsContent>
                    ))}
                 </Tabs>
              </section>
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
  <h2 className="text-2xl font-bold text-white mb-6">
    Practical Learning Guide for {title}
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="p-5 rounded-xl bg-zinc-950/50 border border-white/10">
      <h3 className="text-lg font-semibold text-teal-400 mb-3">Real World Applications</h3>
      <ul className="list-disc list-inside text-zinc-400 space-y-2">
        {defaultRealWorldApplications.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>

    <div className="p-5 rounded-xl bg-zinc-950/50 border border-white/10">
      <h3 className="text-lg font-semibold text-teal-400 mb-3">When To Use</h3>
      <ul className="list-disc list-inside text-zinc-400 space-y-2">
        {defaultWhenToUse.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>

    <div className="p-5 rounded-xl bg-zinc-950/50 border border-white/10">
      <h3 className="text-lg font-semibold text-teal-400 mb-3">When Not To Use</h3>
      <ul className="list-disc list-inside text-zinc-400 space-y-2">
        {defaultWhenNotToUse.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>

    <div className="p-5 rounded-xl bg-zinc-950/50 border border-white/10">
      <h3 className="text-lg font-semibold text-teal-400 mb-3">Common Mistakes</h3>
      <ul className="list-disc list-inside text-zinc-400 space-y-2">
        {defaultCommonMistakes.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>

    <div className="p-5 rounded-xl bg-zinc-950/50 border border-white/10">
      <h3 className="text-lg font-semibold text-teal-400 mb-3">Interview Tips</h3>
      <ul className="list-disc list-inside text-zinc-400 space-y-2">
        {defaultInterviewTips.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>

    <div className="p-5 rounded-xl bg-zinc-950/50 border border-white/10">
      <h3 className="text-lg font-semibold text-teal-400 mb-3">Related Topics</h3>
      <div className="flex flex-wrap gap-2">
        {defaultRelatedTopics.map((item, index) => (
  <Link
    key={index}
    to={item.path}
    className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 text-sm hover:bg-teal-500/20 transition"
  >
    {item.title}
  </Link>
))}
      </div>
    </div>
  </div>
</section>
<section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
  <h2 className="text-2xl font-bold text-white mb-6">
    Advantages of {title}
  </h2>
  <ul className="list-disc list-inside text-zinc-400 space-y-2">
    {defaultAdvantages.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
</section>

<section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
  <h2 className="text-2xl font-bold text-white mb-6">
    Disadvantages of {title}
  </h2>
  <ul className="list-disc list-inside text-zinc-400 space-y-2">
    {defaultDisadvantages.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
</section>

<section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
  <h2 className="text-2xl font-bold text-white mb-6">
    Frequently Asked Questions
  </h2>

  <Accordion type="single" collapsible className="w-full space-y-4">
    {defaultFaqs.map((faq, index) => (
      <AccordionItem
        key={index}
        value={`faq-${index}`}
        className="bg-zinc-950/50 border border-white/10 rounded-xl px-4"
      >
        <AccordionTrigger className="text-white hover:no-underline">
          {faq.question}
        </AccordionTrigger>
        <AccordionContent className="text-zinc-400 leading-relaxed">
          {faq.answer}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
</section>
            </TabsContent>
            
            <TabsContent value="complexity" className="space-y-8">
            <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm mb-8">
  <h2 className="text-2xl font-bold mb-6 text-white">
    Understanding Time Complexity
  </h2>

  <div className="space-y-6">
    <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
      <h3 className="text-xl font-bold text-emerald-400 mb-3">
        What is Time Complexity?
      </h3>
      <p className="text-zinc-400 leading-8">
        Time complexity explains how the running time of an algorithm changes when the input size increases. It does not measure the exact time in seconds because actual execution time depends on the computer, programming language, compiler, and system conditions. Instead, time complexity focuses on the number of operations performed by an algorithm as the input grows. This helps students and developers understand whether an algorithm will remain efficient for small, medium, and large inputs.
      </p>
    </div>

    <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20">
      <h3 className="text-xl font-bold text-yellow-400 mb-3">
        Why Do We Use Big O Notation?
      </h3>
      <p className="text-zinc-400 leading-8">
        Big O notation is used to describe the growth rate of an algorithm in a simple and machine-independent way. Instead of focusing on exact operation counts, Big O shows how quickly the work increases as input size becomes large. This makes it easier to compare different algorithms and choose the most efficient solution. For example, an O(n) algorithm usually scales better than an O(n²) algorithm when the input becomes large.
      </p>
    </div>

    <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
      <h3 className="text-xl font-bold text-red-400 mb-3">
        Why Do We Analyze Best, Average, and Worst Cases?
      </h3>
      <p className="text-zinc-400 leading-8">
        Algorithms do not always perform the same way for every input. The best case explains the minimum amount of work required when the input is favorable. The average case explains the expected behavior for normal inputs. The worst case explains the maximum amount of work the algorithm may need. Studying all three cases gives a complete understanding of performance and helps developers predict how reliable an algorithm will be in real applications and coding interviews.
      </p>
    </div>
  </div>
</section>
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-6 text-white">Time Complexity</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-zinc-300">
                        <th className="py-4 px-4 font-semibold">Operation</th>
                        <th className="py-4 px-4 font-semibold">Best Case</th>
                        <th className="py-4 px-4 font-semibold">Average Case</th>
                        <th className="py-4 px-4 font-semibold">Worst Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      {timeComplexityData?.map((row, idx) => (
                        <tr key={idx} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                          <td className="py-4 px-4 font-medium text-zinc-200">{row.operation}</td>
                          <td className="py-4 px-4 font-mono text-sm text-emerald-400">{row.best}</td>
                          <td className="py-4 px-4 font-mono text-sm text-yellow-400">{row.average}</td>
                          <td className="py-4 px-4 font-mono text-sm text-red-400">{row.worst}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
    <h3 className="text-xl font-bold text-emerald-400 mb-3">
      Why Best Case Time?
    </h3>
    <p className="text-zinc-400 leading-relaxed">
      {defaultComplexityExplanation.time.best}
    </p>
  </div>

  <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20">
    <h3 className="text-xl font-bold text-yellow-400 mb-3">
      Why Average Case Time?
    </h3>
    <p className="text-zinc-400 leading-relaxed">
      {defaultComplexityExplanation.time.average}
    </p>
  </div>

  <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
    <h3 className="text-xl font-bold text-red-400 mb-3">
      Why Worst Case Time?
    </h3>
    <p className="text-zinc-400 leading-relaxed">
      {defaultComplexityExplanation.time.worst}
    </p>
  </div>
</section>
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm mb-8">
  <h2 className="text-2xl font-bold mb-6 text-white">
    Understanding Space Complexity
  </h2>

  <div className="space-y-6">
    <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
      <h3 className="text-xl font-bold text-emerald-400 mb-3">
        What is Space Complexity?
      </h3>
      <p className="text-zinc-400 leading-8">
        Space complexity explains how much extra memory an algorithm requires while solving a problem. This extra memory can include variables, arrays, hash maps, queues, stacks, recursion call stack, temporary buffers, and result-building structures. Like time complexity, space complexity is usually expressed using Big O notation so that we can understand how memory usage grows as input size increases.
      </p>
    </div>

    <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20">
      <h3 className="text-xl font-bold text-yellow-400 mb-3">
        Why Is Memory Analysis Important?
      </h3>
      <p className="text-zinc-400 leading-8">
        Memory analysis is important because an algorithm may be fast but still inefficient if it uses too much memory. In large-scale applications, competitive programming, mobile apps, and embedded systems, memory limits can directly affect whether a solution works or fails. Understanding space complexity helps developers choose solutions that are not only fast but also memory-efficient and scalable.
      </p>
    </div>

    <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
      <h3 className="text-xl font-bold text-red-400 mb-3">
        What Counts as Extra Space?
      </h3>
      <p className="text-zinc-400 leading-8">
        Extra space means memory used in addition to the input data. For example, a few variables usually count as O(1) space, while an extra array of size n counts as O(n) space. Recursion also uses memory because every recursive call is stored in the call stack. Data structures like visited arrays, hash sets, priority queues, and dynamic programming tables can significantly increase space complexity depending on the algorithm.
      </p>
    </div>
  </div>
</section>
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-6 text-white">Space Complexity</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                    <div className="text-sm font-medium text-emerald-400 mb-2">Best Case</div>
                    <div className="text-3xl font-mono font-bold text-emerald-300">{spaceComplexityData?.best || 'O(1)'}</div>
                  </div>
                  <div className="p-6 rounded-xl border border-yellow-500/20 bg-yellow-500/5">
                    <div className="text-sm font-medium text-yellow-400 mb-2">Average Case</div>
                    <div className="text-3xl font-mono font-bold text-yellow-300">{spaceComplexityData?.average || 'O(1)'}</div>
                  </div>
                  <div className="p-6 rounded-xl border border-red-500/20 bg-red-500/5">
                    <div className="text-sm font-medium text-red-400 mb-2">Worst Case</div>
                    <div className="text-3xl font-mono font-bold text-red-300">{spaceComplexityData?.worst || 'O(1)'}</div>
                  </div>
                </div>
              </section>
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
    <h3 className="text-xl font-bold text-emerald-400 mb-3">
      Why Best Case Space?
    </h3>
    <p className="text-zinc-400 leading-relaxed">
      {defaultComplexityExplanation.space.best}
    </p>
  </div>

  <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20">
    <h3 className="text-xl font-bold text-yellow-400 mb-3">
      Why Average Case Space?
    </h3>
    <p className="text-zinc-400 leading-relaxed">
      {defaultComplexityExplanation.space.average}
    </p>
  </div>

  <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
    <h3 className="text-xl font-bold text-red-400 mb-3">
      Why Worst Case Space?
    </h3>
    <p className="text-zinc-400 leading-relaxed">
      {defaultComplexityExplanation.space.worst}
    </p>
  </div>
</section>
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-6 text-white">Big O Complexity Chart</h2>
                <ComplexityGraph data={activeGraphData} />
              </section>
              <section className="bg-zinc-900/40 border border-white/10 rounded-2xl p-8 shadow-sm">
  <h2 className="text-2xl font-bold mb-6 text-white">
    Complexity Analysis Summary
  </h2>

  <div className="space-y-6">
    <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
      <h3 className="text-xl font-bold text-emerald-400 mb-3">
        Overall Performance
      </h3>
      <p className="text-zinc-400 leading-8 whitespace-pre-line">
        {defaultComplexitySummary.performance}
      </p>
    </div>

    <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20">
      <h3 className="text-xl font-bold text-yellow-400 mb-3">
        Time and Space Trade-Off
      </h3>
      <p className="text-zinc-400 leading-8 whitespace-pre-line">
        {defaultComplexitySummary.tradeoff}
      </p>
    </div>

    <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
      <h3 className="text-xl font-bold text-red-400 mb-3">
        Interview Importance
      </h3>
      <p className="text-zinc-400 leading-8 whitespace-pre-line">
        {defaultComplexitySummary.interview}
      </p>
    </div>
  </div>
</section>
            </TabsContent>

            <TabsContent value="interview" className="space-y-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white">Top Coding Interview Questions</h2>
                <Badge variant="outline" className="border-teal-500/50 text-teal-400 bg-teal-500/10 px-4 py-1.5 text-sm font-semibold rounded-full">
                  {activeQuestions?.length || 0} Questions
                </Badge>
              </div>
              
              <Accordion type="single" collapsible className="w-full space-y-4">
                {activeQuestions?.map((q, idx) => (
                  <AccordionItem key={q.id || idx} value={`item-${idx}`} className="bg-zinc-900/60 border border-white/10 rounded-2xl overflow-hidden px-2 shadow-sm">
                    <AccordionTrigger className="hover:no-underline py-5 px-4 data-[state=open]:border-b border-white/5">
                      <div className="flex items-center gap-4 w-full text-left">
                        <Badge className={`shrink-0 ${
                          q.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400' :
                          q.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>{q.difficulty}</Badge>
                        <span className="font-semibold text-lg text-zinc-200">{q.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 space-y-8 bg-zinc-900/30">
                       <div>
                          <h4 className="text-white font-semibold mb-2">Problem Statement</h4>
                          <p className="text-zinc-400 leading-relaxed text-base">{q.problemStatement}</p>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <h4 className="text-white font-semibold mb-2">Constraints</h4>
                            <pre className="bg-zinc-950 p-4 rounded-xl border border-white/5 text-teal-200/80 font-mono text-sm whitespace-pre-wrap">{q.constraints}</pre>
                         </div>
                         <div>
                            <h4 className="text-white font-semibold mb-2">Complexity Target</h4>
                            <div className="flex gap-4">
                               <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 flex-1">
                                 <div className="text-xs text-zinc-500 mb-1">Time</div>
                                 <div className="text-teal-400 font-mono font-bold">{q.timeComplexity}</div>
                               </div>
                               <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 flex-1">
                                 <div className="text-xs text-zinc-500 mb-1">Space</div>
                                 <div className="text-teal-400 font-mono font-bold">{q.spaceComplexity}</div>
                               </div>
                            </div>
                         </div>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="bg-zinc-950/50 p-5 rounded-xl border border-white/5">
                            <h5 className="text-teal-400 font-semibold mb-2 text-sm uppercase tracking-wider">Example 1</h5>
                            <div className="space-y-2 text-sm">
                              <div><span className="text-zinc-500">Input:</span> <span className="text-zinc-300 font-mono">{q.sampleInput1}</span></div>
                              <div><span className="text-zinc-500">Output:</span> <span className="text-zinc-300 font-mono">{q.sampleOutput1}</span></div>
                            </div>
                         </div>
                         {q.sampleInput2 && (
                         <div className="bg-zinc-950/50 p-5 rounded-xl border border-white/5">
                            <h5 className="text-teal-400 font-semibold mb-2 text-sm uppercase tracking-wider">Example 2</h5>
                            <div className="space-y-2 text-sm">
                              <div><span className="text-zinc-500">Input:</span> <span className="text-zinc-300 font-mono">{q.sampleInput2}</span></div>
                              <div><span className="text-zinc-500">Output:</span> <span className="text-zinc-300 font-mono">{q.sampleOutput2}</span></div>
                            </div>
                         </div>
                         )}
                       </div>
                       <div>
                          <h4 className="text-white font-semibold mb-2">Hints & Approach</h4>
                          <ul className="list-disc list-inside text-zinc-400 space-y-1 ml-4 mb-4">
                            {q.hints?.map((hint, i) => <li key={i}>{hint}</li>)}
                          </ul>
                          <div className="bg-teal-500/5 border border-teal-500/20 p-4 rounded-xl text-teal-100/80 text-sm leading-relaxed">
                            <span className="font-semibold text-teal-400 mr-2">Expected Approach:</span>
                            {q.expectedApproach}
                          </div>
                       </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </Tabs>
          
          <TopicNavigation currentTopicId={mappedTopicId} isTheory={true} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TheoryPageTemplate;