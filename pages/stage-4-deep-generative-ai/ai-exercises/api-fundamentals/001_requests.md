---
title: "Sending API requests"
keywords: ai exercises, api fundamentals, generative ai
summary: Make a first model request and inspect the response structure.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/api-fundamentals/001_requests.ipynb" | relative_url }})

> This lesson and notebook are stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

```python
# Optional - Install dependencies
%pip install anthropic python-dotenv
```


```python
# Create an API client
import os
from anthropic import Anthropic

client = Anthropic()

model = os.getenv("ANTHROPIC_MODEL")
```


```python
def add_message(messages, role, content):
    message = {"role": role, "content": content}
    messages.append(message)
    
def add_user_message(messages, content):
    add_message(messages, "user", content)

def add_assistant_message(messages, content):
    add_message(messages, "assistant", content)


def chat(messages):
    message = client.messages.create(
        model=model,
        max_tokens=1000,
        messages=messages,
    )
    
    return message.content[0].text
```
