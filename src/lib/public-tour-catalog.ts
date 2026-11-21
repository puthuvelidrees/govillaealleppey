import { packages, PRICE_BASIS } from "../data/packages";

// Explicit allow-list: never mix reservation records into the public catalog.
export function publicTourCatalog() {
  return packages.map((tour) => ({
    slug: tour.slug,
    name: tour.name,
    duration: tour.duration,
    price: tour.price,
    priceBasis: PRICE_BASIS,
    minGuests: tour.minGuests,
    maxGuests: tour.maxGuests,
    description: tour.description,
    inclusions: [...tour.highlights],
    url: `https://govillagealleppey.com/packages/${tour.slug}`,
  }));
}