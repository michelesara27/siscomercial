import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  ChartLine, 
  Users, 
  FileText, 
  ShoppingCart, 
  Warehouse, 
  BarChart3, 
  Settings,
  Store,
  ChevronDown,
  Box,
  User,
  Truck
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: ChartLine
  },
  {
    title: "Cadastros",
    icon: Users,
    submenu: [
      { title: "Produtos", href: "/products", icon: Box },
      { title: "Clientes", href: "/clients", icon: User },
      { title: "Fornecedores", href: "/suppliers", icon: Truck }
    ]
  },
  {
    title: "Documentos Fiscais",
    href: "/fiscal-documents",
    icon: FileText
  },
  {
    title: "Vendas",
    href: "/sales",
    icon: ShoppingCart
  },
  {
    title: "Controle de Estoque",
    href: "/inventory",
    icon: Warehouse
  },
  {
    title: "Relatórios",
    href: "/reports",
    icon: BarChart3
  },
  {
    title: "Configurações",
    href: "/settings",
    icon: Settings
  }
];

export default function Sidebar() {
  const [location] = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(["Cadastros"]);

  const toggleSubmenu = (title: string) => {
    setExpandedMenus(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <aside className="w-280 bg-sidebar border-r border-sidebar-border fixed left-0 top-0 h-screen overflow-y-auto" data-testid="sidebar">
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center space-x-3 mb-8" data-testid="logo">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Store className="text-primary-foreground text-lg" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-sidebar-foreground">Loires</h1>
            <p className="text-sm text-muted-foreground">Informática</p>
          </div>
        </div>
        
        {/* Navigation Menu */}
        <nav className="space-y-2" data-testid="navigation">
          {navigationItems.map((item) => {
            if (item.submenu) {
              const isExpanded = expandedMenus.includes(item.title);
              return (
                <div key={item.title} className="space-y-1">
                  <button 
                    className="sidebar-item flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium hover:bg-sidebar-accent transition-colors"
                    onClick={() => toggleSubmenu(item.title)}
                    data-testid={`button-toggle-${item.title.toLowerCase()}`}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </div>
                    <ChevronDown className={cn(
                      "text-xs transition-transform",
                      isExpanded && "rotate-180"
                    )} />
                  </button>
                  
                  {isExpanded && (
                    <div className="ml-6 space-y-1">
                      {item.submenu.map((subItem) => (
                        <Link key={subItem.href} href={subItem.href}>
                          <div className={cn(
                            "sidebar-item flex items-center space-x-3 px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent transition-colors",
                            isActive(subItem.href) && "active"
                          )} data-testid={`link-${subItem.title.toLowerCase()}`}>
                            <subItem.icon className="w-4 h-4" />
                            <span>{subItem.title}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link key={item.href} href={item.href!}>
                <div className={cn(
                  "sidebar-item flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium hover:bg-sidebar-accent transition-colors",
                  isActive(item.href!) && "active"
                )} data-testid={`link-${item.title.toLowerCase()}`}>
                  <item.icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
