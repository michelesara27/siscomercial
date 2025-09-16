import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import MetricCard from "@/components/dashboard/metric-card";
import QuickActions from "@/components/dashboard/quick-actions";
import PendingInvoices from "@/components/dashboard/pending-invoices";
import RecentActivity from "@/components/dashboard/recent-activity";
import TopProducts from "@/components/dashboard/top-products";

export default function Dashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
    queryFn: api.getDashboardMetrics,
  });

  return (
    <div className="p-6 space-y-6" data-testid="dashboard">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="metrics-grid">
        <MetricCard
          title="Total de Vendas"
          value={metrics?.totalSales ? `R$ ${metrics.totalSales.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : "R$ 0,00"}
          growth={metrics?.salesGrowth || 0}
          icon="shopping-cart"
          loading={metricsLoading}
        />
        <MetricCard
          title="Produtos"
          value={metrics?.totalProducts?.toString() || "0"}
          growth={metrics?.productsGrowth || 0}
          icon="box"
          subtitle="produtos cadastrados"
          loading={metricsLoading}
        />
        <MetricCard
          title="Clientes"
          value={metrics?.totalClients?.toString() || "0"}
          growth={metrics?.clientsGrowth || 0}
          icon="users"
          subtitle="clientes ativos"
          loading={metricsLoading}
        />
        <MetricCard
          title="Pedidos"
          value={metrics?.totalOrders?.toString() || "0"}
          growth={metrics?.ordersGrowth || 0}
          icon="file-invoice"
          subtitle="este mês"
          loading={metricsLoading}
        />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Pending Invoices */}
      <PendingInvoices />

      {/* Recent Activity & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        <TopProducts />
      </div>
    </div>
  );
}
