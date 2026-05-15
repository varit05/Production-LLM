import { Router, Request, Response } from "express";
import { ParkAgent } from "../ParkAgent";

const router = Router();
const parkAgent = new ParkAgent();

// POST /park-agent - Run the ParkAgent with input
router.post("/park-agent", async (req: Request, res: Response) => {
  try {
    const { input } = req.body;

    if (!input) {
      return res.status(400).json({ error: "Input is required" });
    }

    const result = await parkAgent.run(input);
    res.json({ result });
  } catch (error) {
    console.error("ParkAgent error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
