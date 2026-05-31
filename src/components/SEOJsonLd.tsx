interface SEOJsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown> | null> | null;
}

export function SEOJsonLd({ data }: SEOJsonLdProps) {
  if (!data) return null;
  const schemas = (Array.isArray(data) ? data : [data]).filter(
    (item): item is Record<string, unknown> => item !== null
  );
  if (schemas.length === 0) return null;
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
