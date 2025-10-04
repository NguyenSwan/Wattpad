const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require("../models");
const { sendError } = require('../utils/errorHandler');
const { Op } = require('sequelize');

const userController = {
    //register
    async register(req, res, next) {
        const { username, email, password } = req.body;
        if(!username || !email || !password) {
            return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin' });
        }
        try {
            // Kiểm tra nếu username hoặc email đã tồn tại
            const existingUser = await User.findOne({ where: { [Op.or]: [{ username }, { email }] } });
            if (existingUser) {
                return res.status(400).json({ error: 'Username hoặc email đã được sử dụng' });
            }
            // Tạo người dùng mới
            const hashedPassword = await bcrypt.hash(password, 10);

            const newUser = await User.create({ 
                username, 
                email, 
                password: hashedPassword,
                avatar: null,
                bio: null 
            });

            const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

            res.json({ 
                message: 'Đăng ký thành công', 
                token,
                user: {
                    id: newUser.id,
                    username: newUser.username,
                    email: newUser.email
                }
            });
        } catch (error) {
            if (error.name === 'SequelizeUniqueConstraintError') {
                return sendError(res, 400, 'Username hoặc email đã tồn tại');
            }
            next(error);
        }
    },

    //login
    async login(req, res, next) {
        const { email, password } = req.body;
        if(!email || !password) {
            return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin' });
        }
        try {
            const user = await User.findOne({ where: { email } });
            if (!user) {
                return res.status(400).json({ error: 'Email hoặc mật khẩu không đúng' });
            }
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return sendError(res, 401, 'Password sai');
            }
            const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.json({
                message: 'Đăng nhập thành công',
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email
                }
            });
        } catch (error) {
            next(error);
        }
    },

    //get profile
    async getProfile(req, res, next) {
        try {
            const user = await User.findByPk(req.user.id, {
                attributes: { exclude: ['id', 'password', 'username', 'email', 'avatar', 'bio'] }
            });
            if (!user) {
                return sendError(res, 404, 'Người dùng không tồn tại');
            }
            res.json({ user });
        } catch (error) {
            next(error);
        }   
    },

    //getAllUsers
    async getAllUsers(req, res, next) {
        try {
            const users = await User.findAll({
                attributes: { exclude: ['id', 'username', 'password', 'email', 'avatar', 'bio'] }
            });
            res.json({ users });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = userController;