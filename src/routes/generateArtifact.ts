import { Router } from "express";
import GenerateArtifactController from "../controllers/generateArtifactController";

const router = Router();

router.post("/", GenerateArtifactController.generateArtifact);

export default router;