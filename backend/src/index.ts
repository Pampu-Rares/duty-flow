const PORT = process.env.PORT || 1010;
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).send({ message: "Server is operational" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
