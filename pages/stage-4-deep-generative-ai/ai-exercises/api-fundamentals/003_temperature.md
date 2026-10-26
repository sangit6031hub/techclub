---
title: "Temperature and sampling"
keywords: ai exercises, api fundamentals, generative ai
summary: Explore how temperature changes response variation.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/api-fundamentals/003_temperature.ipynb" | relative_url }})

> This lesson and notebook are stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

```python
# Create an API client
import os
from anthropic import Anthropic

client = Anthropic()

model = os.getenv("ANTHROPIC_MODEL")
```


```python
# Helpers
import inspect

def add_message(messages, content, role):
    message = {"role": role, "content": content}
    messages.append(message)

def chat(messages, system=None):
    params = {
        "model": model,
        "max_tokens": 200,
        "messages": messages,
    }

    if system:
        params["system"] = system

    print(params)
    message = client.messages.create(**params)

    return message.content[0].text
```
