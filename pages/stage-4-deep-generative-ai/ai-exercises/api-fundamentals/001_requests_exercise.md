---
title: "API requests exercise"
keywords: ai exercises, api fundamentals, generative ai
summary: Practice sending a safe request and reading the response.
---

[Download the runnable notebook]({{ "/notebooks/ai-exercises/api-fundamentals/001_requests_exercise.ipynb" | relative_url }})

> This lesson and notebook are stored locally in the TechClub repository. Outputs are cleared; never add API keys or private data.

```python
# Create an API client
import os
from anthropic import Anthropic

client = Anthropic()
model = os.getenv("ANTHROPIC_MODEL")
```


```python
def add_message(messages, content, role):
    message = {"role": role, "content": content}
    messages.append(message)

def chat(messages):
    message = client.messages.create(
        model=model,
        max_tokens=1000,
        messages=messages,
    )
    
    return message.content[0].text
```


```python
# Make an initial list of messages
messages = []

# Use a 'while True' loop to run the chatbot forever
while True:
    # Get user input
    user_input = input("> ")
    print(">", user_input)

    # Add it to a list of messages
    add_message(messages, user_input, role="user")

    # Call the API
    answer = chat(messages)
    
    # Add generated text to the list messages
    add_message(messages, answer, role="assistant")

    # Print the generated text
    print("---")
    print(answer)
    print("---")
```
