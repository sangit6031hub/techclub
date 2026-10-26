---
title: "Complete setup and credentials guide"
keywords: setup, python, jupyter, virtual environment, claude, anthropic, github models, api token, secrets
permalink: setup-and-credentials.html
summary: Set up Python, notebooks, student packages, and optional AI providers without exposing credentials.
---

# Complete setup and credentials guide

Use this page when setting up a computer, then return to the relevant section when a lesson needs an additional package or provider. You can complete the foundations, data, and RAG lessons without an API token.

## Safety and permission first

Before creating a token:

- Ask a parent, teacher, or club leader if your school requires approval.
- Check the provider's age, account, billing, and acceptable-use rules.
- Use a school-approved account, not another person's token.
- Set a spending limit or use a free educational allocation when available.
- Never paste a token into chat, a notebook, a screenshot, a Git commit, or an issue.
- If a token is exposed, revoke it immediately and tell the supervising adult.

An API token is a password that lets a program act as your account. It is not a lesson answer and should not be shared with classmates.

## 1. Install Python

Install a current Python 3 release from the [official Python downloads page](https://www.python.org/downloads/). During installation on Windows, enable the option to add Python to `PATH` if the installer offers it.

Check the installation:

```bash
python --version
```

If that command is unavailable:

```bash
python3 --version
```

On Windows PowerShell, also try:

```powershell
py --version
```

Use the command that reports Python 3 for the remaining commands. Do not mix multiple Python installations without checking which one owns the active environment.

## 2. Create a project environment

Create one folder per project. From that folder:

macOS or Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
```

Windows PowerShell:

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
```

Windows Command Prompt:

```bat
py -m venv .venv
.venv\Scripts\activate.bat
python -m pip install --upgrade pip
```

Confirm that the active interpreter owns package installation:

```bash
python -c "import sys; print(sys.executable)"
python -m pip --version
```

Install the shared data and notebook dependencies:

```bash
python -m pip install -r requirements-student.txt
```

Install advanced or provider-specific packages only when a lesson requires them.

## 3. Start Jupyter

From the activated environment:

```bash
jupyter lab
```

Open the local URL printed by Jupyter. Create a notebook inside the project folder, select the environment's Python kernel, and run:

```python
import sys
print(sys.executable)
print("Notebook setup works")
```

If the notebook kernel does not use `.venv`:

```bash
python -m pip install ipykernel
python -m ipykernel install --user --name techclub-project --display-name "Python (techclub-project)"
```

Read [the Jupyter notebook workflow]({{ "/jupyter-notebooks.html" | relative_url }}) before running an imported exercise.

## 3a. Use Jupyter in VS Code

VS Code can run notebooks through its official extensions, so you do not have to open JupyterLab in a browser.

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the **Extensions** view (`View` → `Extensions`).
3. Install **Python** by Microsoft (`ms-python.python`).
4. Install **Jupyter** by Microsoft (`ms-toolsai.jupyter`).
5. Open the project folder that contains `.venv`.
6. Open an existing `.ipynb` file or create a new Jupyter Notebook from the Command Palette.
7. Select the `.venv` interpreter:
   - Open the Command Palette with `Cmd+Shift+P` on macOS or `Ctrl+Shift+P` on Windows/Linux.
   - Run **Python: Select Interpreter**.
   - Choose the interpreter inside `.venv`.
8. In the notebook's top-right **Select Kernel** menu, choose the same `.venv` Python environment.
9. Run the setup cell first, then run cells from top to bottom with the play button or `Shift+Enter`.

Verify the selected kernel with:

```python
import sys
print(sys.executable)
```

The printed path should contain `.venv`. If the environment is not listed, run the `ipykernel` installation command above in the activated environment, then reload VS Code and select the kernel again.

Useful VS Code actions:

| Action | How |
|---|---|
| Run the current cell | `Shift+Enter` or the cell play button |
| Run all cells | Notebook toolbar → **Run All** |
| Restart notebook state | Notebook toolbar → **Restart Kernel** |
| Choose another environment | **Select Kernel** → choose a different Python interpreter |
| Inspect variables | Open the **Variables** view while a cell is paused or after it runs |
| Convert a Python script into cells | Separate sections with `# %%`, then use **Run Cell** |

Do not use the **Run All** button until you have read the notebook. Imported notebooks may call external services, create files, or use credentials.

## 4. Install optional packages

Install packages into the active environment with `python -m pip`:

```bash
python -m pip install package-name
```

For the API exercises:

```bash
python -m pip install anthropic python-dotenv
```

For PyTorch, follow the [official installation selector](https://pytorch.org/get-started/locally/) because the correct command depends on the operating system and hardware.

## 5. Use a local environment file safely

For API exercises, create a file named `.env` in the project folder. Never commit it:

```text
ANTHROPIC_API_KEY=replace_with_your_token
ANTHROPIC_MODEL=replace_with_a_model_name_allowed_by_your_account
GITHUB_TOKEN=replace_with_your_github_models_token
```

Only define variables needed by the exercise. The repository's `.gitignore` excludes `.env` and `.env.*` while allowing an example file. Keep values private and do not print them.

Load variables in Python:

```python
import os
from dotenv import load_dotenv

load_dotenv()
required = "ANTHROPIC_API_KEY"
if not os.getenv(required):
    raise RuntimeError(f"Set {required} in .env before running this exercise.")

print("Credential name found; value was not displayed.")
```

## 6. Direct Claude API exercise

The prompt-structure exercise uses the Anthropic Python SDK. Read the [official Anthropic API documentation](https://docs.anthropic.com/en/docs/initial-setup) and confirm that your account and school allow the use.

Set `ANTHROPIC_API_KEY` and, if the lesson requires it, `ANTHROPIC_MODEL` in `.env`. The exercise loads them through `python-dotenv`; it must not contain a literal key.

A safe initialization check is:

```python
import os
from anthropic import Anthropic
from dotenv import load_dotenv

load_dotenv()
if not os.getenv("ANTHROPIC_API_KEY"):
    raise RuntimeError("ANTHROPIC_API_KEY is missing.")

client = Anthropic()
print("Anthropic client initialized.")
```

Client initialization does not prove that the account can use a selected model. Follow the provider's current model and usage documentation when a request fails.

## 7. GitHub Models exercise

The chatbot exercise uses a GitHub token with access to the configured GitHub Models endpoint. Read the [GitHub Models documentation](https://docs.github.com/en/github-models) and follow your school's approval process before requesting access.

Create a token with the least privilege required by the exercise and store it only as:

```text
GITHUB_TOKEN=replace_with_your_token
```

The notebook reads `GITHUB_TOKEN` from the environment and sends it as an authorization header. Never replace that code with a literal token. Model names, endpoint URLs, availability, quotas, and permissions can change; use provider documentation if the imported exercise reports an access or model error.

## 8. Keyless learning path

You do not need credentials to learn most of TechClub:

- Complete Python, NumPy, pandas, visualization, statistics, and classical ML locally.
- Run the RAG chunking exercise with its embedded sample document.
- Practice prompt design using written mock responses.
- Use a local or school-provided model only after checking privacy and hardware requirements.
- Replace API calls with a function that returns a fixed sample response while learning application structure.

A project is valid when it demonstrates the workflow with a safe local substitute.

## 9. Troubleshooting setup

| Problem | Check |
|---|---|
| Package imports fail | Activate `.venv`, run `python -m pip show package-name`, and verify the notebook kernel path. |
| `.env` seems ignored | Confirm the file is named exactly `.env` and is in the project folder. |
| Token appears missing | Restart the kernel after changing `.env`; do not print the token. |
| Access or model error | Check account permission, provider documentation, model availability, quota, and endpoint configuration. |
| Windows activation is blocked | Ask an administrator or use Command Prompt; do not weaken security policy without adult guidance. |
| Requests cost money | Stop, check quotas and billing, and ask the supervising adult before retrying. |

For help, include the Python version, operating system, package versions, exact error message, and smallest failing code. Never include `.env` contents. Continue with the [troubleshooting guide]({{ "/troubleshooting.html" | relative_url }}).

## Setup completion checklist

- [ ] Python 3 runs from the intended interpreter.
- [ ] A project `.venv` is active.
- [ ] Shared packages install successfully.
- [ ] Jupyter starts with the project kernel.
- [ ] A notebook runs from a fresh kernel.
- [ ] `.env` is ignored and contains no committed secret.
- [ ] Provider account and school permissions are confirmed before API use.
- [ ] A keyless fallback is available.

## References

- [Python downloads](https://www.python.org/downloads/)
- [Python virtual environments](https://docs.python.org/3/library/venv.html)
- [Jupyter documentation](https://docs.jupyter.org/en/latest/)
- [Anthropic API documentation](https://docs.anthropic.com/en/docs/initial-setup)
- [GitHub Models documentation](https://docs.github.com/en/github-models)
- [PyTorch installation selector](https://pytorch.org/get-started/locally/)
