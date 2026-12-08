import express from "express";
import { PORT, NODE_ENV } from "./config/env.js"
import authRouter from "./routes/auth.routes.js"
import blogRoutes from "./routes/blogs.routes.js";
import connectToDatabase from "./database/mongodb.js";
import cors from "cors";

const app = express();

app.use(cors({
    origin : "http://localhost:3000"
}))

app.use(express.json());


app.use('/api/auth', authRouter);
app.use('/api/blogs', blogRoutes);


app.get('/', (req, res)=>{
    res.send("Hello world")
})

try{app.listen(PORT, ()=>{
    console.log(`Backend is running succesfully on port ${PORT} and in ${NODE_ENV} environment`);
    connectToDatabase();
})}catch(error){
    console.error("backend is not running");
}

export default app;