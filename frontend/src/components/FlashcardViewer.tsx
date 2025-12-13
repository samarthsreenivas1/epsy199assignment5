import { useState, useEffect } from 'react';

interface Flashcard {
    question: string;
    answer: string;
}

interface Props {
    cards: Flashcard[];
}

export function FlashcardViewer({ cards: initialCards }: Props) {
    const [cards, setCards] = useState<Flashcard[]>(initialCards);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    // Reset state when initialCards change
    useEffect(() => {
        setCards(initialCards);
        setCurrentIndex(0);
        setIsFlipped(false);
    }, [initialCards]);

    const handleNext = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % cards.length);
        }, 150);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
        }, 150);
    };

    const handleShuffle = () => {
        setIsFlipped(false);
        setTimeout(() => {
            const shuffled = [...cards].sort(() => Math.random() - 0.5);
            setCards(shuffled);
            setCurrentIndex(0);
        }, 150);
    };

    const currentCard = cards[currentIndex];

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex justify-between items-center text-slate-400 text-sm">
                <span>Card {currentIndex + 1} of {cards.length}</span>
                <button
                    onClick={handleShuffle}
                    className="flex items-center gap-2 hover:text-blue-400 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Shuffle
                </button>
            </div>

            <div
                className="relative h-80 w-full perspective-1000 cursor-pointer group"
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <div className={`relative w-full h-full transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                    {/* Front */}
                    <div className="absolute w-full h-full backface-hidden bg-slate-800 border-2 border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xl group-hover:border-blue-500/50 transition-colors">
                        <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-4 font-semibold">Question</h3>
                        <div className="text-xl md:text-2xl font-medium text-slate-100 overflow-y-auto max-h-full">
                            {currentCard.question}
                        </div>
                        <div className="absolute bottom-4 text-slate-500 text-xs">Click to flip</div>
                    </div>

                    {/* Back */}
                    <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-slate-900 border-2 border-blue-900/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-xl">
                        <h3 className="text-blue-400 text-sm uppercase tracking-wider mb-4 font-semibold">Answer</h3>
                        <div className="text-lg md:text-xl text-slate-200 overflow-y-auto max-h-full">
                            {currentCard.answer}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-center gap-4">
                <button
                    onClick={handlePrev}
                    className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700"
                    aria-label="Previous card"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={handleNext}
                    className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors border border-slate-700"
                    aria-label="Next card"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
