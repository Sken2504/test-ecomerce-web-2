import { Order } from '../models/order.model';

export class OrderRepository {
    private orders: Order[] = [];

    public async createOrder(orderData: Order): Promise<Order> {
        this.orders.push(orderData);
        return orderData;
    }

    public async getOrderById(orderId: string): Promise<Order | null> {
        const order = this.orders.find(order => order.id === orderId);
        return order || null;
    }

    public async getAllOrders(): Promise<Order[]> {
        return this.orders;
    }

    public async updateOrder(orderId: string, updatedData: Partial<Order>): Promise<Order | null> {
        const orderIndex = this.orders.findIndex(order => order.id === orderId);
        if (orderIndex === -1) return null;

        this.orders[orderIndex] = { ...this.orders[orderIndex], ...updatedData };
        return this.orders[orderIndex];
    }

    public async deleteOrder(orderId: string): Promise<boolean> {
        const orderIndex = this.orders.findIndex(order => order.id === orderId);
        if (orderIndex === -1) return false;

        this.orders.splice(orderIndex, 1);
        return true;
    }
}