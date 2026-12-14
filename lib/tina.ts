/*
 * Tiny helpers so the public site never loads Tina's code.
 * Tina itself (useTina) is only loaded inside the admin preview – see lib/live.tsx.
 */

type WithSource = { _content_source?: { queryId: string; path: (string | number)[] } };

/**
 * Marks an element as click-to-edit in the admin's live preview: clicking it opens its field.
 * Same output as Tina's `tinaField()`. On the public site the data carries no Tina metadata,
 * so nothing is rendered.
 */
export function editable(object: unknown, property?: string, index?: number): string | undefined {
  const source = (object as WithSource | null | undefined)?._content_source;
  if (!source) return undefined;
  const path = [...source.path, ...(property ? [property] : []), ...(typeof index === "number" ? [index] : [])];
  return `${source.queryId}---${path.join(".")}`;
}
