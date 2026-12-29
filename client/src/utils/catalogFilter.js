function getRelevanceScore(product, needle) {
  if (!needle) return 0;
  const name = product.name.toLowerCase();
  const brand = `${product.manufacturer} ${product.brandLine}`.toLowerCase();
  const summary = product.shortSummary.toLowerCase();

  let score = 0;
  if (name.startsWith(needle)) score += 100;
  else if (name.includes(needle)) score += 60;
  if (brand.includes(needle)) score += 30;
  if (product.category.toLowerCase().includes(needle)) score += 20;
  if (summary.includes(needle)) score += 10;
  return score;
}

export function filterCatalogProducts(
  products,
  { category = 'all', brands = [], inStockOnly = false, query = '' }
) {
  const needle = query.trim().toLowerCase();

  return products.filter((product) => {
    if (category !== 'all' && product.category !== category) {
      return false;
    }
    if (brands.length > 0 && !brands.includes(product.manufacturer)) {
      return false;
    }
    if (inStockOnly && !product.inStockDemo) {
      return false;
    }
    if (needle) {
      const haystack =
        `${product.name} ${product.manufacturer} ${product.brandLine} ${product.category} ${product.shortSummary}`.toLowerCase();
      if (!haystack.includes(needle)) {
        return false;
      }
    }
    return true;
  });
}

export function sortCatalogProducts(products, sortBy = 'name-asc', query = '') {
  const needle = query.trim().toLowerCase();
  const copy = [...products];

  copy.sort((a, b) => {
    if (sortBy === 'relevance' && needle) {
      const diff = getRelevanceScore(b, needle) - getRelevanceScore(a, needle);
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'name-desc') {
      return b.name.localeCompare(a.name);
    }
    if (sortBy === 'price-asc' || sortBy === 'price-desc') {
      const aHasPrice = typeof a.price === 'number';
      const bHasPrice = typeof b.price === 'number';
      if (aHasPrice && !bHasPrice) return -1;
      if (!aHasPrice && bHasPrice) return 1;
      if (!aHasPrice && !bHasPrice) return a.name.localeCompare(b.name);
      return sortBy === 'price-asc' ? a.price - b.price : b.price - a.price;
    }
    return a.name.localeCompare(b.name);
  });

  return copy;
}
