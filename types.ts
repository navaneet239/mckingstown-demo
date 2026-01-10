export interface NavItem {
  label: string;
  href: string;
}

export interface LocationData {
  id: string;
  name: string;
  image: string;
  description: string;
  coordinates: { x: number; y: number }; // Abstract coordinates for map
}
