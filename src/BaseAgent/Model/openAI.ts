import { ChatOpenAI } from "@langchain/openai";

export const openAIModel = new ChatOpenAI({ model: "gpt-5.4-mini" });
