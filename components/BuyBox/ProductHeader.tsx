export interface ProductHeaderProps {
  title?: string;
  subtitle?: string;
}

/** Product title + optional subtitle. Renders nothing when both are missing. */
export default function ProductHeader({ title, subtitle }: ProductHeaderProps) {
  if (!title && !subtitle) return null;

  return (
    <header className="text-start">
      {title ? (
        <h2 className="text-xl font-semibold leading-tight text-gray-900 sm:text-2xl">
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className="mt-1 text-sm leading-relaxed text-gray-500">{subtitle}</p>
      ) : null}
    </header>
  );
}
