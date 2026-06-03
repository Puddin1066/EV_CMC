export function filterByTags<T extends { failure_or_constraint_tags?: string[] }>(
  items: T[],
  tag: string | null
): T[] {
  if (!tag) return items;
  return items.filter((item) =>
    item.failure_or_constraint_tags?.includes(tag)
  );
}

export function filterExpertsByCategory<T extends { category: string[] }>(
  experts: T[],
  category: string | null
): T[] {
  if (!category) return experts;
  return experts.filter((e) => e.category.includes(category));
}

export function filterClaimsByStatus(
  claims: { expert_validation_status: string }[],
  status: string | null
) {
  if (!status) return claims;
  return claims.filter((c) => c.expert_validation_status === status);
}

export function searchEvidence<T extends { title: string; excerpt: string; authors: string[] }>(
  items: T[],
  query: string
): T[] {
  const q = query.toLowerCase().trim();
  if (!q) return items;
  return items.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.excerpt.toLowerCase().includes(q) ||
      e.authors.some((a) => a.toLowerCase().includes(q))
  );
}
