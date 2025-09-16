import { Bell, User, ChevronDown } from "lucide-react";
import { useLocation } from "wouter";

const pageNames: Record<string, string> = {
  "/": "Dashboard",
  "/products": "Produtos",
  "/clients": "Clientes", 
  "/suppliers": "Fornecedores",
  "/sales": "Vendas",
  "/inventory": "Controle de Estoque",
  "/fiscal-documents": "Documentos Fiscais",
  "/reports": "Relatórios",
  "/settings": "Configurações"
};

export default function Topbar() {
  const [location] = useLocation();
  const currentPageName = pageNames[location] || "Página";

  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between" data-testid="topbar">
      <div>
        <h2 className="text-2xl font-bold text-foreground" data-testid="text-page-title">{currentPageName}</h2>
        <p className="text-sm text-muted-foreground">
          {location === "/" ? "Visão geral do seu negócio" : `Gerencie ${currentPageName.toLowerCase()}`}
        </p>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors" data-testid="button-notifications">
          <Bell className="text-lg" />
          <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="text-notification-count">
            3
          </span>
        </button>
        
        {/* User Profile */}
        <div className="flex items-center space-x-3" data-testid="user-profile">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User className="text-primary-foreground text-sm" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-foreground" data-testid="text-username">Michel</p>
            <p className="text-xs text-muted-foreground">Administrador</p>
          </div>
          <ChevronDown className="text-muted-foreground text-xs" />
        </div>
      </div>
    </header>
  );
}
