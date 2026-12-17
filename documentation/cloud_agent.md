# OpenClaw Cloud Agent Setup & Connection Guide

This guide details the architecture and workflow for installing, configuring, and connecting an OpenClaw agent with an LLM provider (cloud or local) and Telegram.

## Architecture & Installation Workflow

```mermaid
flowchart TD
    subgraph cloud
        a[gemini]-->b[openrouter]

        click a "https://aistudio.google.com/api-keys?hl=ja"
        click b "https://www.google.com/goto?url=CAESVQHEIkXXToM-mnolOTTxqWfo_TZZzcUVsqWuqG2V8K17b_k34fUt-Mq0mfpNT5LqA-Qov9t-SeKGBek_i_aagiSieQKlPMbKw5dKIFavPo3bcWeoML0&gsessionid=LH49GL7w7F3DRci9Xw0g_OdJhQGT1N5h0qFqDe4CVTrfhUWyx55rRg"
    end
    subgraph mobile
        a1[telegram]---b1[line]---c1[whatsapp]
    end
    A([Start: System Preparation]) --> B[Install OpenClaw CLI / Runtime]
    B --> C[Configure LLM Provider & API Key]
    C --> D{Provider Type?}
    D -->|Cloud API| cloud
    D -->|Local LLM| F[Configure Local Endpoint: Ollama / vLLM]
    cloud --> mobile
    F --> mobile
    mobile --> H[Start & Test Gateway / Agent Runtime]
    H --> I([Agent Connected & Ready on Telegram])

    click B "https://openclaw.ai"
    click F "https://ollama.com"
    click a1 "https://telegram.me/BotFather"
```
