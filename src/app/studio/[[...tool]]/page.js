import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

// The Studio is a fully client-rendered app (auth, editing UI) — no static
// prerendering or search indexing makes sense for it.
export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
