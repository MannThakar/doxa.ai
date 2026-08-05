import { Router } from "express";

const router = Router();

router.get("/scrape/:scrapeId", (req, res) => {
  const companyId = req.params ?? "";
  const userId = req.userId;

  if (!companyId) {
    return res.status(400).json({
      status: 400,
      data: "Invalid request parameters",
    });
  }
});
