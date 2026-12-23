# ShivvAI | AI Test Case Generator

A personal QA engineering project that turns a short feature description into a structured draft test suite. It is designed to support test design and exploratory planning, rather than replace a QA engineer's review or run automated tests.

**Deployment:** [qa-ai-agent-rust.vercel.app](https://qa-ai-agent-rust.vercel.app/)  
**Author:** [Paramasivan](https://github.com/smartshivv24) · Senior Test Engineer, Chennai

## What it does

- Generates positive, negative, edge and boundary-value test case ideas from a feature description.
- Offers six prompt modes: Full Suite, API, UI/UX, Security, Performance and Mobile.
- Provides quick templates for login, checkout, registration, search/filter, file upload and profile editing.
- Prompts the model to include a test case ID, description, preconditions, steps and expected result.
- Displays the generated response as plain text, with copy and text-file download options.
- Uses a QA-specific system prompt to discourage unrelated requests.

## Try it

1. Open the deployment link above, or start the local development server.
2. Select a test mode and enter a feature description (up to 500 characters in the web form).
3. Select **Generate**.
4. Review the proposed scenarios against the actual requirements; copy or download the result.

Example input:

> Login with email and password, a five-attempt lockout, and a password reset link.

Suggested QA follow-up: check whether the generated cases include valid and invalid credentials, the lockout boundary, reset-link expiry and recovery after lockout. Add missing expectations based on the application's actual requirements.

## Architecture

```mermaid
flowchart LR
    U[User] --> F["Web form · HTML/CSS/JavaScript"]
    F -->|POST /api/generate| A["Vercel Function · JavaScript"]
    A -->|QA-focused system prompt + feature| G["Groq Chat Completions API"]
    G --> A
    A -->|JSON result| F
    F --> O["Review / copy / download"]
```

| Layer | Implementation |
| --- | --- |
| Frontend | Vanilla HTML, CSS and JavaScript in `index.html` |
| Backend | `api/generate.js`, a serverless HTTP handler |
| Model provider | Groq, using the configured `llama-3.1-8b-instant` model |
| Hosting | Vercel |
| Output | Plain text, not a validated test-management or automation format |

The main web flow sends a JSON request containing `message` to `/api/generate`. The server adds the QA-specific system prompt and makes the model request using the server-side `GROQ_API_KEY` environment variable. The generated text is returned in a JSON `result` field.

## Run locally

Prerequisites: Git, Node.js 22 or later for the current Vercel CLI, a Vercel account/project, and your own Groq API key.

```bash
git clone https://github.com/smartshivv24/qa-ai-agent.git
cd qa-ai-agent
npx vercel link
npx vercel env add GROQ_API_KEY development
npx vercel dev
```

Follow the CLI prompts to authenticate and link a personal development project. Enter the key only when prompted, then open the local URL printed by Vercel. If deploying independently, configure the environment variable for the relevant environments in Vercel before deploying.

Opening `index.html` directly from the file system will display the page but will not provide the serverless `/api/generate` endpoint.

References: [Groq API setup](https://console.groq.com/docs/quickstart) · [Vercel local development](https://vercel.com/docs/cli/dev) · [Vercel environment variables](https://vercel.com/docs/environment-variables).

## Repository layout

```text
qa-ai-agent/
├── index.html        # Generator web interface
├── api/
│   └── generate.js   # Model request and response handler
├── agent.js          # Early model-request experiment
├── liveagent.js      # Command-line QA generation experiment
└── listmodels.js     # Earlier model discovery experiment
```

The root-level JavaScript scripts are development experiments, separate from the web application's main entry point.

### Optional: list Gemini models

The model-discovery experiment `listmodels.js` requires a separate `GEMINI_API_KEY` environment variable. It is not needed for the Groq-powered web generator.

Use a key from [Google AI Studio](https://aistudio.google.com/apikey). Set the variable in your local shell or a secret manager, then run:

```bash
node listmodels.js
```

Alternatively, on Node.js 22+, place the variable in a local `.env.local` file (ignored by Git) and load it at runtime:

```bash
node --env-file=.env.local listmodels.js
```

Keep the value private. Never put an actual key in a source file, commit, screenshot, or terminal-sharing session. See [Google's API key guidance](https://ai.google.dev/gemini-api/docs/api-key).

## Limitations and responsible use

- Generated cases are suggestions and may be incomplete, inaccurate, or inconsistent. Review coverage, business rules, security impact and expected results before using them in a test plan.
- The model produces text only; it does not execute tests, scan for vulnerabilities or perform load testing.
- QA-only scope is prompted, not a security boundary or guaranteed filter.
- Model availability, service limits and response time depend on the external provider. The current implementation does not include production-grade authentication, rate limiting, comprehensive error handling, persistent generation history or automated test coverage.
- Use synthetic, non-sensitive feature descriptions. Do not submit customer data, personal information, passwords, confidential source code or production credentials to a public demo.
- Keep all API keys in server-side environment variables or an approved secret store. Do not commit them to source control or expose them in browser code.

## Next steps

- Improve server-side validation and error handling for invalid requests and upstream failures.
- Add automated UI and API tests, including mock responses for deterministic checks.
- Validate output against a structured schema and support export to CSV/JSON.
- Add production-appropriate authentication and request throttling before broader deployment.

## Related project

[AI-Skills-QA-Agent-KT-Presentation](https://github.com/smartshivv24/AI-Skills-QA-Agent-KT-Presentation) – a knowledge-transfer presentation about the QA agent.
