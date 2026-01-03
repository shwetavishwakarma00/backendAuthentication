import db from "../utils/db.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const UserRegister = async(req, res)=>{
    try {
        const {name, email, password, role} = req.body;

        if (!name || !email || !password){
            return res.status(400).json({message: "All fields required"});      //Adding validations
        }


        const [existUser] = await db.execute(
            "SELECT id from users WHERE email = ?",
            [email]
        );
        if (existUser.length > 0){
            return res.status(409).json({success:false, message:"user already exist"});
        }

        // hash passwrod
        const hashedPassword = await bcrypt.hash(password, 10);


        await db.execute(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [name, email, hashedPassword, role || "user" ]
        );
        res.status(201).json({message: "user registered successfully"});

    } catch (error) {
        res.status(500).json({message: "server error"});
    }
}



 export const Userlogin = async(req, res) => {
    try {
        const {email, password} = req.body;

        const [users] = await db.execute(                         //users is an array
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0){                           //tells how many items in array
            return res.status(401).json({message:"Invalid credentials"});
        }
        const user = users[0];

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch){
            return res.status(401).json({message: "Invalid credentials"});
        }

        // jwt token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
                email:user.email,
            },
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRE}
        );
        res.json({
            success: true,
            token,
            user:{
                id: user.id,
                name:user.name,
                role:user.role
            }
        })


    } catch (error) {
        res.status(500).json({message: "server error"})
    }
}
