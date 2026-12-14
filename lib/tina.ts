import { tinaField } from "tinacms/dist/react";

/**
 * Marks an element as click-to-edit in the admin's live preview: clicking it opens its field.
 * On the public site the attribute is inert (Tina only reads it inside /admin).
 */
export function editable(object: unknown, property?: string, index?: number): string | undefined {
  type Target = Parameters<typeof tinaField>[0];
  return (tinaField as (o: Target, p?: string, i?: number) => string)(object as Target, property, index) || undefined;
}
