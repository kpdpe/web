import { PodCategory, PodProduct } from './store-pod-publishing';

export interface CategoryNode extends PodCategory { children: CategoryNode[]; }

export function normalizeCatalogText(value: string): string {
  return value.toLocaleLowerCase().replace(/t[\s-]*shirts?\b/g, 'tshirt')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function categoryMatches(category: PodCategory, query: string): boolean {
  const text = normalizeCatalogText(`${category.name} ${category.description} ${(category.search_keywords ?? []).join(' ')}`);
  return normalizeCatalogText(query).split(' ').filter(Boolean).every(term =>
    text.includes(term.length > 3 && term.endsWith('s') ? term.slice(0, -1) : term));
}

/** Repair orphan/cyclic provider metadata without dropping supported categories. */
export function categoryTree(categories: readonly PodCategory[], query = ''): CategoryNode[] {
  const nodes = new Map(categories.filter(category => category.enabled && category.product_count > 0)
    .map(category => [category.category_id, { ...category, children: [] } as CategoryNode]));
  const roots: CategoryNode[] = [];
  for (const node of nodes.values()) {
    const visited = new Set([node.category_id]);
    let parent = nodes.get(node.parent_id);
    let ancestor = parent;
    while (ancestor) {
      if (visited.has(ancestor.category_id)) { parent = undefined; break; }
      visited.add(ancestor.category_id);
      ancestor = nodes.get(ancestor.parent_id);
    }
    if (parent) parent.children.push(node); else roots.push(node);
  }
  const filter = (values: CategoryNode[], inheritedMatch = false): CategoryNode[] => values
    .sort((a, b) => a.display_order - b.display_order || a.name.localeCompare(b.name))
    .flatMap(node => {
      const matches = inheritedMatch || !query.trim() || categoryMatches(node, query);
      const children = filter(node.children, matches);
      return matches || children.length ? [{ ...node, children }] : [];
    });
  return filter(roots);
}

/** Category membership comes from the catalog, including descendants of a featured category. */
export function catalogCategories(products: readonly PodProduct[], categories: readonly PodCategory[]) {
  return categories.filter(category => category.enabled).map(category => {
    const ids = new Set([category.category_id]);
    let changed = true;
    while (changed) {
      changed = false;
      for (const child of categories) {
        if (child.enabled && ids.has(child.parent_id) && !ids.has(child.category_id)) {
          ids.add(child.category_id); changed = true;
        }
      }
    }
    return { ...category, key: category.category_id,
      products: products.filter(product => product.availability !== 'unsupported' && ids.has(product.category_id ?? '')) };
  }).filter(category => category.products.length).sort((a, b) => a.display_order - b.display_order || a.name.localeCompare(b.name));
}

export function searchMerchandise(products: readonly PodProduct[], query: string): PodProduct[] {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  return products.filter(
    (product) =>
      product.availability !== 'unsupported' &&
      terms.every((term) =>
        `${product.name} ${product.description || ''}`.toLocaleLowerCase().includes(term),
      ),
  );
}
