---
title: "AI exercises"
keywords: ai exercises, notebooks, prompt engineering, chatbot, rag
summary: Local Markdown lessons and runnable notebooks for prompt engineering, chatbots, and retrieval-augmented generation.
---

# AI exercises

Each exercise is included directly in this repository as a complete Markdown conversion and a matching runnable Jupyter notebook. The Markdown lessons preserve the reference notebook's explanations, exercises, code, and section order. Read the lesson first, then open the matching notebook in VS Code or Jupyter.

## Recommended order

1. [Prompt structure exercise]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/01-prompt-structure.html" | relative_url }}) — Learn how roles, instructions, and message structure affect a model request.
2. [Chatbot with GitHub Models]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/02-chatbot-github-models.html" | relative_url }}) — Send a request to a hosted model using an environment variable for authentication.
3. [RAG document chunking]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/03-rag-chunking.html" | relative_url }}) — Explore how documents can be split into useful retrieval units without an API key.
4. [API fundamentals]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/001_requests.html" | relative_url }}) — Learn requests, system prompts, sampling, streaming, and structured responses.

## Local lessons and notebooks

| Exercise | Lesson | Notebook | API key |
|---|---|---|---|---|
| Prompt structure | [Read lesson]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/01-prompt-structure.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/01-prompt-structure.ipynb" | relative_url }}) | Anthropic-compatible key and model name |
| Chatbot | [Read lesson]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/02-chatbot-github-models.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/02-chatbot-github-models.ipynb" | relative_url }}) | GitHub Models token |
| RAG chunking | [Read lesson]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/03-rag-chunking.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/03-rag-chunking.ipynb" | relative_url }}) | None |
| API fundamentals | [Read lesson]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/001_requests.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/api-fundamentals/001_requests.ipynb" | relative_url }}) | Provider key |

### API fundamentals sequence

1. [Sending API requests]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/001_requests.html" | relative_url }})
2. [API requests exercise]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/001_requests_exercise.html" | relative_url }})
3. [System prompts]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/002_system_prompt.html" | relative_url }})
4. [System prompts exercise]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/002_system_prompt_exercise.html" | relative_url }})
5. [Temperature and sampling]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/003_temperature.html" | relative_url }})
6. [Streaming responses]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/004_streaming.html" | relative_url }})
7. [Structured data responses]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/api-fundamentals/005_structured_data.html" | relative_url }})

## Safety and setup

- Complete the [setup and credentials guide]({{ "/pages/start-here/setup-and-credentials.html" | relative_url }}) before installing packages or requesting a provider token.
- Never place an API key directly in a notebook.
- Use environment variables or a local secret manager.
- Do not upload student names, faces, private conversations, or school records.
- Treat model output as unverified until a person checks it.
- Read the Markdown lesson before running the notebook.
- The hosted-model exercises may incur usage limits or costs depending on the provider account.

## Next steps

After these exercises, continue to [Generative AI and language systems]({{ "/pages/stage-4-deep-generative-ai/generative-ai.html" | relative_url }}), then build the [citation-based study assistant project]({{ "/pages/build-reference/projects.html" | relative_url }}).
