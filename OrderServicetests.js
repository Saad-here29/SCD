const { createOrder } = require('../src/services/orderService');

describe('Order Service Tests', () => {
  test('should create order with valid data', () => {
    const result = createOrder({ productId: 1, quantity: 2, stock: 10 });
    expect(result.success).toBe(true);
  });

  test('should reject order with insufficient stock', () => {
    expect(() => createOrder({ productId: 1, quantity: 15, stock: 10 }))
      .toThrow('Insufficient stock');
  });

  test('should reject order with invalid quantity', () => {
    expect(() => createOrder({ productId: 1, quantity: -5, stock: 10 }))
      .toThrow('Invalid quantity');
  });
});
