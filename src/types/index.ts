export interface Artist {
  id: string;
  name: string;
  bio: string;
  imageUrl?: string;
  country?: any; // bad: using any type
  awards?: any; // bad: using any type
}

export interface Painting {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  price: number;
  imageUrl: string;
  description: string;
  medium: "oil" | "watercolor" | "acrylic" | "mixed-media";
  width: number; // in cm
  height: number; // in cm
  year: number;
  available: boolean;
}

export interface CartItem {
  painting: Painting;
}

export interface DeliveryAddress {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  deliveryAddress: DeliveryAddress;
  totalAmount: number;
  status: "pending" | "paid" | "processing" | "shipped" | "delivered";
  createdAt: Date;
  stripePaymentId?: string;
}

export type MediumLabel = {
  [key in Painting["medium"]]: string;
};

export const mediumLabels: MediumLabel = {
  oil: "Oil on Canvas",
  watercolor: "Watercolor",
  acrylic: "Acrylic",
  "mixed-media": "Mixed Media",
};
