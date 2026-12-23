import {User} from '../models/User.js';
import bcrypt from 'bcrypt';
import Trycatch from '../utils/Trycatch.js';

export const registerUser = Trycatch(async(req,res)=>{
    const {name,email,password} = req.body ?? {};

    if(typeof name !== 'string' ||
       typeof email !== 'string' ||
       typeof password !== 'string' 
    ){
        return res.status(400).json({
            message: 'Name, email and password must be string'
        });
    }

    if(!name.trim() || !email.trim() || !password.trim()){
        return res.status(400).json({
            message: 'Please fill all the fields'
        });
    }

if(password.length < 8){
    return res.status(400).json({
        message: "Password must be at least 8 characters "
    })
}
if (Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({
        message: "Password must not exceed 72 bytes"
    });
}

const normalizedEmail = email.trim().toLowerCase();
let user = await User.findOne({email: normalizedEmail});
if(user){
    return res.status(409).json({
        message: 'User already exists'
    })
}


const hashPassword = await bcrypt.hash(password,10);
user = await User.create({
    name,
    email: normalizedEmail,
    password:hashPassword
});
res.status(201).json({
    message: "User registered successfully",
    user:{
        _id: user._id,
        name: user.name,
        email: user.email
    }
});
});