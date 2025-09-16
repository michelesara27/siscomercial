import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2 } from "lucide-react";
import { z } from "zod";
import type { Product, Client } from "@shared/schema";

const saleItemSchema = z.object({
  productId: z.string().min(1, "Produto é obrigatório"),
  productName: z.string(),
  quantity: z.number().min(1, "Quantidade deve ser maior que 0"),
  unitPrice: z.string(),
  total: z.string(),
});

const saleFormSchema = z.object({
  clientId: z.string().optional(),
  clientName: z.string().min(1, "Nome do cliente é obrigatório"),
  paymentMethod: z.string().optional(),
  notes: z.string().optional(),
  items: z.array(saleItemSchema).min(1, "Adicione pelo menos um item"),
});

type FormData = z.infer<typeof saleFormSchema>;

interface SaleFormProps {
  onSuccess?: () => void;
}

export default function SaleForm({ onSuccess }: SaleFormProps) {
  const [items, setItems] = useState<any[]>([]);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: products } = useQuery({
    queryKey: ["/api/products"],
    queryFn: api.getProducts,
  });

  const { data: clients } = useQuery({
    queryKey: ["/api/clients"],
    queryFn: api.getClients,
  });

  const form = useForm<FormData>({
    resolver: zodResolver(saleFormSchema),
    defaultValues: {
      clientId: "",
      clientName: "",
      paymentMethod: "",
      notes: "",
      items: [],
    },
  });

  const createMutation = useMutation({
    mutationFn: api.createSale,
    onSuccess: async () => {
      // Force refetch the sales data after successful creation
      await queryClient.invalidateQueries({ queryKey: ["/api/sales"] });
      await queryClient.refetchQueries({ queryKey: ["/api/sales"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/dashboard/metrics"] });
      await queryClient.invalidateQueries({ queryKey: ["/api/products"] }); // Update stock
      toast({
        title: "Sucesso",
        description: "Venda criada com sucesso.",
      });
      onSuccess?.();
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao criar venda.",
        variant: "destructive",
      });
    },
  });

  const addItem = () => {
    setItems([...items, {
      productId: "",
      productName: "",
      quantity: 1,
      unitPrice: "0.00",
      total: "0.00"
    }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };

    if (field === "productId" && value) {
      const product = products?.find((p: Product) => p.id === value);
      if (product) {
        updatedItems[index].productName = product.name;
        updatedItems[index].unitPrice = product.price;
        updatedItems[index].total = (parseFloat(product.price) * updatedItems[index].quantity).toFixed(2);
      }
    }

    if (field === "quantity" || field === "unitPrice") {
      const quantity = field === "quantity" ? value : updatedItems[index].quantity;
      const unitPrice = field === "unitPrice" ? value : updatedItems[index].unitPrice;
      updatedItems[index].total = (parseFloat(unitPrice) * quantity).toFixed(2);
    }

    setItems(updatedItems);
  };

  const onSubmit = (data: FormData) => {
    if (items.length === 0) {
      toast({
        title: "Erro",
        description: "Adicione pelo menos um item à venda.",
        variant: "destructive",
      });
      return;
    }

    const total = items.reduce((sum, item) => sum + parseFloat(item.total), 0);

    const saleData = {
      sale: {
        ...data,
        total: total.toFixed(2),
        status: "completed"
      },
      items: items.map(item => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        total: item.total
      }))
    };

    createMutation.mutate(saleData);
  };

  const total = items.reduce((sum, item) => sum + parseFloat(item.total || "0"), 0);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="sale-form">
        {/* Client Information */}
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="clientId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cliente</FormLabel>
                <Select onValueChange={(value) => {
                  field.onChange(value);
                  const client = clients?.find((c: Client) => c.id === value);
                  if (client) {
                    form.setValue("clientName", client.name);
                  }
                }}>
                  <FormControl>
                    <SelectTrigger data-testid="select-sale-client">
                      <SelectValue placeholder="Selecione um cliente" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {clients?.map((client: Client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.name}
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
            name="clientName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome do Cliente</FormLabel>
                <FormControl>
                  <Input placeholder="Digite o nome do cliente" {...field} data-testid="input-sale-client-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="paymentMethod"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Forma de Pagamento</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-sale-payment">
                    <SelectValue placeholder="Selecione a forma de pagamento" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="cash">Dinheiro</SelectItem>
                  <SelectItem value="credit_card">Cartão de Crédito</SelectItem>
                  <SelectItem value="debit_card">Cartão de Débito</SelectItem>
                  <SelectItem value="pix">PIX</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Itens da Venda</h3>
            <Button type="button" onClick={addItem} data-testid="button-add-item">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Item
            </Button>
          </div>

          {items.map((item, index) => (
            <div key={index} className="grid grid-cols-12 gap-2 items-end p-4 border rounded-lg">
              <div className="col-span-4">
                <label className="text-sm font-medium">Produto</label>
                <Select onValueChange={(value) => updateItem(index, "productId", value)}>
                  <SelectTrigger data-testid={`select-item-product-${index}`}>
                    <SelectValue placeholder="Selecione um produto" />
                  </SelectTrigger>
                  <SelectContent>
                    {products?.filter((p: Product) => p.active).map((product: Product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-2">
                <label className="text-sm font-medium">Qtd</label>
                <Input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, "quantity", parseInt(e.target.value) || 1)}
                  data-testid={`input-item-quantity-${index}`}
                />
              </div>

              <div className="col-span-2">
                <label className="text-sm font-medium">Preço Unit.</label>
                <Input
                  type="number"
                  step="0.01"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(index, "unitPrice", e.target.value)}
                  data-testid={`input-item-price-${index}`}
                />
              </div>

              <div className="col-span-3">
                <label className="text-sm font-medium">Total</label>
                <Input
                  value={`R$ ${parseFloat(item.total || "0").toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
                  disabled
                  data-testid={`text-item-total-${index}`}
                />
              </div>

              <div className="col-span-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(index)}
                  data-testid={`button-remove-item-${index}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Observações</FormLabel>
              <FormControl>
                <Textarea placeholder="Observações sobre a venda" {...field} data-testid="input-sale-notes" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Total */}
        <div className="flex justify-between items-center text-lg font-semibold border-t pt-4">
          <span>Total da Venda:</span>
          <span data-testid="text-sale-total">
            R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <div className="flex gap-2 pt-4">
          <Button 
            type="submit" 
            disabled={createMutation.isPending || items.length === 0}
            data-testid="button-save-sale"
          >
            {createMutation.isPending ? "Salvando..." : "Criar Venda"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
