module.exports = (...role) => { 
    return (req, res, next) => { 
        try {
            if (role.includes(req.user.role)) {
                next()
            } else { 
                 res.json({ message: 'something went wrong' })
            }

        } catch (err) { 
            res.json({"message":"something went wrong"})
        }
      
    }
}