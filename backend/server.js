import express from 'express';
const app = express();
import cors from "cors";
import connectToDatabase from './config/db.js';
import routes from "./routes/index.js"

import 'dotenv/config';
const port = process.env.PORT || 3000;

app.use(express.json())
app.use(cors());
connectToDatabase();

app.use("/api", routes)


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})
