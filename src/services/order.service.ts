import { Order } from '../models/order.model';
import { OrderRepository } from '../repositories/order.repository';

export class OrderService {
    private orderRepository: OrderRepository;

    constructor() {
        this.orderRepository = new OrderRepository();
    }

    async createOrder(orderData: Partial<Order>): Promise<Order> {
        const newOrder = await this.orderRepository.create(orderData);
        return newOrder;
    }

    async getOrderById(orderId: string): Promise<Order | null> {
        const order = await this.orderRepository.findById(orderId);
        return order;
    }

    async getAllOrders(): Promise<Order[]> {
        const orders = await this.orderRepository.findAll();
        return orders;
    }

    async updateOrder(orderId: string, updateData: Partial<Order>): Promise<Order | null> {
        const updatedOrder = await this.orderRepository.update(orderId, updateData);
        return updatedOrder;
    }

    async deleteOrder(orderId: string): Promise<boolean> {
        const result = await this.orderRepository.delete(orderId);
        return result;
    }
}