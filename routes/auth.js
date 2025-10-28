import express from "express";
import { auth } from "../firebaseAdmin.js";

const router = express.Router();

// Register new user
router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  try {
    const userRecord = await auth.createUser({ email, password });
    res.json({ uid: userRecord.uid, email: userRecord.email });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Verify ID token (after frontend login)
router.post("/verify-token", async (req, res) => {
  const { idToken } = req.body;
  try {
    const decoded = await auth.verifyIdToken(idToken);
    res.json({ uid: decoded.uid, email: decoded.email });
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
});

export default router;
