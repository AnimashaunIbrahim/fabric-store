import { categories, products, variants, bundles, images } from "../data/catalog.js";

function imageForVariant(variantId) {
  return images
    .filter((img) => img.variantId === variantId)
    .sort((a, b) => a.position - b.position)[0] || null;
}

export function listCategories() {
  return categories;
}

export function listProducts({ category = "all", query = "", maxPriceKobo = null, sort = "featured" } = {}) {
  let items = products.map((product) => {
    const variant = variants.find((v) => v.productId === product.id);
    const categoryRow = categories.find((c) => c.id === product.categoryId);
    const image = variant ? imageForVariant(variant.id) : null;
    return { ...product, variant, category: categoryRow, image };
  }).filter((p) => p.variant);

  if (category !== "all") {
    items = items.filter((p) => p.category?.slug === category);
  }
  if (query.trim()) {
    const q = query.trim().toLowerCase();
    items = items.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.category?.name.toLowerCase().includes(q) ||
      p.variant.color.toLowerCase().includes(q) ||
      p.composition.toLowerCase().includes(q)
    );
  }
  if (maxPriceKobo) {
    items = items.filter((p) => p.variant.pricePerYardKobo <= maxPriceKobo);
  }

  switch (sort) {
    case "price-asc":
      items.sort((a, b) => a.variant.pricePerYardKobo - b.variant.pricePerYardKobo);
      break;
    case "price-desc":
      items.sort((a, b) => b.variant.pricePerYardKobo - a.variant.pricePerYardKobo);
      break;
    case "name":
      items.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break;
  }
  return items;
}

export function getProductBySlug(slug) {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;
  const variant = variants.find((v) => v.productId === product.id) || null;
  const category = categories.find((c) => c.id === product.categoryId) || null;
  const productImages = variant ? images.filter((img) => img.variantId === variant.id).sort((a, b) => a.position - b.position) : [];
  const productBundles = variant ? bundles.filter((b) => b.variantId === variant.id) : [];
  return { ...product, variant, category, images: productImages, bundles: productBundles };
}

export function getFeaturedProducts(limit = 4) {
  return listProducts().slice(0, limit);
}
