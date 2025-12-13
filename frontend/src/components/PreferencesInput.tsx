interface Props {
    value: string;
    onChange: (value: string) => void;
}

export function PreferencesInput({ value, onChange }: Props) {
    return (
        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
                Preferences / constraints
            </label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                rows={4}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder='Examples: "Only use chapters 2–4", "focus on proofs", "high school level"'
            />
        </div>
    );
}
