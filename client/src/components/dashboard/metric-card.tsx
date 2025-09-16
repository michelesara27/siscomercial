import { ShoppingCart, Box, Users, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface MetricCardProps {
  title: string;
  value: string;
  growth: number;
  icon: "shopping-cart" | "box" | "users" | "file-invoice";
  subtitle?: string;
  loading?: boolean;
}

const iconMap = {
  "shopping-cart": ShoppingCart,
  "box": Box,
  "users": Users,
  "file-invoice": FileText
};

const iconColorMap = {
  "shopping-cart": "text-blue-600 bg-blue-100",
  "box": "text-yellow-600 bg-yellow-100",
  "users": "text-green-600 bg-green-100",
  "file-invoice": "text-purple-600 bg-purple-100"
};

export default function MetricCard({ title, value, growth, icon, subtitle, loading }: MetricCardProps) {
  const Icon = iconMap[icon];
  const iconClasses = iconColorMap[icon];

  if (loading) {
    return (
      <div className="metric-card bg-card border border-border rounded-lg p-6 shadow-sm" data-testid="metric-card-loading">
        <div className="flex items-center justify-between mb-4">
          <Skeleton className="w-12 h-12 rounded-lg" />
          <Skeleton className="w-16 h-6" />
        </div>
        <Skeleton className="w-24 h-4 mb-1" />
        <Skeleton className="w-32 h-8 mb-1" />
        <Skeleton className="w-20 h-3" />
      </div>
    );
  }

  return (
    <div className="metric-card bg-card border border-border rounded-lg p-6 shadow-sm" data-testid={`metric-card-${icon}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${iconClasses}`}>
          <Icon className="text-xl" />
        </div>
        <span className={`text-sm font-medium ${growth >= 0 ? 'text-green-600' : 'text-red-600'}`} data-testid={`text-growth-${icon}`}>
          {growth >= 0 ? '+' : ''}{growth.toFixed(1)}%
        </span>
      </div>
      <h3 className="text-sm font-medium text-muted-foreground mb-1" data-testid={`text-title-${icon}`}>{title}</h3>
      <p className="text-2xl font-bold text-foreground" data-testid={`text-value-${icon}`}>{value}</p>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-1" data-testid={`text-subtitle-${icon}`}>{subtitle}</p>
      )}
    </div>
  );
}
