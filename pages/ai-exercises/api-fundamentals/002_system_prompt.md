---
title: "API fundamentals: 002 System Prompt"
ai_exercise_order: 6
keywords: ai exercises, api fundamentals, generative ai
summary: Use a system prompt to define a model's role, boundaries, and response style.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/api-fundamentals/002_system_prompt.ipynb" | relative_url }})

> This complete lesson was converted from the matching notebook stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

## Goal, prerequisites, and setup

Learn how system instructions differ from user messages and how to test a behavioral constraint. Complete the requests lesson first; know Python functions and message lists. Install `anthropic` and `python-dotenv`, set `ANTHROPIC_API_KEY` and `ANTHROPIC_MODEL`, and verify the notebook kernel.

Run the tutor example unchanged, then vary one instruction at a time. Record whether the response follows the constraint, where it is ambiguous, and what a safer fallback would be.

```python
# Load environment variables
from dotenv import load_dotenv

load_dotenv()
```


```python
# Create an API client
import os
from anthropic import Anthropic

client = Anthropic()

model = os.getenv("ANTHROPIC_MODEL")
```


```python
# Helpers
def add_message(messages, content, role):
    message = {"role": role, "content": content}
    messages.append(message)

def chat(messages, system=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
    }

    if system:
        params["system"] = system

    message = client.messages.create(**params)

    return message.content[0].text
```


```python
messages = []

system_prompt = """
You are a patient math tutor.
Do not directly answer a student's question.
Guide them to a solution step by step.
"""

add_message(messages, "How do I solve 5x+3=2 for x?", "user")
answer = chat(messages, system=system_prompt)

print(answer)
```

## Evidence and references

- Submit the notebook, two prompt variants, redacted outputs, and a comparison using a pre-written rubric.
- [Anthropic prompt engineering](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)
- [Anthropic Messages API](https://docs.anthropic.com/en/api/messages)
