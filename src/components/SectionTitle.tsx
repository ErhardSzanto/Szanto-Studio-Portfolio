interface SectionTitleProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function SectionTitle({
  children,
  as: Tag = "h2",
  className = "",
}: SectionTitleProps) {
  return (
    <Tag
      className={`text-2xl font-semibold tracking-tight text-neutral-100 sm:text-3xl ${className}`}
    >
      {children}
    </Tag>
  );
}
