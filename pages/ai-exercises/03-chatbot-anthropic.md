---
title: "Chatbot with Anthropic"
ai_exercise_order: 3
keywords: chatbot, anthropic, claude, api, exercise
summary: Build a simple multi-turn chatbot directly with the Anthropic Messages API.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/03-chatbot-anthropic.ipynb" | relative_url }})

> This lesson uses the Anthropic API directly. Outputs are cleared; never add API keys or private data.

## Goal, prerequisites, and setup

Build a minimal multi-turn chatbot with Claude and keep authentication outside the source file. Know Python functions, lists, dictionaries, and environment variables. Create a virtual environment, install `anthropic` and `python-dotenv`, set `ANTHROPIC_API_KEY`, and set `ANTHROPIC_MODEL` to a model available to your account.

Run one short conversation first. Then test a follow-up question, a missing-key error, and an empty input. Save the transcript with the key removed and note the model ID, date, and any usage limits.

```python
%pip install anthropic python-dotenv
```

```python
import os
from dotenv import load_dotenv
from anthropic import Anthropic

load_dotenv()

api_key = os.getenv("ANTHROPIC_API_KEY")
model = os.getenv("ANTHROPIC_MODEL")
if not api_key:
    raise ValueError("Set ANTHROPIC_API_KEY before running this notebook.")
if not model:
    raise ValueError("Set ANTHROPIC_MODEL to a model available to your account.")

client = Anthropic(api_key=api_key)
```

## Converse with Claude

```python
messages = [
    {"role": "user", "content": "Write a poem about the beauty of nature."}
]

response = client.messages.create(
    model=model,
    max_tokens=300,
    messages=messages,
)

answer = response.content[0].text
messages.append({"role": "assistant", "content": answer})
print(answer)
```

Add a second user message to `messages`, call the API again, and inspect how the conversation history gives Claude context.

## References and evidence

- [Anthropic Messages API](https://docs.anthropic.com/en/api/messages)
- [Anthropic API authentication](https://docs.anthropic.com/en/api/getting-started)
- Submit the notebook, a redacted two-turn transcript, an error-handling note, and a paragraph explaining why secrets must not be stored in code.
