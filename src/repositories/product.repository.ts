import { Product } from '../models/product.model';

export class ProductRepository {
    private products: Product[] = [];

    public async create(product: Product): Promise<Product> {
        this.products.push(product);
        return product;
    }

    public async findAll(): Promise<Product[]> {
        return this.products;
    }

    public async findById(id: string): Promise<Product | undefined> {
        return this.products.find(product => product.id === id);
    }

    public async update(id: string, updatedProduct: Product): Promise<Product | undefined> {
        const index = this.products.findIndex(product => product.id === id);
        if (index !== -1) {
            this.products[index] = { ...this.products[index], ...updatedProduct };
            return this.products[index];
        }
        return undefined;
    }

    public async delete(id: string): Promise<boolean> {
        const index = this.products.findIndex(product => product.id === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            return true;
        }
        return false;
    }
}