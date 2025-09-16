import { Plus, Box, UserPlus, BarChart3 } from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Nova Venda",
      subtitle: "Registrar venda",
      icon: Plus,
      color: "text-primary",
      href: "/sales"
    },
    {
      title: "Novo Produto",
      subtitle: "Cadastrar produto",
      icon: Box,
      color: "text-green-600",
      href: "/products"
    },
    {
      title: "Novo Cliente",
      subtitle: "Cadastrar cliente",
      icon: UserPlus,
      color: "text-blue-600",
      href: "/clients"
    },
    {
      title: "Relatório",
      subtitle: "Gerar relatório",
      icon: BarChart3,
      color: "text-purple-600",
      href: "/reports"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm" data-testid="quick-actions">
      <h3 className="text-lg font-semibold text-foreground mb-4">Ações Rápidas</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => (
          <button
            key={action.title}
            className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:bg-accent transition-colors text-left"
            onClick={() => window.location.href = action.href}
            data-testid={`button-${action.title.toLowerCase().replace(' ', '-')}`}
          >
            <action.icon className={`text-xl ${action.color}`} />
            <div>
              <p className="font-medium text-foreground">{action.title}</p>
              <p className="text-sm text-muted-foreground">{action.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
