const express = require("express");
const router = express.Router();

const { chat } = require("../controllers/chatController");

router.post("/", chat);

module.exports = router;

// Test in Postman
// POST
// http://localhost:3000/api/chat
// Body

// {
//     "message":"What is Node.js?"
// }

// Response

// {
//     "success": true,
//     "reply": "Node.js is a JavaScript runtime..."
// }