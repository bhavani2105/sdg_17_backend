import express from "express";
import Contact from "../model/contact.js";

const router = express.Router();

// Save contact form
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.json({ msg: "Message sent successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
