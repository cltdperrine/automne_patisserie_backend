import { Router } from "express";
import usersController from "./controllers/index.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";

const usersRouter = Router();

usersRouter.use(roleMiddleware("admin"));

usersRouter.post("/", usersController.create);
usersRouter.get("/:id", usersController.get);
usersRouter.get("/", usersController.getAll);
usersRouter.delete("/:id", usersController.delete);
usersRouter.patch("/:id", usersController.patch);

export default usersRouter;
