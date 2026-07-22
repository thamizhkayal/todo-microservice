const User = require('./../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { generateAccessToken, generateRefreshToken } = require('../utils/token')
const redisClient = require('../config/redis')

// register
exports.register = async (req, res) => {
    try {
        const { email, password } = req.body

        const existing = await User.findOne({ email })

        if (existing) {
            return res.status(400).json({ message: 'User exists' })
        }

        const hashed = await bcrypt.hash(password, 10)

        const user = await User.create({
            email,
            password: hashed,
        })

        res.status(201).json(user)
    } catch (err) {
        res.status(500).json(err)
    }
}

// login

exports.login = async (req, res) => {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
        return res.status(401).json({
            message: 'Invalid email or password',
        })
    }

    const match = await bcrypt.compare(password, user.password)

    if (!match) {
        return res.status(401)
    }

    const token = generateAccessToken({
        userId: user._id,
        role: user.role,
    })

    const refreshToken = generateRefreshToken({ userId: user._id, role: user.role })
    try {
        await redisClient.set(`refresh:${user._id}`, refreshToken, {
            EX: 60 * 60 * 24 * 7, // 7 days
        })
    } catch (err) {
        console.log('redis error =======>', err.message)
    }
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    res.json({ token })
}

// profile
exports.profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password')
        return res.json({ user, testing: 'my ' })
    } catch (err) {
        return res.status(500).json(err)
    }
}

exports.refreshToken = async (req, res) => {
    try {
        const refresh = req.cookies.refreshToken

        if (!refresh) {
            return res.status(401).json({ message: 'Invalid Refresh Token' })
        }

        const decoded = jwt.verify(refresh, process.env.REFRESH_SECRET)

        // redis comparing token
        const redisRefresh = await redisClient.get(`refresh:${decoded.userId}`)
        if (!redisRefresh || redisRefresh !== refresh) {
            return res.status(401).json({
                message: 'Invalid Refresh Token',
            })
        }
        const user = await User.findById(decoded.userId)

        if (!user) {
            return res.status(401).json({ message: 'User not exist' })
        }

        const access = generateAccessToken({ userId: decoded.userId, role: decoded.role })
        const refreshToken = generateRefreshToken({ userId: user._id, role: user.role })
        try {
            await redisClient.set(`refresh:${user._id}`, refreshToken, {
                EX: 60 * 60 * 24 * 7, // 7 days
            })
        } catch (err) {
            console.log('redis error =======>', err.message)
            return res.status(500).json({
                message: 'Authentication service unavailable',
            })
        }
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        return res.json({
            accessToken: access,
        })
    } catch (err) {
        return res.status(401).json({ message: 'Invalid Refresh Token' })
    }
}

exports.logout = async (req, res) => {
    try {
        await redisClient.del(`refresh:${req.user.userId}`)
    } catch (err) {
        console.log('redis error =======>', err.message)
    }
    res.clearCookie('refreshToken')
    res.json({ message: 'logout successfully' })
}
