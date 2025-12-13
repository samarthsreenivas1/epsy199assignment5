import { useState } from "react";
import { FileDropZone } from "./components/FileDropZone";
import { MaterialTypeSelector } from "./components/MaterialTypeSelector";
import { PreferencesInput } from "./components/PreferencesInput";
import { OutputViewer } from "./components/OutputViewer";

type MaterialType = "flashcards" | "summary" | "practice_problems" | "custom";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [materialType, setMaterialType] = useState<MaterialType>("flashcards");
  const [preferences, setPreferences] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!file) {
      setError("Please upload a textbook PDF first.");
      return;
    }
    setError(null);
    setLoading(true);
    setOutput(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("material_type", materialType);
    formData.append("preferences", preferences);

    try {
      const res = await fetch("http://localhost:8000/generate-materials", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        throw new Error("Server error");
      }
      const data = await res.json();
      setOutput(data.content);
    } catch (err: any) {
      setError(err.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-6 font-sans selection:bg-blue-500/30">
      <div className="max-w-4xl mx-auto space-y-8 py-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AI Study Material Generator
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Upload a textbook PDF, choose what you want to create, and let the AI
            generate high-quality study materials for you.
          </p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-200">1. Upload Textbook</h2>
            <FileDropZone onFileSelected={setFile} />
            {file && (
              <div className="flex items-center gap-2 text-sm text-blue-400 bg-blue-950/30 p-3 rounded-lg border border-blue-900/50">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Selected: <span className="font-medium">{file.name}</span>
              </div>
            )}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-200">2. Select Type</h2>
              <MaterialTypeSelector
                value={materialType}
                onChange={(v) => setMaterialType(v as MaterialType)}
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-200">3. Customize</h2>
              <PreferencesInput value={preferences} onChange={setPreferences} />
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-lg shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Materials...
                </span>
              ) : (
                "Generate Study Materials"
              )}
            </button>
          </div>

          {error && (
            <div className="p-4 bg-red-950/30 border border-red-900/50 rounded-lg text-red-400 text-sm flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}
        </div>

        <OutputViewer content={output} materialType={materialType} />
      </div>
    </div>
  );
}

export default App;
