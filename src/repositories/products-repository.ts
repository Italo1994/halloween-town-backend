import { ProductModel } from "../models/product-model";
import {Product} from '../db'


const database: ProductModel[] = [
    {
        id: 1,
        name: "pumpkin costume",
        description: "a costume of pumpkin for halloween",
        price: 120,
        img: "/assets/costume1.png",
        trending: true
    },
    {
        id: 2,
        name: "scheletton costume",
        description: "a costume of zebra for halloween",
        price: 130,
        img: "/assets/costume2.png",
        trending: true
    },
    {
        id: 3,
        name: "zebra costume",
        description: "a costume of scheleton for halloween",
        price: 120,
        img: "/assets/costume3.png",
        trending: true
    },
    {
        id: 4,
        name: "hocus pocus costume",
        description: "a costume of hocus pocus for halloween",
        price: 120,
        img: "/assets/costume4.png",
        trending: false
    },
    {
        id: 5,
        name: "hocus pocus costume",
        description: "a costume of werewolf for halloween",
        price: 160,
        img: "/assets/costume5.png",
        trending: false
    },
]

export const findAllProducts = async (): Promise<ProductModel[]> => {
    return database;
}

export const getAllProducts = async () => {
    return await Product.findAll();
}

export const createProduct = async (product: any) => {
    const { name, description, price } = product;
    
    const productAlreadyExists = await Product.findOne({where: {name}});

    if(productAlreadyExists) {
        return 0;
    } else if(!name || !description || !price) {
        return -1;
    } else {
        await Product.create({name, description, price});
        return 1;
    }
}