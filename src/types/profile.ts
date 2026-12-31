export type Profile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: "customer" | "vendor" | "admin";
  phone: string | null;
  savedAddress: string | null;
  businessName: string | null;
  createdAt: string;
};
