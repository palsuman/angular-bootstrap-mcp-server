import { Request, Response } from "express";

class HelpController {
  getHelp(req: Request, res: Response) {
    res.json({
      message: "Welcome to MCP Server! You can generate a beautiful Angular + Bootstrap web application.",
      usage: {
        endpoint: "/generate-angular-app",
        method: "POST",
        body: {
          appName: "your-app-name",
          template: "basic | beautiful"
        }
      }
    });
  }
}

export default new HelpController();