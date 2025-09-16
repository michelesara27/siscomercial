import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { Invoice } from "@shared/schema";

export default function PendingInvoices() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: invoices, isLoading } = useQuery({
    queryKey: ["/api/invoices/pending"],
    queryFn: api.getPendingInvoices,
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.updateInvoiceStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/invoices/pending"] });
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

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-sm" data-testid="pending-invoices-loading">
        <div className="p-6 border-b border-border">
          <Skeleton className="w-80 h-6" />
        </div>
        <div className="p-6 space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="w-full h-16" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm" data-testid="pending-invoices">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Notas Pendentes de Envio do mês de: {new Date().toLocaleDateString('pt-BR', { month: 'long' })}
          </h3>
          <Button 
            onClick={() => queryClient.invalidateQueries({ queryKey: ["/api/invoices/pending"] })}
            data-testid="button-refresh-invoices"
          >
            Atualizar
          </Button>
        </div>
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
            {invoices?.map((invoice: Invoice) => (
              <tr key={invoice.id} className="hover:bg-accent/50" data-testid={`row-invoice-${invoice.id}`}>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(invoice.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground" data-testid={`text-series-${invoice.id}`}>
                  {invoice.series}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground" data-testid={`text-number-${invoice.id}`}>
                  {invoice.number}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    invoice.model === 'NFe' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {invoice.model}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-foreground max-w-xs truncate" data-testid={`text-client-${invoice.id}`}>
                  {invoice.clientName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground" data-testid={`text-date-${invoice.id}`}>
                  {new Date(invoice.createdAt).toLocaleDateString('pt-BR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground text-right font-medium" data-testid={`text-total-${invoice.id}`}>
                  R$ {parseFloat(invoice.total).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {invoice.status === 'pending' && (
                    <Button
                      size="sm"
                      onClick={() => updateStatusMutation.mutate({ id: invoice.id, status: 'sent' })}
                      disabled={updateStatusMutation.isPending}
                      data-testid={`button-send-${invoice.id}`}
                    >
                      Enviar
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {(!invoices || invoices.length === 0) && (
        <div className="px-6 py-8 text-center">
          <p className="text-muted-foreground" data-testid="text-no-pending-invoices">
            Nenhuma nota fiscal pendente encontrada.
          </p>
        </div>
      )}
    </div>
  );
}
