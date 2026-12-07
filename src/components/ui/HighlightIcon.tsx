import type { HighlightIcon } from "@/data/content";
import { BrushIcon, ClockIcon, HeartIcon, ShieldIcon, SparkleIcon } from "@/components/ui/Icons";

const map: Record<HighlightIcon, typeof HeartIcon> = {
  heart: HeartIcon,
  shield: ShieldIcon,
  sparkle: SparkleIcon,
  brush: BrushIcon,
  clock: ClockIcon,
};

export function HighlightIconView({ icon }: { icon: HighlightIcon }) {
  const Icon = map[icon];
  return <Icon />;
}
