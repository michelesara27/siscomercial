import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Package, Plus, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Product, StockMovement } from "@shared/schema";

const stockMovementSchema = z.object({
  productId: z.string().min(1, "Produto é obrigatório"),
  type: z.enum(["in", "out"]),
  quantity: z.number().min(1, "Quantidade deve ser maior que 0"),
  reason: z.string().min(1, "Motivo é obrigatório"),
  reference: z.string().optional(),
});

type StockMovementForm = z.infer<typeof stockMovementSchema>;

export default function Inventory() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ["/api/products"],
    queryFn: api.getProducts,
  });

  const { data: lowStockProducts } = useQuery({
    queryKey: ["/api/products/low-stock"],
    queryFn: api.getLowStockProducts,
  });

  const { data: movements, isLoading: movementsLoading } = useQuery({
    queryKey: ["/api/stock/movements", selectedProduct],
    queryFn: () => api.getStockMovements(selectedProduct || undefined),
  });

  const form = useForm<StockMovementForm>({
    resolver: zodResolver(stockMovementSchema),
    defaultValues: {
      productId: "",
      type: "in",
      quantity: 1,
      reason: "",
      reference: "",
    },
  });

  const createMovementMutation = useMutation({
    mutationFn: api.createStockMovement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stock/movements"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products/low-stock"] });
      toast({
        title: "Sucesso",
        description: "Movimento de estoque registrado com sucesso.",
      });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao registrar movimento de estoque.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: StockMovementForm) => {
    createMovementMutation.mutate(data);
  };

  return (
    <div className="p-6 space-y-6" data-testid="inventory-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Controle de Estoque</h1>
          <p className="text-muted-foreground">Gerencie entradas e saídas de produtos</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-movement">
              <Plus className="w-4 h-4 mr-2" />
              Novo Movimento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Novo Movimento de Estoque</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="stock-movement-form">
                <FormField
                  control={form.control}
                  name="productId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Produto</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-movement-product">
                            <SelectValue placeholder="Selecione um produto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {products?.map((product: Product) => (
                            <SelectItem key={product.id} value={product.id}>
                              {product.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Movimento</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-movement-type">
                            <SelectValue placeholder="Selecione o tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="in">Entrada</SelectItem>
                          <SelectItem value="out">Saída</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantidade</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min="1" 
                          placeholder="0" 
                          {...field} 
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                          data-testid="input-movement-quantity"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Motivo</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-movement-reason">
                            <SelectValue placeholder="Selecione o motivo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="purchase">Compra</SelectItem>
                          <SelectItem value="adjustment">Ajuste</SelectItem>
                          <SelectItem value="return">Devolução</SelectItem>
                          <SelectItem value="damaged">Produto Danificado</SelectItem>
                          <SelectItem value="manual">Ajuste Manual</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="reference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Referência (opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Número da NF, pedido, etc." {...field} data-testid="input-movement-reference" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-2 pt-4">
                  <Button 
                    type="submit" 
                    disabled={createMovementMutation.isPending}
                    data-testid="button-save-movement"
                  >
                    {createMovementMutation.isPending ? "Salvando..." : "Registrar"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts && lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4" data-testid="low-stock-alert">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <h3 className="text-sm font-medium text-yellow-800">Produtos com Estoque Baixo</h3>
          </div>
          <div className="text-sm text-yellow-700">
            {lowStockProducts.map((product: Product) => (
              <div key={product.id} className="flex justify-between">
                <span>{product.name}</span>
                <span className="font-medium">{product.stock} unidades</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Product Filter */}
      <div className="flex items-center space-x-4">
        <div className="w-80">
          <Select onValueChange={setSelectedProduct} value={selectedProduct}>
            <SelectTrigger data-testid="select-filter-product">
              <SelectValue placeholder="Filtrar por produto" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos os produtos</SelectItem>
              {products?.map((product: Product) => (
                <SelectItem key={product.id} value={product.id}>
                  {product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stock Levels Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Níveis de Estoque</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Produto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Estoque Atual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Estoque Mínimo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {productsLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  </td>
                </tr>
              ) : products?.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground" data-testid="text-no-products">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              ) : (
                products?.map((product: Product) => (
                  <tr key={product.id} className="hover:bg-accent/50" data-testid={`row-stock-${product.id}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <Package className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <div className="text-sm font-medium text-foreground" data-testid={`text-stock-product-${product.id}`}>
                            {product.name}
                          </div>
                          <div className="text-sm text-muted-foreground">{product.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground" data-testid={`text-stock-current-${product.id}`}>
                      {product.stock}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground" data-testid={`text-stock-min-${product.id}`}>
                      {product.minStock}
                    </td>
                    <td className="px-6 py-4">
                      {product.stock <= product.minStock ? (
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                          Baixo
                        </span>
                      ) : product.stock <= product.minStock * 2 ? (
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                          Alerta
                        </span>
                      ) : (
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                          Normal
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Movements */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Movimentações de Estoque</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Data
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Produto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Quantidade
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Motivo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Referência
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {movementsLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  </td>
                </tr>
              ) : movements?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground" data-testid="text-no-movements">
                    Nenhuma movimentação encontrada.
                  </td>
                </tr>
              ) : (
                movements?.map((movement: StockMovement) => {
                  const product = products?.find((p: Product) => p.id === movement.productId);
                  return (
                    <tr key={movement.id} className="hover:bg-accent/50" data-testid={`row-movement-${movement.id}`}>
                      <td className="px-6 py-4 text-sm text-muted-foreground" data-testid={`text-movement-date-${movement.id}`}>
                        {new Date(movement.createdAt).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground" data-testid={`text-movement-product-${movement.id}`}>
                        {product?.name || "Produto não encontrado"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          {movement.type === "in" ? (
                            <TrendingUp className="w-4 h-4 text-green-600" />
                          ) : (
                            <TrendingDown className="w-4 h-4 text-red-600" />
                          )}
                          <span className={`text-sm font-medium ${
                            movement.type === "in" ? "text-green-600" : "text-red-600"
                          }`}>
                            {movement.type === "in" ? "Entrada" : "Saída"}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground" data-testid={`text-movement-quantity-${movement.id}`}>
                        {movement.quantity}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground" data-testid={`text-movement-reason-${movement.id}`}>
                        {movement.reason === "purchase" ? "Compra" :
                         movement.reason === "adjustment" ? "Ajuste" :
                         movement.reason === "return" ? "Devolução" :
                         movement.reason === "damaged" ? "Produto Danificado" :
                         movement.reason === "sale" ? "Venda" :
                         movement.reason === "manual" ? "Ajuste Manual" :
                         movement.reason}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground" data-testid={`text-movement-reference-${movement.id}`}>
                        {movement.reference || "-"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
