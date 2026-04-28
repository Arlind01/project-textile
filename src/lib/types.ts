export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  images: ProductImage[];
  category: Category;
  availability: "in_stock" | "out_of_stock";
  featured: boolean;
}

export interface ProductImage {
  id: number;
  url: string;
  alt: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  availability?: "in_stock" | "out_of_stock";
}

/** Shape returned by Strapi v4 REST API (single entry) */
export interface StrapiResponse<T> {
  data: {
    id: number;
    attributes: T;
  };
  meta: Record<string, unknown>;
}

/** Shape returned by Strapi v4 REST API (collection) */
export interface StrapiCollectionResponse<T> {
  data: {
    id: number;
    attributes: T;
  }[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
