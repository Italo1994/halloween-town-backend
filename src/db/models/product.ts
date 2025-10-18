import { Model, DataTypes, Sequelize, Optional } from "sequelize";

// 1️⃣ Define os atributos do model
export interface ProductAttributes {
  id?: number;
  name: string;
  description?: string;
  price: number;
  imgSource?: string;
  trending?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2️⃣ Define quais campos são opcionais na criação
export type ProductCreationAttributes = Optional<ProductAttributes, "id">;

// 3️⃣ Define a classe tipada
export class Product extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes {
  public id!: number;
  public name!: string;
  public description?: string;
  public price!: number;
  public imgSource?: string;
  public trending?: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // 👇 Método opcional para definir associações
  static associate(models: any) {
    // Defina associações aqui se precisar
  }

  // 👇 Método de inicialização (substitui o export function)
  static initModel(sequelize: Sequelize): typeof Product {
    Product.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        description: {
          type: DataTypes.STRING,
        },
        price: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
        imgSource: {
          type: DataTypes.STRING,
          allowNull: true
        },
        trending: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
      },
      {
        sequelize,
        modelName: "Product",
        tableName: "products",
        timestamps: true,
      }
    );

    return Product;
  }
}
