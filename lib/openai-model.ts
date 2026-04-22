/**
 * OpenAI models used by server routes.
 *
 * Some OpenAI accounts/keys don't have access to newer model IDs and will
 * return: `404 model '...' not found`. To keep the app usable out-of-the-box,
 * we default text generation to `gpt-3.5-turbo` and allow overriding via env.
 *
 * - OPENAI_TEXT_MODEL: used for text-only prompts (most compatible)
 * - OPENAI_VISION_MODEL: used when sending image_url content (requires vision-capable model)
 */
export const OPENAI_TEXT_MODEL =
    process.env.OPENAI_TEXT_MODEL?.trim() ||
    process.env.OPENAI_CHAT_MODEL?.trim() ||
    "gpt-3.5-turbo";

export const OPENAI_VISION_MODEL =
    process.env.OPENAI_VISION_MODEL?.trim() ||
    process.env.OPENAI_CHAT_MODEL?.trim() ||
    "gpt-4o";
