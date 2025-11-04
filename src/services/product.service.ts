import { Product } from '../models/product.model';
import { ProductRepository } from '../repositories/product.repository';

export class ProductService {
    private productRepository: ProductRepository;

    constructor() {
        this.productRepository = new ProductRepository();
    }

    async createProduct(productData: Partial<Product>): Promise<Product> {
        const newProduct = await this.productRepository.create(productData);
        return newProduct;
    }

    async getProductById(productId: string): Promise<Product | null> {
        const product = await this.productRepository.findById(productId);
        return product;
    }

    async updateProduct(productId: string, productData: Partial<Product>): Promise<Product | null> {
        const updatedProduct = await this.productRepository.update(productId, productData);
        return updatedProduct;
    }

    async deleteProduct(productId: string): Promise<boolean> {
        const result = await this.productRepository.delete(productId);
        return result;
    }

    async getAllProducts(): Promise<Product[]> {
        const products = await this.productRepository.findAll();
        return products;
    }
}