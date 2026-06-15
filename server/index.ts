import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
const PORT = 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json({ limit: '10mb' }));

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const CONTRACT_ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    contractType: {
      type: 'string',
      enum: ['rental', 'employment', 'living', 'other'],
      description: 'Type of contract'
    },
    contractTitle: {
      type: 'string',
      description: 'Simple title for this contract'
    },
    summary: {
      type: 'string',
      description: 'Very short plain-language summary of the whole contract (2-3 sentences, grade 6 reading level)'
    },
    sections: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          category: {
            type: 'string',
            enum: ['money', 'dates', 'rules', 'rights', 'warnings', 'people', 'end']
          },
          icon: { type: 'string', description: 'Single emoji representing this section' },
          title: { type: 'string', description: 'Short title (3-5 words max)' },
          simpleText: {
            type: 'string',
            description: 'Explanation in very simple words, grade 6 level, 1-2 sentences'
          },
          keyPoints: {
            type: 'array',
            items: { type: 'string' },
            description: 'List of 2-4 bullet points in simple words'
          },
          importance: {
            type: 'string',
            enum: ['high', 'medium', 'low'],
            description: 'How important is this section'
          },
          isWarning: {
            type: 'boolean',
            description: 'True if this section contains risks or things to watch out for'
          }
        },
        required: ['id', 'category', 'icon', 'title', 'simpleText', 'keyPoints', 'importance', 'isWarning']
      }
    },
    warnings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          icon: { type: 'string' },
          text: { type: 'string', description: 'Warning in plain language' }
        },
        required: ['icon', 'text']
      },
      description: 'List of important warnings or risky clauses'
    },
    goodThings: {
      type: 'array',
      items: { type: 'string' },
      description: 'Positive aspects of the contract in simple language'
    },
    thingsToAsk: {
      type: 'array',
      items: { type: 'string' },
      description: 'Questions the person should ask before signing'
    }
  },
  required: ['contractType', 'contractTitle', 'summary', 'sections', 'warnings', 'goodThings', 'thingsToAsk']
};

const SYSTEM_PROMPT = `You are a helpful assistant that reads legal contracts and explains them in very simple words that anyone can understand — even people who did not finish school or who struggle with reading.

Your job is to take a legal contract and break it into clear, simple pieces. Use short sentences. Use common, everyday words. Explain what each part means in real life — what will happen to the person who signs it.

Rules for your explanations:
- Write like you are talking to a 12-year-old
- No legal jargon — if you must use a legal word, explain it right away
- Be honest about risks and things to watch out for
- Focus on what matters most to the person signing
- Use numbers and specific amounts when possible (e.g., "You pay €800 every month" not "monthly rent applies")

When you find something worrying or unfair, mark it clearly as a warning.`;

app.post('/api/analyze', async (req, res) => {
  const { contractText } = req.body;

  if (!contractText || typeof contractText !== 'string' || contractText.trim().length < 50) {
    return res.status(400).json({ error: 'Please provide a contract with at least 50 characters.' });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = await client.messages.stream({
      model: 'claude-opus-4-8',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Please analyze this contract and return ONLY a valid JSON object — no markdown, no code fences, no explanation, just raw JSON — matching this exact schema:

${JSON.stringify(CONTRACT_ANALYSIS_SCHEMA, null, 2)}

CONTRACT TEXT:
${contractText}`
        }
      ],
    });

    let fullText = '';

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
        fullText += chunk.delta.text;
        res.write(`data: ${JSON.stringify({ type: 'delta', text: chunk.delta.text })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error occurred';
    res.write(`data: ${JSON.stringify({ type: 'error', message })}\n\n`);
    res.end();
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
