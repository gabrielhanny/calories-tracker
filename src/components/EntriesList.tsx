import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

type Entry = { food:string; portion?:string; calories:number; };

export default function EntriesList({ refreshKey }:{ refreshKey:number }) {
  const [items, setItems] = useState<Entry[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    (async () => {
      const today = new Date().toISOString().slice(0,10);
      const q = query(collection(db,"entries"),
        where("date","==",today),
        where("sessionId","==","demo"));
      const snap = await getDocs(q);
      const arr = snap.docs.map(d => d.data() as Entry);
      setItems(arr);
      setTotal(arr.reduce((s,x)=> s + (Number(x.calories)||0), 0));
    })();
  }, [refreshKey]);

  return (
    <div className="rounded border bg-white p-4">
      <h3 className="font-semibold mb-2">Today’s entries</h3>
      <ul className="space-y-1">
        {items.map((e,i)=>(
          <li key={i} className="flex justify-between">
            <span>{e.portion ? `${e.portion} `: ""}{e.food}</span>
            <span>{e.calories} kcal</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 font-bold">Total: {total} kcal</div>
    </div>
  );
}
