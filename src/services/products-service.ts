import { createProduct, findAllProducts, getAllProducts } from "../repositories/products-repository"
import { noContent, ok } from "../utils/http-helper"


export const getProductService = async () => {
    const data = await getAllProducts();
    let content = null;

    if(data) {
        content = await ok(data);
    } else {
        content = await noContent();
    }

    return content;
}

export const createProductService = async (product: any) => {
    const data = await createProduct(product);

    return data;
}