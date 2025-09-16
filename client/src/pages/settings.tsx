import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { 
  Settings as SettingsIcon, 
  Store, 
  Bell, 
  Shield, 
  Palette, 
  Database,
  Save
} from "lucide-react";

export default function Settings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    // Company settings
    companyName: "Loires Informática",
    companyDocument: "",
    companyEmail: "",
    companyPhone: "",
    companyAddress: "",
    
    // Notification settings
    emailNotifications: true,
    stockAlerts: true,
    salesReports: false,
    
    // System settings
    autoBackup: true,
    darkMode: false,
    language: "pt-BR",
    currency: "BRL",
    
    // Security settings
    sessionTimeout: 30,
    requirePasswordChange: false,
    twoFactorAuth: false
  });

  const handleSave = () => {
    // In a real app, this would save to backend
    toast({
      title: "Sucesso",
      description: "Configurações salvas com sucesso.",
    });
  };

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-6 space-y-6" data-testid="settings-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground">Gerencie as configurações do sistema</p>
        </div>
        
        <Button onClick={handleSave} data-testid="button-save-settings">
          <Save className="w-4 h-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Store className="w-5 h-5" />
              <span>Informações da Empresa</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Nome da Empresa</Label>
              <Input
                id="companyName"
                value={settings.companyName}
                onChange={(e) => updateSetting("companyName", e.target.value)}
                data-testid="input-company-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyDocument">CNPJ</Label>
              <Input
                id="companyDocument"
                placeholder="00.000.000/0000-00"
                value={settings.companyDocument}
                onChange={(e) => updateSetting("companyDocument", e.target.value)}
                data-testid="input-company-document"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyEmail">Email</Label>
              <Input
                id="companyEmail"
                type="email"
                placeholder="contato@empresa.com"
                value={settings.companyEmail}
                onChange={(e) => updateSetting("companyEmail", e.target.value)}
                data-testid="input-company-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyPhone">Telefone</Label>
              <Input
                id="companyPhone"
                placeholder="(11) 99999-9999"
                value={settings.companyPhone}
                onChange={(e) => updateSetting("companyPhone", e.target.value)}
                data-testid="input-company-phone"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyAddress">Endereço</Label>
              <Input
                id="companyAddress"
                placeholder="Endereço completo"
                value={settings.companyAddress}
                onChange={(e) => updateSetting("companyAddress", e.target.value)}
                data-testid="input-company-address"
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notificações</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificações por Email</Label>
                <p className="text-sm text-muted-foreground">
                  Receber notificações importantes por email
                </p>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => updateSetting("emailNotifications", checked)}
                data-testid="switch-email-notifications"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertas de Estoque</Label>
                <p className="text-sm text-muted-foreground">
                  Alertas quando produtos estiverem com estoque baixo
                </p>
              </div>
              <Switch
                checked={settings.stockAlerts}
                onCheckedChange={(checked) => updateSetting("stockAlerts", checked)}
                data-testid="switch-stock-alerts"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Relatórios de Vendas</Label>
                <p className="text-sm text-muted-foreground">
                  Relatórios automáticos de vendas mensais
                </p>
              </div>
              <Switch
                checked={settings.salesReports}
                onCheckedChange={(checked) => updateSetting("salesReports", checked)}
                data-testid="switch-sales-reports"
              />
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="w-5 h-5" />
              <span>Sistema</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Backup Automático</Label>
                <p className="text-sm text-muted-foreground">
                  Backup diário automático dos dados
                </p>
              </div>
              <Switch
                checked={settings.autoBackup}
                onCheckedChange={(checked) => updateSetting("autoBackup", checked)}
                data-testid="switch-auto-backup"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Modo Escuro</Label>
                <p className="text-sm text-muted-foreground">
                  Interface com tema escuro
                </p>
              </div>
              <Switch
                checked={settings.darkMode}
                onCheckedChange={(checked) => updateSetting("darkMode", checked)}
                data-testid="switch-dark-mode"
              />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="language">Idioma</Label>
              <select 
                id="language"
                className="w-full p-2 border border-border rounded-md bg-background text-foreground"
                value={settings.language}
                onChange={(e) => updateSetting("language", e.target.value)}
                data-testid="select-language"
              >
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en-US">English (US)</option>
                <option value="es-ES">Español</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Moeda</Label>
              <select 
                id="currency"
                className="w-full p-2 border border-border rounded-md bg-background text-foreground"
                value={settings.currency}
                onChange={(e) => updateSetting("currency", e.target.value)}
                data-testid="select-currency"
              >
                <option value="BRL">Real (R$)</option>
                <option value="USD">Dólar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>Segurança</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="sessionTimeout">Timeout da Sessão (minutos)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                min="5"
                max="120"
                value={settings.sessionTimeout}
                onChange={(e) => updateSetting("sessionTimeout", parseInt(e.target.value))}
                data-testid="input-session-timeout"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Exigir Troca de Senha</Label>
                <p className="text-sm text-muted-foreground">
                  Exigir troca de senha a cada 90 dias
                </p>
              </div>
              <Switch
                checked={settings.requirePasswordChange}
                onCheckedChange={(checked) => updateSetting("requirePasswordChange", checked)}
                data-testid="switch-password-change"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Autenticação de Dois Fatores</Label>
                <p className="text-sm text-muted-foreground">
                  Adicionar camada extra de segurança
                </p>
              </div>
              <Switch
                checked={settings.twoFactorAuth}
                onCheckedChange={(checked) => updateSetting("twoFactorAuth", checked)}
                data-testid="switch-two-factor"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="w-5 h-5" />
            <span>Gerenciamento de Dados</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" data-testid="button-export-data">
              <Database className="w-4 h-4 mr-2" />
              Exportar Dados
            </Button>
            
            <Button variant="outline" data-testid="button-import-data">
              <Database className="w-4 h-4 mr-2" />
              Importar Dados
            </Button>
            
            <Button variant="outline" data-testid="button-backup-now">
              <Database className="w-4 h-4 mr-2" />
              Backup Agora
            </Button>
            
            <Button variant="destructive" data-testid="button-clear-data">
              <Database className="w-4 h-4 mr-2" />
              Limpar Dados
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mt-4">
            <strong>Atenção:</strong> A limpeza de dados é irreversível. Certifique-se de fazer backup antes de prosseguir.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
