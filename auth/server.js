import env from "dotenv";
env.config();

import express from 'express';
import authRoutes from './routes/auth.js';
import db from "./utils/db.js";

const app = express()
const PORT = process.env.PORT || 4000; 

app.use(express.json());

// DBConnection
const DBConnection = async () =>{
  try {
    await db.query("Select 1");
    console.log("DB Connected Successfully");
  } catch (error) {
    console.error("DB not Connected", error.message);
  }
};
DBConnection();



app.get('/', (req, res) => {
  res.send('Hello World')
})
app.use('/auth',authRoutes);

app.listen(3000, () => {
  console.log(`Server is running on ${PORT}`);
})