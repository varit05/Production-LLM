# Production level LLM System

**At a high level, a production LLM system has 6 layers:**

1. **The model layer** -- The actual LLM (OpenAI, Anthropic, open-source via Ollama etc.), plus decisions around fine-tuning vs prompting
2. **The orchestration layer** -- How you chain calls, manage control flow (LangChain, LlamaIndex, or just raw code)
3. **The context/memory layer** -- How you manage what goes into the context window across turns
4. **The retrieval layer (RAG)** -- vector DBs, chunking, embeddings, reranking
5. **The guardrails layer** -- input/output validation, safety checks, structured outputs
6. **The Observability layer** -- tracing, evals, logging, cost tracking

And then wrapping all of that:

1. **Infrastructure** -- latency, caching, rate limiting, model routing
2. **Feedback loops** -- how the system improves over time

** Steps to run the project**

Install dependancies using pnpm
```
pnpm install
```

Start project with
```
pnpm run start
```


**Project starter steps from scratch**

Create a NodeJS project by scaffolding the package.json file 
```
npm init -y
```

Install LangChain and LangGraph [dependancy](https://docs.langchain.com/oss/javascript/langgraph/install)
```
pnpm add @langchain/langgraph @langchain/core
```

To use LangGraph you will usually want to access LLMs and define tools
```
pnpm add langchain
```

Add typescript support to the project
```
npx tsconfig.json
```
