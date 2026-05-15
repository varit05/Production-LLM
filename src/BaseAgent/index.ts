import { anthropicModel } from "./Model/anthropic";
import { openAIModel } from "./Model/openAI";
import { ollamaModel } from "./Model/ollama";
import "dotenv/config";

export type ModelType = "anthropic" | "openai" | "ollama";

const getModel = ():
  | typeof anthropicModel
  | typeof openAIModel
  | typeof ollamaModel => {
  const modelType = (process.env.MODEL || "ollama").toLowerCase() as ModelType;

  switch (modelType) {
    case "anthropic":
      return anthropicModel;
    case "openai":
      return openAIModel;
    case "ollama":
      return ollamaModel;
    default:
      console.warn(
        `Unknown MODEL env value: "${modelType}". Defaulting to ollama.`,
      );
      return ollamaModel;
  }
};

export const model = getModel();
