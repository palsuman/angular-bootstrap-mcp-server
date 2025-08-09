import { Router } from "express";
import HelpController from "../controllers/helpController";

const router = Router();

router.get("/", HelpController.getHelp);

export default router;