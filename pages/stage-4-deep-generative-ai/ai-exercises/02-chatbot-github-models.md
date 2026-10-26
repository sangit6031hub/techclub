---
title: "Chatbot with GitHub Models"
keywords: chatbot, generative ai, api, exercise
summary: Build a small chatbot using a hosted model endpoint and an environment variable for authentication.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/notebooks/ai-exercises/02-chatbot-github-models.ipynb" | relative_url }})

> This complete lesson was converted from the matching notebook stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

> **TechClub exercise:** This notebook and its complete Markdown lesson are stored in this repository.
> Outputs are intentionally cleared. Never add API keys or private data.
> Read the lesson page before running code.



```python
import json
import os
import urllib.request

github_token = os.getenv("GITHUB_TOKEN")
if not github_token:
    raise ValueError("Set GITHUB_TOKEN before running this notebook.")

endpoint = "https://models.inference.ai.azure.com/chat/completions"
model_id = "anthropic/claude-3.5-sonnet"

```

# Converse with Claude via GitHub


```python
payload = {
    "model": model_id,
    "messages": [
        {
            "role": "user",
            "content": "Write a poem about the beauty of nature."
        }
    ],
}

prefix = "Bearer "
auth_header = prefix + github_token

request = urllib.request.Request(
    endpoint,
    data=json.dumps(payload).encode("utf-8"),
    headers={
        "Authorization": auth_header,
        "Content-Type": "application/json"
    },
    method="POST"
)

with urllib.request.urlopen(request) as response:
    result = json.loads(response.read().decode("utf-8"))

print(result["choices"][0]["message"]["content"])
```
