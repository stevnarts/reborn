import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Démarrer un projet",
  description: "Parlez-nous de votre marque : stratégie, identité visuelle, naming, site web. Remplissez le formulaire, Reborn vous répond sous 48h. contact@reborn-agency.com",
  alternates: { canonical: "/demarrer-un-projet/" },
};

export default function Page() {
  return <ContactView />;
}
