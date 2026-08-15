import {
  BookOpen,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Scale,
  type LucideIcon,
} from "lucide-react";

const wingIcons: Record<string, LucideIcon> = {
  "research-technology": FlaskConical,
  "education-workforce-professional-development": GraduationCap,
  "industry-innovation-commercialization": Lightbulb,
  "policy-standards-international-affairs": Scale,
  "knowledge-events-ecosystem": BookOpen,
};

export function WingIcon({ wingId, className }: { wingId: string; className?: string }) {
  const Icon = wingIcons[wingId] ?? FlaskConical;
  return <Icon className={className} aria-hidden="true" />;
}
