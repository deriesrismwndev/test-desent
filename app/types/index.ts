export interface FurnitureItem {
  id: string;
  name: string;
  category: Category;
  icon: string;
  price: number;
  description: string;
  width: number;
  height: number;
}

export interface ZoneConfig {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  items: ZoneItem[];
}

export interface ZoneItem {
  id: string;
  name: string;
  icon: string;
  price: number;
  width: number;
  height: number;
}

export interface PlacedItem {
  instanceId: string;
  itemId: string;
  name: string;
  icon: string;
  price: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type Category = "chairs" | "desks" | "accessories";
