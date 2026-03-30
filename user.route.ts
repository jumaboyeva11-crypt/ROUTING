import { Router } from "express";
import { UsersController, RoomController } from "./user.controllers";
import { rooms, room } from "./src.modules/room.db";

const router = Router();
const userController = new UsersController();
const roomController = new RoomController();

router.get("/users", (req, res) => userController.getAll(req, res));
router.get("/users/:id", (req, res) => userController.getOne(req, res));
router.post('/rooms', (req, res) => roomController.create(req, res));

export default router;
