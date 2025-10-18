import { Request, Response } from "express";
import { createProductService, getProductService } from "../services/products-service";

export const getProduct = async (request: Request, response: Response) => {
    const data = await getProductService();

    response.status(data.statusCode).json(data.body);
}

export const postProduct = async (request: Request, response: Response) => {
    const content = request.body;

    const created = await createProductService(content)

    if(created === 1) {
        response.status(201).json({message: "produto cadastrado com sucesso"});
    } else if(created === 0) {
        response.status(400).json({message: "este produto já foi cadastrado"});
    } else {
        response.status(400).json({message: "nome, descrição e preço são atributos obrigatórios"});
    }
}