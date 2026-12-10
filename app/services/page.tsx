import type { Metadata } from "next";
import ServicesView from "@/components/views/ServicesView";

export const metadata: Metadata = {
  title: "Nos services",
  description: "Stratégie de marque, identité visuelle, naming, direction artistique, site web et réseaux sociaux : les six expertises de Reborn et notre process en quatre étapes.",
  alternates: { canonical: "/services/" },
};

export default function Page() {
  return <ServicesView />;
}
