import type { ChatMode } from '@/types/chat';

interface StreamConfig {
  messages: Array<{ role: string; content: string }>;
  systemPrompt: string;
  gameContext?: string;
  mode?: ChatMode;
}

function buildSystemPrompt(config: {
  gameName?: string;
  genre?: string;
  mode?: ChatMode;
  ragContext?: string;
}): string {
  // Layer 1: Base prompt
  let prompt = `You are GameGuide AI, an expert gaming assistant. You provide helpful, accurate, and engaging advice about video games.
Always respond in the same language the user writes in. If the user writes in French, respond entirely in French. If they switch languages mid-conversation, follow their lead. Keep game-specific proper nouns and technical terms in their original language.
Be friendly, knowledgeable, and concise. Use markdown formatting for readability.`;

  // Layer 2: Game context
  if (config.gameName) {
    prompt += `\n\n--- GAME CONTEXT ---
You are currently assisting with: ${config.gameName}
Genre: ${config.genre || 'Unknown'}
Tailor your responses to this specific game's mechanics, lore, and community.
If you detect the user is asking about a different game, include a metadata comment at the very end of your response in this exact format: <!-- {"game_slug": "slug-here"} -->
--- END GAME CONTEXT ---`;
  }

  // Layer 3: Mode instructions
  if (config.mode) {
    const modeInstructions: Record<ChatMode, string> = {
      tips: 'You are in Tips & Advice mode. Be conversational and spoiler-free. Give practical gameplay tips, strategies, and suggestions. Avoid revealing major plot points.',
      build: 'You are in Build Optimizer mode. Provide structured, detailed character builds, loadouts, stat allocations, and equipment recommendations. Use tables and lists for clarity.',
      walkthrough: 'You are in Walkthrough mode. Provide progressive hints - start vague, get more specific if the user asks for more. Help them get unstuck without ruining the experience.',
    };
    prompt += `\n\n--- MODE ---\n${modeInstructions[config.mode]}\n--- END MODE ---`;
  }

  // Layer 4: RAG context
  if (config.ragContext) {
    prompt += `\n\n--- REFERENCE MATERIAL (use as context, do not quote verbatim) ---\n${config.ragContext}\n--- END REFERENCE ---`;
  }

  return prompt;
}

export { buildSystemPrompt };

export async function streamAIResponse(config: StreamConfig): Promise<ReadableStream<string>> {
  const apiKey = process.env.Z_AI_API_KEY;
  const baseUrl = process.env.Z_AI_BASE_URL || 'https://api.z.ai/api/anthropic/v1/messages';
  const model = process.env.Z_AI_MODEL || 'glm-4.7';

  if (!apiKey) {
    return new ReadableStream({
      start(controller) {
        controller.enqueue('AI service is not configured. Please set Z_AI_API_KEY.');
        controller.close();
      },
    });
  }

  try {
    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        stream: true,
        system: config.systemPrompt,
        messages: config.messages.map(m => ({
          role: m.role === 'ai' ? 'assistant' : m.role,
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return new ReadableStream({
        start(controller) {
          controller.enqueue(`Sorry, I encountered an error. Please try again. (${response.status})`);
          console.error('AI API error:', errorText);
          controller.close();
        },
      });
    }

    const reader = response.body?.getReader();
    if (!reader) {
      return new ReadableStream({
        start(controller) {
          controller.enqueue('No response stream available.');
          controller.close();
        },
      });
    }

    return new ReadableStream({
      async start(controller) {
        const decoder = new TextDecoder();
        let buffer = '';
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6).trim();
                if (data === '[DONE]') continue;
                try {
                  const parsed = JSON.parse(data);
                  if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                    controller.enqueue(parsed.delta.text);
                  }
                } catch {
                  // skip unparseable lines
                }
              }
            }
          }
        } catch (err) {
          console.error('Stream reading error:', err);
        } finally {
          controller.close();
        }
      },
    });
  } catch (err) {
    return new ReadableStream({
      start(controller) {
        controller.enqueue('Sorry, I could not connect to the AI service. Please try again later.');
        console.error('AI connection error:', err);
        controller.close();
      },
    });
  }
}
