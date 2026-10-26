---
title: "Chatbot with GitHub Models"
keywords: chatbot, generative ai, api, exercise
permalink: ai-chatbot-github-models.html
summary: Build a small chatbot using a hosted model endpoint and an environment variable for authentication.
---

{% include note.html content="Review the setup and never commit API keys or private data." %}

[Download the runnable notebook]({{ "/notebooks/ai-exercises/02-chatbot-github-models.ipynb" | relative_url }})

> **TechClub adaptation:** This downloadable exercise was imported for educational use from the source repository listed below. Outputs were cleared; do not add API keys or private data.
>
> Imported from `sangit6031hub/claude-ai-exercise`, `chat-bot-exercise.ipynb`.
>
> Review the lesson page before running the notebook.


# Chat Bot Exercise
### Setup (GitHub Models + Claude)

Before running this API-based exercise, follow the [setup and credentials guide]({{ "/setup-and-credentials.html" | relative_url }}) and confirm that `GITHUB_TOKEN` is available without printing its value.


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
