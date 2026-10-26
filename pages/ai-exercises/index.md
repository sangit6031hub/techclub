---
title: "AI exercise index"
keywords: ai exercises, notebooks, prompt engineering, chatbot, rag, evaluation, agents
summary: The canonical index for guided AI notebooks and project-based AI engineering exercises.
---

# AI exercise index

This is the only index for the AI exercise collection. It explains the sequence, prerequisites, setup, evidence requirements, and links to every lesson. Individual pages contain the detailed instructions; return here to choose the next exercise.

## Choose a track

Start with the **guided notebook track** if you are new to model APIs. Continue with the **engineering track** when you can write a small Python program, save structured results, and explain how you will test failures.

1. [Prompt structure exercise]({{ "/pages/ai-exercises/01-prompt-structure.html" | relative_url }}) — roles, instructions, and message structure.
2. [Chatbot with GitHub Models]({{ "/pages/ai-exercises/02-chatbot-github-models.html" | relative_url }}) — a hosted model request with environment-based authentication.
3. [RAG document chunking]({{ "/pages/ai-exercises/03-rag-chunking.html" | relative_url }}) — character, sentence, and section chunking without an API key.
4. [API fundamentals: requests]({{ "/pages/ai-exercises/api-fundamentals/001_requests.html" | relative_url }}) — the first API lesson.
5. Complete the remaining [API fundamentals sequence](#api-fundamentals-sequence).

## Notebook lessons

| Exercise | Lesson | Notebook | API key |
|---|---|---|---|---|
| Prompt structure | [Read lesson]({{ "/pages/ai-exercises/01-prompt-structure.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/01-prompt-structure.ipynb" | relative_url }}) | Anthropic-compatible key and model name |
| Chatbot | [Read lesson]({{ "/pages/ai-exercises/02-chatbot-github-models.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/02-chatbot-github-models.ipynb" | relative_url }}) | GitHub Models token |
| RAG chunking | [Read lesson]({{ "/pages/ai-exercises/03-rag-chunking.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/03-rag-chunking.ipynb" | relative_url }}) | None |
| API fundamentals | [Read lesson]({{ "/pages/ai-exercises/api-fundamentals/001_requests.html" | relative_url }}) | [Open notebook]({{ "/notebooks/ai-exercises/api-fundamentals/001_requests.ipynb" | relative_url }}) | Provider key |

### API fundamentals sequence

1. [Sending API requests]({{ "/pages/ai-exercises/api-fundamentals/001_requests.html" | relative_url }})
2. [API requests exercise]({{ "/pages/ai-exercises/api-fundamentals/001_requests_exercise.html" | relative_url }})
3. [System prompts]({{ "/pages/ai-exercises/api-fundamentals/002_system_prompt.html" | relative_url }})
4. [System prompts exercise]({{ "/pages/ai-exercises/api-fundamentals/002_system_prompt_exercise.html" | relative_url }})
5. [Temperature and sampling]({{ "/pages/ai-exercises/api-fundamentals/003_temperature.html" | relative_url }})
6. [Streaming responses]({{ "/pages/ai-exercises/api-fundamentals/004_streaming.html" | relative_url }})
7. [Structured data responses]({{ "/pages/ai-exercises/api-fundamentals/005_structured_data.html" | relative_url }})

## Engineering exercises

These are not alternate indexes. Each module is a detailed lesson linked from this table; use the exercise numbers below to choose a project and return here for the sequence.

| Exercises | Detailed lesson | What you will build or measure |
|---|---|---|
| 1–5, 9–11, 14, 18 | [Evaluation and comparison]({{ "/pages/ai-exercises/evaluation-comparison.html" | relative_url }}) | Controlled tests for quality, evidence, cost, latency, multimodal behavior, embeddings, tokens, and model choice |
| 6, 13, 16–17 | [Reliability and security]({{ "/pages/ai-exercises/reliability-security.html" | relative_url }}) | Robustness tests, threat modeling, defensive red-team cases, poisoning checks, and failure investigation |
| 7–8 | [Tools and agents]({{ "/pages/ai-exercises/tools-agents.html" | relative_url }}) | Validated tools and a fixed workflow versus an agent workflow |
| 12, 15, 19 | [Data and product systems]({{ "/pages/ai-exercises/systems-data.html" | relative_url }}) | Prompting decisions, prompt versioning, memory, privacy, and rollback design |
| 20 | [Reproducibility challenge]({{ "/pages/ai-exercises/reproducibility.html" | relative_url }}) | A partner-readable reproduction report and environment record |

## Prerequisites

- Python functions, lists, dictionaries, files, exceptions, and virtual environments.
- Basic pandas and plotting knowledge for the evaluation labs.
- A text editor and either VS Code with the Python and Jupyter extensions or JupyterLab.
- The [setup and credentials guide]({{ "/pages/start-here/setup-and-credentials.html" | relative_url }}) and [Jupyter notebook workflow]({{ "/pages/start-here/jupyter-notebooks.html" | relative_url }}).

## Setup and evidence

1. Create and select a project virtual environment; verify the notebook kernel with `import sys; print(sys.executable)`.
2. Install only the packages named by the lesson or notebook. Keep a `requirements-lock.txt` for engineering labs.
3. Store provider keys in environment variables or a local secret manager. Never paste, print, commit, or upload them.
4. Read the lesson, run the smallest sample, then change one variable at a time.
5. Save structured results such as JSON or CSV, the prompt/model version, date, and failure notes.
6. Submit the notebook or script, test data, results, rubric, five inspected failures where requested, and a short conclusion.

## References and next steps

- [Anthropic Messages API documentation](https://docs.anthropic.com/en/api/messages)
- [GitHub Models documentation](https://docs.github.com/en/github-models)
- [Jupyter documentation](https://docs.jupyter.org/)
- [Python `venv` documentation](https://docs.python.org/3/library/venv.html)
- After these exercises, continue to [Generative AI and language systems]({{ "/pages/stage-4-deep-generative-ai/generative-ai.html" | relative_url }}), then build the [citation-based study assistant project]({{ "/pages/build-reference/projects.html" | relative_url }}).
