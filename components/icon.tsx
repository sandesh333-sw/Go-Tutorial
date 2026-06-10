import {
  icons,
  HelpCircle,
  type LucideProps,
} from "lucide-react";

interface IconProps extends LucideProps {
  name: string;
}

/**
 * Renders a Lucide icon by its PascalCase name (as stored in our data files).
 * Falls back to a help icon if the name is unknown.
 */
export function Icon({ name, ...props }: IconProps) {
  const LucideIcon = (icons as Record<string, React.ComponentType<LucideProps>>)[
    name
  ];
  if (!LucideIcon) return <HelpCircle {...props} />;
  return <LucideIcon {...props} />;
}
