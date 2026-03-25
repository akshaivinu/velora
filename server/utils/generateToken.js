import jwt from 'jsonwebtoken'

export const generateAccessToken = (id) => {
    return jwt.sign({ id }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: 1000 * 60 * 15
    })
}

export const generateRefreshToken = (id) => {
    return jwt.sign({ id },  process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: 1000 * 60 * 60 * 30
    })
}