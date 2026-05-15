import { ChatAnthropic } from "@langchain/anthropic";

export const anthropicModel = new ChatAnthropic({
  model: "claude-sonnet-4-6",
  temperature: 0,
});
