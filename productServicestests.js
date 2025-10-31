const { updateStock, getLowStockProducts } = require('../src/services/productService');

describe('Product Service Tests', () => {
  test('should update product stock correctly', () => {
    const product = { name: 'Soap', stock: 10 };
    const updated = updateStock(product, 5);
    expect(updated.stock).toBe(15);
  });

  test('should reject negative stock quantity', () => {
    const product = { name: 'Soap', stock: 10 };
    expect(() => updateStock(product, -20)).toThrow('Invalid stock quantity');
  });

  test('should identify low stock products', () => {
    const products = [
      { name: 'Milk', stock: 2 },
      { name: 'Rice', stock: 10 },
    ];
    const lowStock = getLowStockProducts(products, 5);
    expect(lowStock).toEqual([{ name: 'Milk', stock: 2 }]);
  });
});
