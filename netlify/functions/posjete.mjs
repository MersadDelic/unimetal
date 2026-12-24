import { getStore } from "@netlify/blobs";

// GET čita broj posjeta, POST ga povećava za 1
export default async (req) => {
  const store = getStore({ name: "posjete", consistency: "strong" });
  for (let i = 0; i < 5; i++) {
    const zapis = await store.getWithMetadata("ukupno", { type: "json" });
    const broj = zapis ? zapis.data : 0;
    if (req.method !== "POST") return Response.json({ broj });
    const uslov = zapis ? { onlyIfMatch: zapis.etag } : { onlyIfNew: true };
    const { modified } = await store.setJSON("ukupno", broj + 1, uslov);
    if (modified) return Response.json({ broj: broj + 1 });
  }
  return new Response("Pokušajte ponovo", { status: 503 });
};

export const config = { path: "/api/posjete" };
