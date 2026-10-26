---
title: "API fundamentals: 002 System Prompt"
keywords: ai exercises, api fundamentals, generative ai
summary: A complete API fundamentals exercise converted from the local reference notebook.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/notebooks/ai-exercises/api-fundamentals/002_system_prompt.ipynb" | relative_url }})

> This complete lesson was converted from the matching notebook stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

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
