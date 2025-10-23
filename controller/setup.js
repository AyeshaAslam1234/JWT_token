const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const signup = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) return res.json({ message: "user already exists" });

        const hashedpassword = await bcrypt.hash(password, 10);

        user = new User({ name, email, password: hashedpassword });
        await user.save();
        const userdata = ({
            _id: user._id,
            name: user.name,
            email: user.email,
            password: user.password
        });
        res.status(201).json({ message: "User Register Successfully", user: userdata });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "internal server error", details: error.message });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            res.status(404).json({ message: "invalid credentials" });
        }
        const matchpass = await bcrypt.compare(password, user.password);
        if (!matchpass) {
            res.status(404).json({ message: "invalid credentials" });
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        const userdata = ({
            _id: user._id,
            name: user.name,
            email: user.email,
            token
        });
        res.status(201).json({ msg: " User  Login Successfully", user: userdata });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error", details: error.message });
    }
};

const me = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
};


module.exports = { signup, login, me };

