const router =
require("express").Router();

const {
 register,
 login,
 profile
}
=
require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.get("", (req, res) => { 
    res.send("Auth Service Running")
})

router.post(
 "/register",
 register
);

router.post(
 "/login",
 login
);

router.get('/profile',authMiddleware,profile)

module.exports = router;