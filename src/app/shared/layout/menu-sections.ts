export function visibleMenuSections<T extends { readonly id: string }>(
  sections: readonly T[],
  items: readonly { readonly section: string }[],
): readonly T[] {
  return sections.filter((section) => items.some((item) => item.section === section.id));
}
