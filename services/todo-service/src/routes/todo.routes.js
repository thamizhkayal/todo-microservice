const router =
require("express").Router();

const {
createTodo,deleteTodo,getTodos,updateTodo
}
=
require("../controllers/todo.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
 "/",
 authMiddleware,
 createTodo
);

router.get(
 "/",
 authMiddleware,
 getTodos
);

router.put(
 "/:id",
 authMiddleware,
 updateTodo
);

router.delete(
 "/:id",
 authMiddleware,
 deleteTodo
);

module.exports = router