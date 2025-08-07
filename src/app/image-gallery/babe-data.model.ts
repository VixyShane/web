export interface BabeData {
  name: string;
  description: string;
  message: string;
  instagram: string;
  tiktok: string;
  donations: number;
  publications: number;
}
export interface PaymentData {
  orderId: string;
  payerId : string;
  amount: string;
  currency: string;
}
export interface Result {
  success: boolean;
}
