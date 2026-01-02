import express from "express";
import {UserRegister} from "../controllers/register.js";
 
const authRoutes = express.Router();

authRoutes.post('/register', UserRegister);

export default authRoutes;