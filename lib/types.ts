export type InventoryItem = {
  id: string;
  name: string;
  barcode: string; // SKU / barcode
  price: number;
  quantity: number;
  minThreshold: number; // alert threshold
  category?: string;
  createdAt: string;
  updatedAt: string;
};

export type InvoiceLine = {
  id: string;
  productId: string;
  name: string;
  barcode: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type Coupon = {
  code: string;
  type: 'percent' | 'flat';
  value: number; // percent 0-100 or flat currency
  active: boolean;
  description?: string;
};

export type Invoice = {
  id: string;
  customerName: string;
  couponCode?: string;
  items: InvoiceLine[];
  subtotal: number;
  discount: number;
  total: number;
  createdAt: string;
};

export type DashboardSettings = {
  lowStockThreshold: number; // default threshold for alerts if item has none
  widgets: {
    showSales: boolean;
    showLowStock: boolean;
    showInventorySummary: boolean;
    showRecentInvoices: boolean;
  };
};
