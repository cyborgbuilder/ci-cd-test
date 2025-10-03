import express from "express";
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    app: "myapp",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => console.log(`Server running on :${port}`));
