export async function fileToBase64WithMime(file: File): Promise<{base64:string; mime:string}> {
  const buff = await file.arrayBuffer();
  const base64 = btoa(String.fromCharCode(...new Uint8Array(buff)));
  return { base64, mime: file.type || "image/jpeg" };
}
