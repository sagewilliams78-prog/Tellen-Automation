const express = require("express");
const config = require("../config");
const { validateChatInput } = require("../lib/validate");
const { recordTurn, getSession } = require("../lib/sessionStore");
const { generateMockReply } = require("../lib/mockChat");
const { callN8nChat } = require("../lib/n8nClient");
const { log, hash, preview } = require("../lib/logger");
const { chatLimiter } = require("../middleware/rateLimit");

const router = express.Router();

/**
 * Builds a chat handler bound to one n8n client row. The client ID always
 * comes from server config, never from the request, so the browser cannot
 * choose which business answers. `sessionPrefix` keeps demo conversations
 * in their own namespace (local session store and n8n chat memory).
 */
function chatHandler(getClientId, sessionPrefix) {
  return async (req, res) => {
    const { valid, errors } = validateChatInput(req.body);
    if (!valid) {
      return res.status(400).json({ error: errors.join(" ") });
    }

    const message = req.body.message.trim();
    const sessionId = sessionPrefix + (req.body.sessionId || "anon-" + req.ip);
    const clientId = getClientId();

    recordTurn(sessionId, "user", message);
    const session = getSession(sessionId);

    log("info", "chat_message_received", {
      sessionHash: hash(sessionId),
      ipHash: hash(req.ip),
      preview: preview(message),
      mock: config.chatMockMode,
      demo: sessionPrefix !== "",
    });

    if (config.chatMockMode) {
      const reply = generateMockReply(message, session);
      recordTurn(sessionId, "bot", reply);
      return res.json({ reply, mock: true });
    }

    const result = await callN8nChat(message, sessionId, clientId);
    if (!result.ok) {
      return res.status(result.status || 502).json({ error: result.error });
    }
    recordTurn(sessionId, "bot", result.reply);
    return res.json({ reply: result.reply });
  };
}

router.post("/chat", chatLimiter, chatHandler(() => config.n8nClientId, ""));
router.post("/demo-chat", chatLimiter, chatHandler(() => config.n8nDemoClientId, "demo-"));

module.exports = router;
