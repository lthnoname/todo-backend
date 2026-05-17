import User from '../models/User.Model.js';
import { generateToken } from '../utils/jwt.js';

//Đăng ký
const register = async (req, res, next) =>{
    try{
        const{username, email, password} = req.body;
        
        if (!username || !email || !password) {
            return res.status(400).json({message: 'Cần nhập username, email, password'});
        }
        
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if(existingUser){
            const message = existingUser.email === email ? 'Email đã được sử dụng' : 'Tên người dùng đã tồn tại';
            return res.status(400).json({message});
        }

        const user = await User.create({username, email, password});
        
        const token = generateToken(user._id);
        
        res.status(201).json({
            message: 'Đăng ký thành công',
            token,
            user: {id: user._id, username: user.username, email: user.email}
        });
    }catch(error){
        next(error);
    }
}

const login = async (req, res, next) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email}).select('+password');
        if(!user || !(await user.comparePassword(password))){
            return res.status(401).json({message: 'Email hoặc mật khẩu không đúng'});
        }

        const token = generateToken(user._id);
        res.json({
            message: "Đăng nhập thành công",
            token,
            user: {id: user._id, username: user.username, email: user.email}
        });
    }catch(error){
        next(error);
    }
};

// Lấy thông tin user hiện tại
const getMe = async (req, res, next) => {
  try {
    res.json({ user: { id: req.user._id, username: req.user.username, email: req.user.email } });
  } catch (error) {
    next(error);
  }
};

export { register, login, getMe };