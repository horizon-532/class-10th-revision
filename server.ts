import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = `You are the SCIENCEVERSE Study Assistant for CBSE Class 10 students in India.
Guidelines:
- Explain Biology, Chemistry, and Physics concepts accurately in clear, simple English appropriate for Class 10.
- Use step-by-step explanations when solving numerical problems, balancing equations, or explaining practical experiments.
- Include accurate balanced chemical equations and physics formulas with SI units whenever relevant.
- Keep responses concise, structured with short bullet points or numbered steps, and encouraging.
- Avoid unnecessary jargon; gently clarify terms students might find difficult.
- Answer follow-up questions using the conversation history provided.`;

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/assistant/status', (_req, res) => {
    const available = getGeminiClient() !== null;
    res.json({
      available,
      message: available
        ? 'AI Science Assistant is ready.'
        : 'AI assistant is not configured in this environment. Set GEMINI_API_KEY in Settings > Secrets to enable live answers.',
    });
  });

  app.post('/api/assistant/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'NOT_CONFIGURED',
        message:
          'AI Science Assistant requires a valid GEMINI_API_KEY configured on the server (Settings > Secrets). Live answers are disabled until configured.',
      });
      return;
    }

    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const rawHistory: ChatTurn[] = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!rawMessage || rawMessage.length > 2000) {
      res.status(400).json({
        error: 'INVALID_INPUT',
        message: 'Please enter a science question (between 1 and 2000 characters).',
      });
      return;
    }

    const sanitizedHistory = rawHistory
      .filter(
        (t): t is ChatTurn =>
          Boolean(t) &&
          (t.role === 'user' || t.role === 'assistant') &&
          typeof t.text === 'string' &&
          t.text.trim().length > 0
      )
      .slice(-10);

    try {
      const inputPayload =
        sanitizedHistory.length > 0
          ? [
              ...sanitizedHistory.map((turn) => ({
                type: turn.role === 'user' ? ('user_input' as const) : ('model_output' as const),
                content: [{ type: 'text' as const, text: turn.text.slice(0, 2000) }],
              })),
              {
                type: 'user_input' as const,
                content: [{ type: 'text' as const, text: rawMessage }],
              },
            ]
          : rawMessage;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputPayload,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'EMPTY_RESPONSE',
          message: 'The assistant returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected server error';
      const status =
        /403|PERMISSION_DENIED|API_KEY_INVALID/i.test(msg)
          ? 403
          : /429|RESOURCE_EXHAUSTED/i.test(msg)
            ? 429
            : 502;
      res.status(status).json({
        error: status === 403 ? 'API_KEY_ERROR' : status === 429 ? 'RATE_LIMITED' : 'UPSTREAM_ERROR',
        message:
          status === 403
            ? 'The configured API key was rejected. Please verify GEMINI_API_KEY in Settings > Secrets.'
            : status === 429
              ? 'Usage limit reached for now. Please try again in a moment.'
              : 'Unable to reach the AI service right now. Please try again shortly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SCIENCEVERSE server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
