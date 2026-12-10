import type { Metadata } from "next";
import AgencyView from "@/components/views/AgencyView";

export const metadata: Metadata = {
  title: "L'agence",
  description: "L'histoire de Reborn, agence de branding à Paris : nos valeurs (audace, clarté, exigence, créativité), notre équipe et pourquoi nous choisir.",
  alternates: { canonical: "/agence/" },
};

export default function Page() {
  return <AgencyView />;
}
