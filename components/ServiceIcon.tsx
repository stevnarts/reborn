import { Compass, PenTool, Type, Palette, Monitor, Megaphone } from "lucide-react";
import type { ServiceIcon as SI } from "@/lib/services";

const map = { compass: Compass, pen: PenTool, type: Type, palette: Palette, monitor: Monitor, megaphone: Megaphone };

export default function ServiceIcon({ name, className = "size-6" }: { name: SI; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} strokeWidth={1.5} />;
}
