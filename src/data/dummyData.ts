// src/data/dummyData.ts

import { Order, Product, User, Payment, OrderStatus, PaymentMethod } from '../types/models';

export const generateOrders = (): Order[] => {
  const statuses: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  const paymentMethods: PaymentMethod[] = ['CreditCard', 'PayPal', 'ApplePay', 'GooglePay'];
  const orders: Order[] = [];
  
  for (let i = 1; i <= 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    
    const itemQuantity = Math.floor(Math.random() * 3) + 1;
    const itemPrice = 29.99 + (i * 5);
    const subtotal = itemPrice * itemQuantity;
    const shipping = 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    orders.push({
      id: `ORD-${String(i).padStart(5, '0')}`,
      contact: { email: `customer${i}@example.com` },
      shippingAddress: {
        firstName: `John`,
        lastName: `Doe${i}`,
        address: `${100 + i} Main Street, Apt ${i}`,
        city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][i % 5],
        state: ['NY', 'CA', 'IL', 'TX', 'AZ'][i % 5],
        zipcode: `${10000 + i}`,
        country: 'USA',
        phoneNumber: `+1-555-${String(i).padStart(4, '0')}`
      },
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      items: [
        {
          productId: `PROD-${String(i).padStart(5, '0')}`,
          title: `Premium Product ${i}`,
          price: itemPrice,
          quantity: itemQuantity
        }
      ],
      subtotal: Number(subtotal.toFixed(2)),
      shipping,
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      user: `user${i}`,
      createdAt: date.toISOString()
    });
  }
  
  return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const generateProducts = (): Product[] => {
  const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Books', 'Sports & Outdoors', 'Toys', 'Beauty', 'Automotive'];
  const products: Product[] = [];
  
  for (let i = 1; i <= 50; i++) {
    products.push({
      id: `PROD-${String(i).padStart(5, '0')}`,
      title: `Premium Product ${i}`,
      description: `This is a high-quality product with excellent features. Product ${i} offers great value and performance for customers looking for the best in ${categories[i % categories.length]}.`,
      price: Number((19.99 + (i * 2.5)).toFixed(2)),
      images: [
        `https://via.placeholder.com/400x400/4F46E5/ffffff?text=Product+${i}`,
        `https://via.placeholder.com/400x400/7C3AED/ffffff?text=Alt+View+${i}`
      ],
      category: categories[i % categories.length],
      stock: Math.floor(Math.random() * 100) + 10,
      variants: [
        { type: 'Size', options: ['Small', 'Medium', 'Large', 'X-Large'] },
        { type: 'Color', options: ['Black', 'White', 'Blue', 'Red', 'Green'] }
      ],
      rating: Number((3.5 + Math.random() * 1.5).toFixed(1)),
      reviews: Math.floor(Math.random() * 200) + 10
    });
  }
  
  return products;
};

export const generateUsers = (): User[] => {
  const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Edward', 'Fiona', 'George', 'Hannah', 'Isaac', 'Julia'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  const users: User[] = [];
  
  for (let i = 1; i <= 30; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    
    users.push({
      id: `USER-${String(i).padStart(5, '0')}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
      firstName,
      lastName,
      roles: i <= 3 ? ['admin', 'user'] : ['user']
    });
  }
  
  return users;
};

export const generatePayments = (orders: Order[]): Payment[] => {
  return orders.map(order => ({
    id: `PAY-${order.id.split('-')[1]}`,
    orderId: order.id,
    amount: order.total,
    method: order.paymentMethod,
    createdAt: order.createdAt,
    status: order.status === 'cancelled' ? 'refunded' : order.status === 'delivered' ? 'completed' : 'pending'
  }));
};