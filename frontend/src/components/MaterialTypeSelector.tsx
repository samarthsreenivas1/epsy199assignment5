interface Props {
    value: string;
    onChange: (value: string) => void;
}

export function MaterialTypeSelector({ value, onChange }: Props) {
    return (
        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Material type</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            >
                <option value="flashcards">Flashcards</option>
                <option value="summary">Chapter summary</option>
                <option value="practice_problems">Practice problems</option>
            </select>
        </div>
    );
}
