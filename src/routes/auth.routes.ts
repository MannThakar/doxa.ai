import { Router } from "express";

const router = Router();

router.post("/sign-up", (req, res) => {
  const { userName, email, password } = req.body;
});

export default router;
