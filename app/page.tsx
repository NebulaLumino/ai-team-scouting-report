"use client";
import { useState } from "react";

export default function TeamScoutingReportPage() {
  const [sport, setSport] = useState("");
  const [opponentTeam, setOpponentTeam] = useState("");
  const [gameFootage, setGameFootage] = useState("");
  const [yourStrengths, setYourStrengths] = useState("");
  const [gameFormat, setGameFormat] = useState("");
  const [tacticalFocus, setTacticalFocus] = useState("");
  const [formation, setFormation] = useState("");
  const [setPieceImportance, setSetPieceImportance] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sport, opponentTeam, gameFootage, yourStrengths, gameFormat, tacticalFocus, formation, setPieceImportance }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(188, 70%, 45%)" }}>
            AI Sports Team Scouting Report Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate comprehensive opponent scouting reports with tactical breakdowns, key player profiles, and game plan suggestions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sport *</label>
              <input type="text" required value={sport} onChange={(e) => setSport(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="e.g. Soccer, basketball, American football..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Opponent Team *</label>
              <input type="text" required value={opponentTeam} onChange={(e) => setOpponentTeam(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="e.g. Team name, rival club..." />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Recent Game Footage</label>
            <input type="text" value={gameFootage} onChange={(e) => setGameFootage(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="e.g. Last 3 matches, tournament footage, specific opponents..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Your Team Strengths</label>
            <textarea value={yourStrengths} onChange={(e) => setYourStrengths(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
              rows={2} placeholder="e.g. Strong aerial presence, fast transitions, organized defense, set piece advantage..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Game Format</label>
              <select value={gameFormat} onChange={(e) => setGameFormat(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors">
                <option value="">Select format...</option>
                <option>Standard league match</option>
                <option>Knockout/Elimination</option>
                <option>Two-legged tie</option>
                <option>Tournament/group stage</option>
                <option>Playoff format</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tactical Focus</label>
              <select value={tacticalFocus} onChange={(e) => setTacticalFocus(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors">
                <option value="">Select focus...</option>
                <option>Balanced (attack + defense)</option>
                <option>Defensive solidity first</option>
                <option>High pressing / aggressive</option>
                <option>Counter-attack focused</option>
                <option>Possession-based</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Formation / System</label>
              <input type="text" value={formation} onChange={(e) => setFormation(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="e.g. 4-3-3, 3-5-2, man-to-man, zone defense..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Set Piece Importance</label>
              <select value={setPieceImportance} onChange={(e) => setSetPieceImportance(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors">
                <option value="">Select importance...</option>
                <option>Low (open play focus)</option>
                <option>Standard (utilize set pieces)</option>
                <option>High (key strategic weapon)</option>
                <option>Critical (must exploit)</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-gray-900 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(188, 70%, 40%)" }}>
            {loading ? "Generating Scouting Report..." : "Generate Scouting Report"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Scouting Report: {opponentTeam}</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Scouting reports are for coaching and strategic planning purposes. Supplement with direct video analysis and live observation where possible.
        </p>
      </div>
    </div>
  );
}
