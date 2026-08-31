import { Router } from "express";
import todoController from "#resources/todo/todo.controller.js";
import validate from "#resources/todo/todo.validation.js";
import validationMiddleware from "#middleware/validation.middleware.js";

const router = Router();

router.get("/todos", todoController.index);

router.post("/todos", validationMiddleware(validate.create), todoController.store);

export default router;