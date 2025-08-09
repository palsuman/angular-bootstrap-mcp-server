import { Router } from "express";
import GenerateAppController from "../controllers/generateAppController";

const router = Router();

router.post("/", GenerateAppController.generateApp);

export default router;