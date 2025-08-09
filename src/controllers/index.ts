import { Request, Response } from "express";

class IndexController {
  getIndex(req: Request, res: Response) {
    res.send("Welcome to the MCP Server!");
  }
}

export default new IndexController();