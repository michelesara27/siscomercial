import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { FileText, Send, Eye } from "lucide-react";
import type { Invoice } from "@shared/schema";

export default function FiscalDocuments() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: invoices, isLoading } = useQuery({
    queryKey: ["/api/invoices"],
    queryFn: api.getInvoices,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.updateInvoiceStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/invoices"] });
      toast({
        title: "Sucesso",
        description: "Status da nota fiscal atualizado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao atualizar status da nota fiscal.",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { class: string; label: string }> = {
      pending: { class: "status-pendente", label: "PENDENTE" },
      sent: { class: "status-sent", label: "ENVIADA" },
      paid: { class: "status-pago", label: "PAGA" },
      rejected: { class: "status-rejected", label: "REJEITADA" }
    };

    const statusInfo = statusMap[status] || statusMap.pending;
    return (
      <span className={`status-badge ${statusInfo.class}`}>
        {statusInfo.label}
      </span>
    );
  };

  const getModelBadge = (model: string) => {
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${
        model === 'NFe' ? 'bg-blue-100 text-blue-800' : 
        model === 'NFCe' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {model}
      </span>
    );
  };

  return (
    <div className="p-6 space-y-6" data-testid="fiscal-documents-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Documentos Fiscais</h1>
          <p className="text-muted-foreground">Gerencie notas fiscais e documentos</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <FileText className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pendentes</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-pending-count">
                {invoices?.filter((i: Invoice) => i.status === 'pending').length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Send className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Enviadas</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-sent-count">
                {invoices?.filter((i: Invoice) => i.status === 'sent').length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total do Mês</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-month-total">
                R$ {invoices?.reduce((sum: number, invoice: Invoice) => {
                  const invoiceDate = new Date(invoice.createdAt);
                  const currentMonth = new Date().getMonth();
                  const currentYear = new Date().getFullYear();
                  
                  if (invoiceDate.getMonth() === currentMonth && invoiceDate.getFullYear() === currentYear) {
                    return sum + parseFloat(invoice.total);
                  }
                  return sum;
                }, 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) || '0,00'}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Geral</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-total-count">
                {invoices?.length || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Notas Fiscais</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr className="text-left">
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Série</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Número</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Modelo</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Cliente</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Emissão</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider text-right">Valor Total</th>
                <th className="px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  </td>
                </tr>
              ) : invoices?.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-muted-foreground" data-testid="text-no-invoices">
                    Nenhuma nota fiscal encontrada.
                  </td>
                </tr>
              ) : (
                invoices?.map((invoice: Invoice) => (
                  <tr key={invoice.id} className="hover:bg-accent/50" data-testid={`row-invoice-${invoice.id}`}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(invoice.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground" data-testid={`text-invoice-series-${invoice.id}`}>
                      {invoice.series}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground" data-testid={`text-invoice-number-${invoice.id}`}>
                      {invoice.number}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getModelBadge(invoice.model)}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground max-w-xs truncate" data-testid={`text-invoice-client-${invoice.id}`}>
                      {invoice.clientName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-invoice-date-${invoice.id}`}>
                      {new Date(invoice.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground text-right font-medium" data-testid={`text-invoice-total-${invoice.id}`}>
                      R$ {parseFloat(invoice.total).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        data-testid={`button-view-${invoice.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      {invoice.status === 'pending' && (
                        <Button
                          size="sm"
                          onClick={() => updateStatusMutation.mutate({ id: invoice.id, status: 'sent' })}
                          disabled={updateStatusMutation.isPending}
                          data-testid={`button-send-${invoice.id}`}
                        >
                          <Send className="w-4 h-4 mr-1" />
                          Enviar
                        </Button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
