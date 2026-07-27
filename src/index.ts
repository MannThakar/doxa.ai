import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.json({
    message: "Bun + TypeScript is working!",
  });
});

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
