import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, FileText, Download, Calendar } from "lucide-react";
import type { Sale, Product, Client } from "@shared/schema";

export default function Reports() {
  const { data: sales } = useQuery({
    queryKey: ["/api/sales"],
    queryFn: api.getSales,
  });

  const { data: products } = useQuery({
    queryKey: ["/api/products"],
    queryFn: api.getProducts,
  });

  const { data: clients } = useQuery({
    queryKey: ["/api/clients"],
    queryFn: api.getClients,
  });

  const { data: metrics } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: api.getDashboardMetrics,
  });

  // Calculate current month data
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const currentMonthSales = sales?.filter((sale: Sale) => {
    const saleDate = new Date(sale.createdAt);
    return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
  }) || [];

  const totalSalesValue = currentMonthSales.reduce((sum: number, sale: Sale) => 
    sum + parseFloat(sale.total), 0
  );

  const averageTicket = currentMonthSales.length > 0 ? totalSalesValue / currentMonthSales.length : 0;

  // Top clients by total purchases
  const clientSales = currentMonthSales.reduce((acc: Record<string, number>, sale: Sale) => {
    const clientId = sale.clientId || sale.clientName;
    acc[clientId] = (acc[clientId] || 0) + parseFloat(sale.total);
    return acc;
  }, {});

  const topClients = Object.entries(clientSales)
    .map(([clientId, total]) => {
      const client = clients?.find((c: Client) => c.id === clientId);
      return {
        name: client?.name || clientId,
        total
      };
    })
    .sort((a, b) => (b.total as number) - (a.total as number))
    .slice(0, 5);

  // Low stock products
  const lowStockProducts = products?.filter((product: Product) => 
    product.stock <= product.minStock && product.active
  ) || [];

  // Monthly sales distribution
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    return date;
  }).reverse();

  const monthlySales = last6Months.map(month => {
    const monthSales = sales?.filter((sale: Sale) => {
      const saleDate = new Date(sale.createdAt);
      return saleDate.getMonth() === month.getMonth() && 
             saleDate.getFullYear() === month.getFullYear();
    }) || [];
    
    const total = monthSales.reduce((sum: number, sale: Sale) => sum + parseFloat(sale.total), 0);
    
    return {
      month: month.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }),
      total,
      count: monthSales.length
    };
  });

  return (
    <div className="p-6 space-y-6" data-testid="reports-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Relatórios</h1>
          <p className="text-muted-foreground">Análises e insights do seu negócio</p>
        </div>
        
        <Button data-testid="button-export-reports">
          <Download className="w-4 h-4 mr-2" />
          Exportar Relatórios
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Vendas Este Mês</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground" data-testid="text-monthly-sales">
              R$ {totalSalesValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-sm text-muted-foreground">
              {currentMonthSales.length} vendas realizadas
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Ticket Médio</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground" data-testid="text-average-ticket">
              R$ {averageTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-sm text-muted-foreground">
              Por venda realizada
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Produtos Ativos</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground" data-testid="text-active-products">
              {products?.filter((p: Product) => p.active).length || 0}
            </div>
            <div className="text-sm text-muted-foreground">
              {lowStockProducts.length} com estoque baixo
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Clientes Ativos</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground" data-testid="text-active-clients">
              {clients?.filter((c: Client) => c.active).length || 0}
            </div>
            <div className="text-sm text-muted-foreground">
              Total cadastrados
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Vendas por Mês</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4" data-testid="monthly-sales-chart">
              {monthlySales.map((month, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{month.month}</span>
                    <span className="font-medium">
                      R$ {month.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.max((month.total / Math.max(...monthlySales.map(m => m.total))) * 100, 2)}%` 
                      }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {month.count} vendas
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Clients */}
        <Card>
          <CardHeader>
            <CardTitle>Top Clientes do Mês</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4" data-testid="top-clients-list">
              {topClients.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center">
                  Nenhuma venda registrada este mês.
                </p>
              ) : (
                topClients.map((client, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {client.name}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      R$ {(client.total as number).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-orange-700">Produtos com Estoque Baixo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="low-stock-products">
              {lowStockProducts.map((product: Product) => (
                <div key={product.id} className="p-4 border border-orange-200 rounded-lg bg-orange-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-foreground">{product.name}</h4>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-orange-700">
                        {product.stock} unidades
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Mín: {product.minStock}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
