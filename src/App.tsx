import { useState } from "react";
import ImagePredictor from "./components/ImagePredictor";
import EntriesList from "./components/EntriesList";
import { db } from "./lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type Pred = { food:string; portion?:string; calories:number };

export default function App() {
  const [pred, setPred] = useState<Pred|null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  async function saveEntry() {
    if (!pred) return;
    const today = new Date().toISOString().slice(0,10);
    await addDoc(collection(db,"entries"), {
      ...pred, date: today, sessionId: "demo", createdAt: serverTimestamp()
    });
    setPred(null);
    setRefreshKey(k => k + 1);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl p-6 space-y-6">
        <header>
          <h1 className="text-2xl font-bold">AI Calorie Tracker (Vision)</h1>
          <p className="text-sm text-gray-600">Upload a meal photo → AI predicts → Save & track.</p>
        </header>

        <ImagePredictor onDone={setPred} />

        {pred && (
          <div className="rounded border bg-white p-4 space-y-1">
            <div><b>Food:</b> {pred.food}</div>
            <div><b>Portion:</b> {pred.portion ?? "-"}</div>
            <div><b>Calories:</b> {pred.calories} kcal</div>
            <button onClick={saveEntry}
                    className="mt-2 rounded bg-blue-600 px-3 py-2 text-white">
              Save
            </button>
          </div>
        )}

        <EntriesList refreshKey={refreshKey} />
      </div>
    </div>
  );
}

