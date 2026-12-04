export type Workshop = {
  id: number;
  customerName: string;
  productName: string | null; // optional in the database
  region: string;
  meters: number;
  createdAt: string;
};

// Form inputs always hold text, so every field is a string here.
export type WorkshopForm = {
  customerName: string;
  productName: string;
  region: string;
  meters: string;
};
