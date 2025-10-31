const { validateUser } = require('../src/services/userService');

describe('User Service Tests', () => {
  test('should validate a correct user object', () => {
    const user = { name: 'Ali', email: 'ali@gmail.com', age: 25 };
    expect(validateUser(user)).toBe(true);
  });

  test('should reject user with missing email', () => {
    const user = { name: 'Ali', age: 25 };
    expect(() => validateUser(user)).toThrow('Email required');
  });

  test('should reject user under 18 years', () => {
    const user = { name: 'Ali', email: 'ali@gmail.com', age: 16 };
    expect(() => validateUser(user)).toThrow('User must be 18 or older');
  });
});
