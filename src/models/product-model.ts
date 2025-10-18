export interface ProductModel {
    id: number;
    name: string;
    description: string;
    price: number;
    img?: string;
    trending?: boolean;
}