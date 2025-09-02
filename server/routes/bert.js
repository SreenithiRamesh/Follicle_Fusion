// routes/bert.js
const express = require("express");
const axios = require("axios");
const router = express.Router();

// POST /api/bert
// Body: { text: string }
router.post("/", async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Missing `text` in request body." });
  }

  try {
    // 1) Forward to the Python BERT service
    const response = await axios.post("http://localhost:8000/classify", { text });
    const { label, score } = response.data;

    // 2) Return result
    return res.json({ label, score });
  } catch (err) {
    console.error("BERT service error:", err.message);
    return res.status(500).json({ error: "BERT classification failed." });
  }
});

module.exports = router;
