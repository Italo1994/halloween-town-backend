import express, {json} from 'express';
import router from './routes';
import cors from 'cors'

function createApp() {
    const app = express();

    app.use(json());

    app.use(cors());

    app.use(cors({
        origin: "http://localhost:3001", // o domínio do seu front-end
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"]
    }));

    app.use("/api", router);

    return app;
}

export default createApp