const express = require("express");

const router = express.Router();

router.post("/generate-match", (req, res) => {
  res.json({
    mentor: "John Tan",
    score: 94,
    reason:
      "Strong expertise in fintech fundraising and startup scaling.",
  });
});

module.exports = router;