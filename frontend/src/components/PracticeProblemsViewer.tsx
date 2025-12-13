import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface Problem {
    question: string;
    solution: string;
    problem_id?: string;
}

interface Props {
    problems: Problem[];
}

export function PracticeProblemsViewer({ problems }: Props) {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const toggleSolution = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            {problems.map((problem, index) => (
                <div
                    key={index}
                    className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg"
                >
                    {/* Problem */}
                    <div className="p-6">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
                                {index + 1}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-slate-100 mb-3">Problem</h3>
                                <div className="prose prose-invert max-w-none text-slate-200">
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm, remarkMath]}
                                        rehypePlugins={[rehypeKatex]}
                                    >
                                        {problem.question}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Show Solution Button */}
                    <div className="px-6 pb-4">
                        <button
                            onClick={() => toggleSolution(index)}
                            className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-semibold transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                        >
                            {expandedIndex === index ? (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                    </svg>
                                    Hide Solution
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Show Solution
                                </>
                            )}
                        </button>
                    </div>

                    {/* Solution (Expandable) */}
                    {expandedIndex === index && (
                        <div className="border-t border-slate-700 bg-slate-900/50 p-6 animate-in slide-in-from-top-2 fade-in duration-300">
                            <h3 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Solution
                            </h3>
                            <div className="prose prose-invert max-w-none text-slate-200">
                                <ReactMarkdown
                                    remarkPlugins={[remarkGfm, remarkMath]}
                                    rehypePlugins={[rehypeKatex]}
                                >
                                    {problem.solution}
                                </ReactMarkdown>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
