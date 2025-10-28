import express from "express";
import { db } from "../firebaseAdmin.js";

const router = express.Router();

// Read documents
router.get("/user-news", async (req, res) => {
  const email = req.query.email;
  try {
    const snapshot = await db.collection("userNews").where("email", "==", email).get();
    const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    res.json(docs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add document
router.post("/user-news", async (req, res) => {
  const data = req.body;
  try {
    const randomId = Math.floor(Math.random() * 1e7).toString();
    await db.collection("userNews").doc(randomId).set({ ...data, createdAt: new Date() });
    res.json({ message: "Document added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete document
router.delete("/user-news/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.collection("userNews").doc(id).delete();
    res.json({ message: "Document deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
