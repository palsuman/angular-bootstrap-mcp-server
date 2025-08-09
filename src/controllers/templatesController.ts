import { Request, Response } from "express";
import { widgetTemplates } from "../models/templates";

class TemplatesController {
  getTemplates(req: Request, res: Response) {
    res.json({
      categories: Object.keys(widgetTemplates),
      templates: widgetTemplates,
      description: "Use any template name in your /generate-artifact request.",
    });
  }
}

export default new TemplatesController();