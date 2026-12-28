import express from "express";
import carsRouter from "./routes/cars";
import bookingsRouter from "./routes/bookings";
import { errorHandler } from "./middleware/errorHandler";

const PORT = process.env.PORT || 4000;

const app = express();
app.use(express.json());

app.use("/api/cars", carsRouter);
app.use("/api/bookings", bookingsRouter);

app.get("/", (req, res) => {
  res.json({ message: "Rent a car api works" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
