/**
 * Size option for a product
 */
export interface ISize {
  /** Size label, e.g., "10 US" */
  size: string;
  /** Availability flag */
  available: boolean;
}

/**
 * Product entity from `data/products.json`
 */
export interface IProduct {
  /** Unique identifier */
  id: number;
  /** Category identifier (references ICategory.id) */
  category: number;
  /** Product title */
  title: string;
  /** Image URLs */
  images: string[];
  /** Stock keeping unit */
  sku: string;
  /** Manufacturer name */
  manufacturer: string;
  /** Color description */
  color: string;
  /** Material description */
  material: string;
  /** Reason for purchase */
  reason: string;
  /** Season, e.g., "Лето" */
  season: string;
  /** Heel size description */
  heelSize: string;
  /** Current price */
  price: number;
  /** Previous price, optional */
  oldPrice?: number;
  /** Available sizes */
  sizes: ISize[];
}