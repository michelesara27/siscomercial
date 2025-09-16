export default function TopProducts() {
  const products = [
    {
      id: 1,
      name: "Mouse Gamer RGB",
      sales: 127,
      revenue: 12700,
      growth: 15
    },
    {
      id: 2,
      name: "Teclado Mecânico",
      sales: 89,
      revenue: 22250,
      growth: 8
    },
    {
      id: 3,
      name: "Headset Gamer",
      sales: 67,
      revenue: 8375,
      growth: -2
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm" data-testid="top-products">
      <h3 className="text-lg font-semibold text-foreground mb-4">Produtos Mais Vendidos</h3>
      <div className="space-y-4">
        {products.map((product, index) => (
          <div key={product.id} className="flex items-center justify-between" data-testid={`product-${product.id}`}>
            <div className="flex items-center space-x-3">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                index === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
              }`}>
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground" data-testid={`text-product-name-${product.id}`}>
                  {product.name}
                </p>
                <p className="text-xs text-muted-foreground" data-testid={`text-product-sales-${product.id}`}>
                  {product.sales} vendas
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground" data-testid={`text-product-revenue-${product.id}`}>
                R$ {product.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p className={`text-xs ${product.growth >= 0 ? 'text-green-600' : 'text-red-600'}`} data-testid={`text-product-growth-${product.id}`}>
                {product.growth >= 0 ? '+' : ''}{product.growth}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
