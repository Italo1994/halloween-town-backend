import { Sequelize } from "sequelize";
import { Product } from "./models/product";

export const sequelize = new Sequelize(process.env.DATABASE!, process.env.DIALECT!, process.env.PASSWORD, {
  host: process.env.LOCALHOST,
  dialect: "postgres",
  logging: false,
});

// Inicializa o model
Product.initModel(sequelize);

// Sincroniza se quiser (para dev)
sequelize.sync({ alter: true }).then(() => {
  console.log("✅ Banco e modelos sincronizados com sucesso");
}).catch(console.error);

export { Product };
