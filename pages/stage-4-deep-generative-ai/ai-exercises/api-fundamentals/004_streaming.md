---
title: "Streaming responses"
keywords: ai exercises, api fundamentals, generative ai
summary: Display a response incrementally as it is generated.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/api-fundamentals/004_streaming.ipynb" | relative_url }})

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
```

### Understanding Stream Events
When you enable streaming, Claude sends back several types of events:

* MessageStart - A new message is being sent
* ContentBlockStart - Start of a new block containing text, tool use, or other content
* ContentBlockDelta - Chunks of the actual generated text
* ContentBlockStop - The current content block has been completed
* MessageDelta - The current message is complete
* MessageStop - End of information about the current message

### Basic Streaming Implementation
To enable streaming, add 'stream=True' to your messages.create call:
