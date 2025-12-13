import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FlashcardViewer } from './FlashcardViewer';
import { PracticeProblemsViewer } from './PracticeProblemsViewer';
import JSON5 from 'json5';

interface Props {
    content: string | null;
    materialType: string;
}

export function OutputViewer({ content, materialType }: Props) {
    if (!content) return null;

    let renderedContent;

    if (materialType === 'flashcards') {
        try {
            // Clean up potential markdown code blocks if the AI wrapped the JSON
            const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
            const parsed = JSON5.parse(cleanContent);

            if (parsed.flashcards && Array.isArray(parsed.flashcards)) {
                renderedContent = <FlashcardViewer cards={parsed.flashcards} />;
            } else {
                // Fallback if structure isn't as expected
                console.warn('Unexpected flashcard JSON structure:', parsed);
                renderedContent = (
                    <div className="bg-red-900/20 border border-red-900/50 p-4 rounded-lg text-red-200">
                        <p className="font-semibold">Error parsing flashcards structure.</p>
                        <pre className="mt-2 text-xs overflow-auto">{JSON.stringify(parsed, null, 2)}</pre>
                    </div>
                );
            }
        } catch (e: any) {
            console.error('Failed to parse flashcard JSON:', e);
            renderedContent = (
                <div className="space-y-4">
                    <div className="bg-yellow-900/20 border border-yellow-900/50 p-4 rounded-lg text-yellow-200 text-sm">
                        <p className="font-bold">Could not render interactive flashcards.</p>
                        <p>Error: {e.message}</p>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 max-h-[600px] overflow-auto prose prose-invert max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                    </div>
                </div>
            );
        }
    } else if (materialType === 'practice_problems') {
        try {
            // Parse Markdown format instead of JSON
            const problems = [];
            const problemBlocks = content.split('---PROBLEM---').filter(block => block.trim());

            for (const block of problemBlocks) {
                const lines = block.trim().split('\n');
                let question = '';
                let solution = '';
                let inSolution = false;

                for (const line of lines) {
                    if (line.startsWith('## Problem')) {
                        // Skip the header
                        continue;
                    } else if (line.startsWith('### Solution')) {
                        inSolution = true;
                        continue;
                    }

                    if (inSolution) {
                        solution += line + '\n';
                    } else if (line.trim()) {
                        question += line + '\n';
                    }
                }

                if (question.trim() && solution.trim()) {
                    problems.push({
                        question: question.trim(),
                        solution: solution.trim()
                    });
                }
            }

            if (problems.length > 0) {
                renderedContent = <PracticeProblemsViewer problems={problems} />;
            } else {
                renderedContent = (
                    <div className="bg-red-900/20 border border-red-900/50 p-4 rounded-lg text-red-200">
                        <p className="font-semibold">No practice problems found in the response.</p>
                        <pre className="mt-2 text-xs overflow-auto">{content.substring(0, 500)}...</pre>
                    </div>
                );
            }
        } catch (e: any) {
            console.error('Failed to parse practice problems:', e);
            renderedContent = (
                <div className="space-y-4">
                    <div className="bg-yellow-900/20 border border-yellow-900/50 p-4 rounded-lg text-yellow-200 text-sm">
                        <p className="font-bold">Could not parse practice problems.</p>
                        <p>Error: {e.message}</p>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 max-h-[600px] overflow-auto prose prose-invert max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                    </div>
                </div>
            );
        }
    } else {
        renderedContent = (
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 max-h-[600px] overflow-auto prose prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
        );
    }

    return (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-semibold text-slate-100 mb-4">Generated Materials</h2>
            {renderedContent}
        </div>
    );
}
