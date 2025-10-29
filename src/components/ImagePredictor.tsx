import { useState } from "react";
import { fileToBase64WithMime } from "../lib/file";
import type { CaloriePred } from "../lib/vision";
import { predictCaloriesFromImage } from "../lib/vision";

export default function ImagePredictor({ onDone }:{ onDone:(p:CaloriePred)=>void }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(ev: React.ChangeEvent<HTMLInputElement>) {
    const f = ev.target.files?.[0];
    if (!f) return;
    setError(null);
    setPreview(URL.createObjectURL(f));
    setLoading(true);
    try {
      const { base64, mime } = await fileToBase64WithMime(f);
      const pred = await predictCaloriesFromImage(base64, mime);
      onDone(pred);
    } catch (e:any) {
      console.error(e);
      setError(e?.message || "Prediction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded border bg-white p-4 space-y-3">
      <label className="block">
        <span className="font-medium">Upload meal photo</span>
        <input type="file" accept="image/*" onChange={handleFile}
               className="mt-2 block w-full rounded border p-2" />
      </label>
      {preview && <img src={preview} alt="preview" className="max-h-64 rounded border" />}
      {loading && <div className="text-sm text-gray-500">Predicting…</div>}
      {error && <div className="text-sm text-red-600">Error: {error}</div>}
    </div>
  );
}
