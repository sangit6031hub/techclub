---
title: "Sample AI exercises"
keywords: ai exercises, notebooks, prompt engineering, chatbot, rag
summary: Downloadable notebook exercises adapted from the TechClub AI engineering practice repository.
---

# Sample AI exercises

These exercises are adapted from the companion repository [sangit6031hub/claude-ai-exercise](https://github.com/sangit6031hub/claude-ai-exercise). The original source path is recorded in each notebook and lesson page. Outputs were cleared before import.

## Recommended order

1. [Prompt structure exercise]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/01-prompt-structure.html" | relative_url }}) — Learn how roles, instructions, and message structure affect a model request.
2. [Chatbot with GitHub Models]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/02-chatbot-github-models.html" | relative_url }}) — Send a request to a hosted model using an environment variable for authentication.
3. [RAG document chunking]({{ "/pages/stage-4-deep-generative-ai/ai-exercises/03-rag-chunking.html" | relative_url }}) — Explore how documents can be split into useful retrieval units without an API key.

## Downloadable notebooks

| Exercise | Notebook | API key |
|---|---|---|
| Prompt structure | [01-prompt-structure.ipynb]({{ "/notebooks/ai-exercises/01-prompt-structure.ipynb" | relative_url }}) | Anthropic-compatible key and model name |
| Chatbot | [02-chatbot-github-models.ipynb]({{ "/notebooks/ai-exercises/02-chatbot-github-models.ipynb" | relative_url }}) | GitHub Models token |
| RAG chunking | [03-rag-chunking.ipynb]({{ "/notebooks/ai-exercises/03-rag-chunking.ipynb" | relative_url }}) | None |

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
