import express from "express";
import { routes } from "./routes/index.js";
import { ErrorHandling } from "./middlewares/error-handling.js";

const app = express();

app.use(express.json());
app.use(routes);

app.use(ErrorHandling);

export { app };
