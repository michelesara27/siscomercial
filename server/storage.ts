import { 
  type User, type InsertUser,
  type Client, type InsertClient,
  type Supplier, type InsertSupplier,
  type Product, type InsertProduct,
  type Sale, type InsertSale,
  type SaleItem, type InsertSaleItem,
  type Invoice, type InsertInvoice,
  type StockMovement, type InsertStockMovement
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Clients
  getClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<InsertClient>): Promise<Client | undefined>;
  deleteClient(id: string): Promise<boolean>;

  // Suppliers
  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<boolean>;

  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  getLowStockProducts(): Promise<Product[]>;

  // Sales
  getSales(): Promise<Sale[]>;
  getSale(id: string): Promise<Sale | undefined>;
  createSale(sale: InsertSale): Promise<Sale>;
  getSaleItems(saleId: string): Promise<SaleItem[]>;
  createSaleItem(saleItem: InsertSaleItem): Promise<SaleItem>;

  // Invoices
  getInvoices(): Promise<Invoice[]>;
  getPendingInvoices(): Promise<Invoice[]>;
  getInvoice(id: string): Promise<Invoice | undefined>;
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  updateInvoiceStatus(id: string, status: string): Promise<Invoice | undefined>;

  // Stock movements
  getStockMovements(productId?: string): Promise<StockMovement[]>;
  createStockMovement(movement: InsertStockMovement): Promise<StockMovement>;

  // Dashboard metrics
  getDashboardMetrics(): Promise<{
    totalSales: number;
    totalProducts: number;
    totalClients: number;
    totalOrders: number;
    salesGrowth: number;
    productsGrowth: number;
    clientsGrowth: number;
    ordersGrowth: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private clients: Map<string, Client> = new Map();
  private suppliers: Map<string, Supplier> = new Map();
  private products: Map<string, Product> = new Map();
  private sales: Map<string, Sale> = new Map();
  private saleItems: Map<string, SaleItem> = new Map();
  private invoices: Map<string, Invoice> = new Map();
  private stockMovements: Map<string, StockMovement> = new Map();

  constructor() {
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create admin user
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      password: "admin123",
      name: "Michel",
      role: "admin"
    };
    this.users.set(adminUser.id, adminUser);

    // Sample clients
    const sampleClients: Client[] = [
      {
        id: randomUUID(),
        name: "ASS DIESEL DOS SANTOS CENTRO AUTOMOTIVO COMERCIO E SERVICOS LTDA",
        email: "contato@assdiesel.com",
        phone: "(11) 99999-9999",
        document: "12.345.678/0001-90",
        address: "Rua das Flores, 123",
        active: true,
        createdAt: new Date("2024-01-15")
      },
      {
        id: randomUUID(),
        name: "RCS CONSULTORES ESPORTIVOS LTDA",
        email: "contato@rcsconsultores.com",
        phone: "(11) 88888-8888",
        document: "98.765.432/0001-10",
        address: "Av. Paulista, 456",
        active: true,
        createdAt: new Date("2024-02-10")
      },
      {
        id: randomUUID(),
        name: "J. CONSUMIDOR",
        email: "",
        phone: "",
        document: "",
        address: "",
        active: true,
        createdAt: new Date("2024-03-01")
      }
    ];

    sampleClients.forEach(client => this.clients.set(client.id, client));

    // Sample suppliers
    const sampleSuppliers: Supplier[] = [
      {
        id: randomUUID(),
        name: "Tech Distribuidora LTDA",
        email: "vendas@techdist.com",
        phone: "(11) 3333-3333",
        document: "11.222.333/0001-44",
        address: "Rua da Tecnologia, 789",
        active: true,
        createdAt: new Date("2024-01-01")
      }
    ];

    sampleSuppliers.forEach(supplier => this.suppliers.set(supplier.id, supplier));

    // Sample products
    const supplier = Array.from(this.suppliers.values())[0];
    const sampleProducts: Product[] = [
      {
        id: randomUUID(),
        name: "Mouse Gamer RGB",
        description: "Mouse gamer com iluminação RGB e 7 botões programáveis",
        price: "99.90",
        cost: "60.00",
        barcode: "7891234567890",
        category: "Periféricos",
        stock: 50,
        minStock: 10,
        active: true,
        supplierId: supplier.id,
        createdAt: new Date("2024-01-01")
      },
      {
        id: randomUUID(),
        name: "Teclado Mecânico",
        description: "Teclado mecânico com switches blue",
        price: "249.90",
        cost: "150.00",
        barcode: "7891234567891",
        category: "Periféricos",
        stock: 30,
        minStock: 5,
        active: true,
        supplierId: supplier.id,
        createdAt: new Date("2024-01-01")
      },
      {
        id: randomUUID(),
        name: "Headset Gamer",
        description: "Headset gamer com microfone destacável",
        price: "149.90",
        cost: "90.00",
        barcode: "7891234567892",
        category: "Periféricos",
        stock: 20,
        minStock: 5,
        active: true,
        supplierId: supplier.id,
        createdAt: new Date("2024-01-01")
      }
    ];

    sampleProducts.forEach(product => this.products.set(product.id, product));

    // Sample sales and invoices
    const clients = Array.from(this.clients.values());
    const products = Array.from(this.products.values());
    
    const sampleSales: Sale[] = [
      {
        id: randomUUID(),
        clientId: clients[0].id,
        clientName: clients[0].name,
        total: "73444.00",
        status: "completed",
        paymentMethod: "credit_card",
        notes: "",
        createdAt: new Date("2024-09-13")
      },
      {
        id: randomUUID(),
        clientId: clients[2].id,
        clientName: clients[2].name,
        total: "180.00",
        status: "completed",
        paymentMethod: "cash",
        notes: "",
        createdAt: new Date("2024-09-11")
      }
    ];

    sampleSales.forEach(sale => this.sales.set(sale.id, sale));

    // Sample invoices
    const salesArray = Array.from(this.sales.values());
    const sampleInvoices: Invoice[] = [
      {
        id: randomUUID(),
        series: "001",
        number: 1406,
        model: "NFe",
        clientName: clients[0].name,
        total: "73444.00",
        status: "pending",
        saleId: salesArray[0].id,
        createdAt: new Date("2024-09-13"),
        sentAt: null
      },
      {
        id: randomUUID(),
        series: "001",
        number: 1405,
        model: "NFe",
        clientName: clients[2].name,
        total: "180.00",
        status: "pending",
        saleId: salesArray[1].id,
        createdAt: new Date("2024-09-11"),
        sentAt: null
      },
      {
        id: randomUUID(),
        series: "001",
        number: 1404,
        model: "NFe",
        clientName: clients[1].name,
        total: "562.50",
        status: "sent",
        saleId: null,
        createdAt: new Date("2024-09-10"),
        sentAt: new Date("2024-09-10")
      }
    ];

    sampleInvoices.forEach(invoice => this.invoices.set(invoice.id, invoice));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = { 
      ...insertUser, 
      id: randomUUID(),
      role: insertUser.role || "user"
    };
    this.users.set(user.id, user);
    return user;
  }

  // Client methods
  async getClients(): Promise<Client[]> {
    return Array.from(this.clients.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getClient(id: string): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const client: Client = { 
      ...insertClient,
      id: randomUUID(),
      createdAt: new Date(),
      email: insertClient.email || null,
      phone: insertClient.phone || null,
      document: insertClient.document || null,
      address: insertClient.address || null,
      active: insertClient.active ?? true
    };
    this.clients.set(client.id, client);
    return client;
  }

  async updateClient(id: string, updateData: Partial<InsertClient>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    
    const updatedClient = { ...client, ...updateData };
    this.clients.set(id, updatedClient);
    return updatedClient;
  }

  async deleteClient(id: string): Promise<boolean> {
    return this.clients.delete(id);
  }

  // Supplier methods
  async getSuppliers(): Promise<Supplier[]> {
    return Array.from(this.suppliers.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(insertSupplier: InsertSupplier): Promise<Supplier> {
    const supplier: Supplier = { 
      ...insertSupplier,
      id: randomUUID(),
      createdAt: new Date(),
      email: insertSupplier.email || null,
      phone: insertSupplier.phone || null,
      document: insertSupplier.document || null,
      address: insertSupplier.address || null,
      active: insertSupplier.active ?? true
    };
    this.suppliers.set(supplier.id, supplier);
    return supplier;
  }

  async updateSupplier(id: string, updateData: Partial<InsertSupplier>): Promise<Supplier | undefined> {
    const supplier = this.suppliers.get(id);
    if (!supplier) return undefined;
    
    const updatedSupplier = { ...supplier, ...updateData };
    this.suppliers.set(id, updatedSupplier);
    return updatedSupplier;
  }

  async deleteSupplier(id: string): Promise<boolean> {
    return this.suppliers.delete(id);
  }

  // Product methods
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const product: Product = { 
      ...insertProduct,
      id: randomUUID(),
      createdAt: new Date(),
      description: insertProduct.description || null,
      cost: insertProduct.cost || null,
      barcode: insertProduct.barcode || null,
      category: insertProduct.category || null,
      supplierId: insertProduct.supplierId || null,
      active: insertProduct.active ?? true,
      stock: insertProduct.stock || 0,
      minStock: insertProduct.minStock || 0
    };
    this.products.set(product.id, product);
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct = { ...product, ...updateData };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getLowStockProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => 
      product.stock <= product.minStock && product.active
    );
  }

  // Sale methods
  async getSales(): Promise<Sale[]> {
    return Array.from(this.sales.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getSale(id: string): Promise<Sale | undefined> {
    return this.sales.get(id);
  }

  async createSale(insertSale: InsertSale): Promise<Sale> {
    const sale: Sale = { 
      ...insertSale,
      id: randomUUID(),
      createdAt: new Date(),
      status: insertSale.status || "completed",
      clientId: insertSale.clientId || null,
      paymentMethod: insertSale.paymentMethod || null,
      notes: insertSale.notes || null
    };
    this.sales.set(sale.id, sale);
    return sale;
  }

  async getSaleItems(saleId: string): Promise<SaleItem[]> {
    return Array.from(this.saleItems.values()).filter(item => item.saleId === saleId);
  }

  async createSaleItem(insertSaleItem: InsertSaleItem): Promise<SaleItem> {
    const saleItem: SaleItem = { ...insertSaleItem, id: randomUUID() };
    this.saleItems.set(saleItem.id, saleItem);
    return saleItem;
  }

  // Invoice methods
  async getInvoices(): Promise<Invoice[]> {
    return Array.from(this.invoices.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getPendingInvoices(): Promise<Invoice[]> {
    return Array.from(this.invoices.values())
      .filter(invoice => invoice.status === "pending")
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getInvoice(id: string): Promise<Invoice | undefined> {
    return this.invoices.get(id);
  }

  async createInvoice(insertInvoice: InsertInvoice): Promise<Invoice> {
    const invoice: Invoice = { 
      ...insertInvoice,
      id: randomUUID(),
      createdAt: new Date(),
      sentAt: null,
      status: insertInvoice.status || "pending",
      saleId: insertInvoice.saleId || null
    };
    this.invoices.set(invoice.id, invoice);
    return invoice;
  }

  async updateInvoiceStatus(id: string, status: string): Promise<Invoice | undefined> {
    const invoice = this.invoices.get(id);
    if (!invoice) return undefined;
    
    const updatedInvoice = { 
      ...invoice, 
      status,
      sentAt: status === "sent" ? new Date() : invoice.sentAt
    };
    this.invoices.set(id, updatedInvoice);
    return updatedInvoice;
  }

  // Stock movement methods
  async getStockMovements(productId?: string): Promise<StockMovement[]> {
    const movements = Array.from(this.stockMovements.values());
    if (productId) {
      return movements.filter(movement => movement.productId === productId);
    }
    return movements.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createStockMovement(insertMovement: InsertStockMovement): Promise<StockMovement> {
    const movement: StockMovement = { 
      ...insertMovement,
      id: randomUUID(),
      createdAt: new Date(),
      reference: insertMovement.reference || null
    };
    this.stockMovements.set(movement.id, movement);

    // Update product stock
    const product = this.products.get(insertMovement.productId);
    if (product) {
      const newStock = insertMovement.type === "in" 
        ? product.stock + insertMovement.quantity
        : product.stock - insertMovement.quantity;
      
      this.products.set(product.id, { ...product, stock: Math.max(0, newStock) });
    }

    return movement;
  }

  // Dashboard metrics
  async getDashboardMetrics(): Promise<{
    totalSales: number;
    totalProducts: number;
    totalClients: number;
    totalOrders: number;
    salesGrowth: number;
    productsGrowth: number;
    clientsGrowth: number;
    ordersGrowth: number;
  }> {
    const sales = Array.from(this.sales.values());
    const products = Array.from(this.products.values());
    const clients = Array.from(this.clients.values());

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthSales = sales.filter(sale => {
      const saleDate = new Date(sale.createdAt);
      return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
    });

    const totalSales = currentMonthSales.reduce((sum, sale) => sum + parseFloat(sale.total), 0);

    return {
      totalSales,
      totalProducts: products.filter(p => p.active).length,
      totalClients: clients.filter(c => c.active).length,
      totalOrders: currentMonthSales.length,
      salesGrowth: 12.5,
      productsGrowth: 5.2,
      clientsGrowth: 8.1,
      ordersGrowth: -2.3
    };
  }
}

export const storage = new MemStorage();
