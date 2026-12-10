import type { Metadata } from "next";
import ProjectsView from "@/components/views/ProjectsView";

export const metadata: Metadata = {
  title: "Nos projets",
  description: "Découvrez les projets de Reborn : identités visuelles, stratégies de marque, naming et expériences digitales pour startups, restaurants, clubs sportifs, hôtels et marques de mode.",
  alternates: { canonical: "/projets/" },
};

export default function Page() {
  return <ProjectsView />;
}
