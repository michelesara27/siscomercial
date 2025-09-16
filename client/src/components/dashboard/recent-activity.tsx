import { Check, Plus, AlertTriangle } from "lucide-react";

export default function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: "sale",
      title: "Nova venda registrada",
      description: "Cliente: João Silva - R$ 250,00",
      time: "há 5 minutos",
      icon: Check,
      color: "text-green-600 bg-green-100"
    },
    {
      id: 2,
      type: "product",
      title: "Produto cadastrado",
      description: "Mouse Gamer RGB - Estoque: 50 unidades",
      time: "há 15 minutos",
      icon: Plus,
      color: "text-blue-600 bg-blue-100"
    },
    {
      id: 3,
      type: "stock",
      title: "Estoque baixo",
      description: "Teclado Mecânico - Apenas 3 unidades",
      time: "há 1 hora",
      icon: AlertTriangle,
      color: "text-yellow-600 bg-yellow-100"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm" data-testid="recent-activity">
      <h3 className="text-lg font-semibold text-foreground mb-4">Atividade Recente</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3" data-testid={`activity-${activity.id}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${activity.color}`}>
              <activity.icon className="text-xs" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground" data-testid={`text-activity-title-${activity.id}`}>
                {activity.title}
              </p>
              <p className="text-xs text-muted-foreground" data-testid={`text-activity-description-${activity.id}`}>
                {activity.description}
              </p>
              <p className="text-xs text-muted-foreground" data-testid={`text-activity-time-${activity.id}`}>
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
