import { apiRequest } from "./queryClient";

export const api = {
  // Dashboard
  getDashboardMetrics: () => fetch("/api/dashboard/metrics").then(res => res.json()),

  // Clients
  getClients: () => fetch("/api/clients").then(res => res.json()),
  getClient: (id: string) => fetch(`/api/clients/${id}`).then(res => res.json()),
  createClient: (data: any) => apiRequest("POST", "/api/clients", data),
  updateClient: (id: string, data: any) => apiRequest("PUT", `/api/clients/${id}`, data),
  deleteClient: (id: string) => apiRequest("DELETE", `/api/clients/${id}`),

  // Suppliers
  getSuppliers: () => fetch("/api/suppliers").then(res => res.json()),
  createSupplier: (data: any) => apiRequest("POST", "/api/suppliers", data),
  updateSupplier: (id: string, data: any) => apiRequest("PUT", `/api/suppliers/${id}`, data),
  deleteSupplier: (id: string) => apiRequest("DELETE", `/api/suppliers/${id}`),

  // Products
  getProducts: () => fetch("/api/products").then(res => res.json()),
  getLowStockProducts: () => fetch("/api/products/low-stock").then(res => res.json()),
  createProduct: (data: any) => apiRequest("POST", "/api/products", data),
  updateProduct: (id: string, data: any) => apiRequest("PUT", `/api/products/${id}`, data),
  deleteProduct: (id: string) => apiRequest("DELETE", `/api/products/${id}`),

  // Sales
  getSales: () => fetch("/api/sales").then(res => res.json()),
  createSale: (data: any) => apiRequest("POST", "/api/sales", data),

  // Invoices
  getInvoices: () => fetch("/api/invoices").then(res => res.json()),
  getPendingInvoices: () => fetch("/api/invoices/pending").then(res => res.json()),
  updateInvoiceStatus: (id: string, status: string) => 
    apiRequest("PUT", `/api/invoices/${id}/status`, { status }),

  // Stock
  getStockMovements: (productId?: string) => {
    const url = productId 
      ? `/api/stock/movements?productId=${productId}` 
      : "/api/stock/movements";
    return fetch(url).then(res => res.json());
  },
  createStockMovement: (data: any) => apiRequest("POST", "/api/stock/movements", data),
};
