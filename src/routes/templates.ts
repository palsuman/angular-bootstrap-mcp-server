import { Router } from "express";
import TemplatesController from "../controllers/templatesController";

const router = Router();

router.get("/", TemplatesController.getTemplates);

export default router;