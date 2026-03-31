import express from "express";
import cors from "cors";
import { config } from "dotenv";
import router from "./router.js";
import "./models/__loaddatabase.js";

const app = express();
config();
const PORT = process.env.PORT || 7070;
// CORS configuration: allow only trusted origins, specific methods, and credentials if needed
const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    const whitelist = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : [];
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
};
app.use(cors(corsOptions));
app.use("/api/", router);
app.use((req, res, next) => {
  res.status(404).send("Sorry, can't find that resource!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
