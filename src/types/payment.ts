export type SubscriptionStatus = {
  plan: "free" | "premium";
  expiresAt: string | null;
  canManage: boolean;
  transactions: {
    id: string;
    amount: number;
    currency: string;
    status: "paid" | "failed";
    createdAt: string;
  }[];
};

export type AdminTransaction = {
  id: string;
  vendorId: string;
  vendorName: string;
  businessName: string | null;
  plan: string;
  amount: number;
  currency: string;
  status: "paid" | "failed";
  createdAt: string;
};
