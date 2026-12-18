import { Router } from "express";
import ordersController from "./controllers/index.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";

const ordersRouter = Router();
const adminOnly = roleMiddleware("admin");

ordersRouter.post("/", ordersController.create);
ordersRouter.get("/", adminOnly, ordersController.getAll);
ordersRouter.get("/:id", adminOnly, ordersController.get);
ordersRouter.patch("/:id", adminOnly, ordersController.patch);
ordersRouter.delete("/:id", adminOnly, ordersController.delete);

export default ordersRouter;
