import express from "express";
import cors from "cors";
import rutasProd from "./src/routes/products.routes.js";
import rutasLog from "./src/routes/auth.routes.js";
import {authentication} from "./src/middleware/authentication.js";
const  app=express();
const   PORT=process.env.PORT || 3000;

const corsConfig = {
    origin: ['http://localhost:3000', 'https://myproductiondomain.com'],
    methods: ['GET','POST','PUT','DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposeHeaders: ['Content-Length'],
    credentials: true,
    maxAge: 600,
    optionsSuccessStatus: 204
};
app.use(cors(corsConfig));
app.use(express.json());
app.use("/api",rutasLog)
app.use(authentication);
app.use((req, res, next) => {
    console.log(`${req.method} request for '${req.url}' - ${JSON.stringify(req.body)}`);
    next();
});
app.use("/api",rutasProd);
app.use((req,res,next)=>{
    res.status(404).send({error:"Endpoint no encontrado"});
});
app.listen(PORT,()=>{
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});