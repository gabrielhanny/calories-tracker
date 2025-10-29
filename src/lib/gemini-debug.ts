
export async function listModels() {
  const key = import.meta.env.VITE_GEMINI_API_KEY as string;
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
  const data = await res.json();
  console.log("AVAILABLE MODELS RAW:", data);


  const rows = (data.models ?? []).map((m: any) => ({
    name: m.name, 
    methods: m.supportedGenerationMethods
  }));
  console.table(rows);
}
