---
title: "Structured data responses"
keywords: ai exercises, api fundamentals, generative ai
summary: Request and validate structured output from a model.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/api-fundamentals/005_structured_data.ipynb" | relative_url }})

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
def add_message(messages, content, role):
    message = {"role": role, "content": content}
    messages.append(message)

"""
Stop Sequences
-> Force Claude to stop generating further content when it produces specific sequences of text.
-> Useful for controlling the length and format of the output.
"""

def chat(messages, system=None, stop_sequences=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
    }

    if system:
        params["system"] = system
    if stop_sequences:
        params["stop_sequences"] = stop_sequences

    message = client.messages.create(**params)

    return message.content[0].text
```

This technique works by:

1. The user message tells Claude what to generate
2. The prefilled assistant message makes Claude think it already started a markdown code block
3. Claude continues by writing just the JSON content
4. When Claude tries to close the code block with ```, the stop sequence immediately ends generation

# Structured Data Exercise

- Use message prefilling and stop sequence *only* to get three different commands in a single response
- There shouldn't be any comments or explanation
- Hint: message prefilling isn't limited to just characters like ```


```python
from IPython.display import Markdown

Markdown(text)
```


```python
# SOLUTION
messages = []

prompt = """
Generate exactly three different AWS CLI commands.
Requirements:
- output only commands
- one command per line
- no bullets, numbering, comments, or explanation
- after the third command, output <END>
"""
add_message(messages, prompt, role="user")

# Prefill and stop sequence for structured plain-text output
add_message(messages, "aws ", role="assistant")
text = chat(messages, stop_sequences=["<END>"])
text = "aws " + text

text.strip()

```
