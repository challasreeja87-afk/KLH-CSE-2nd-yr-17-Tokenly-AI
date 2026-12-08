# KLH-CSE-2nd-yr-17-Tokenly-AI

# TokenWise AI 🌐

### Understand. Compare. Optimize.

## About the Project

TokenWise AI is a project that helps us understand how text is processed by AI models and how tokens are counted.

Whenever we give text to an AI model, the text is split into smaller parts called *tokens*. Different AI models may split the same sentence in different ways. This can affect how many tokens are used and may affect the cost of using an AI API.

We built TokenWise AI to make this process easier to understand. It allows users to learn about Generative AI, compare different tokenizers and translate text between English, Telugu and Hindi.

## Project Modules

### 1. GenAI Learning

This module introduces the basic concepts of Artificial Intelligence and Generative AI.

It covers:
- Artificial Intelligence (AI)
- Machine Learning (ML)
- Deep Learning
- Natural Language Processing (NLP)
- Generative AI
- Large Language Models (LLMs)

It also explains how text moves through an AI model, from user input to the final output.

### 2. Tokenization Lab

This module allows users to enter text and compare how different tokenizer methods split it into tokens.

We have included three tokenizer methods:

- **GPT-2 – BPE:** Byte Pair Encoding
- **Multilingual BERT – WordPiece**
- **XLM-R – SentencePiece**

The module displays:
- Total number of tokens
- Individual tokens
- Token IDs
- Comparison between tokenizer methods
- A recommendation showing which tested tokenizer uses the fewest tokens

This helps users understand that different models can process the same text differently.

### 3. Multilingual Translation

This module allows users to translate text between:
- English
- Telugu
- Hindi

It uses the Llama 3.2 model through Ollama to generate translations.

After translation, the module compares the token counts of the original and translated text using the three tokenizer methods.

A **Token Saver Mode** is also planned for a future update. Its goal is to create shorter translations while keeping the original meaning.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the website |
| CSS | Designing the website |
| Python | Backend development |
| FastAPI | Connecting frontend and backend |
| Hugging Face Transformers | Tokenization |
| Ollama | Running the Llama 3.2 model |
| Swagger UI | Testing API endpoints |

## How the Project Works

1. The user opens the TokenWise AI website.
2. The user selects a module.
3. In the Tokenization Lab, the entered text is sent to the backend.
4. The backend processes the text using three tokenizer methods.
5. The results are sent back and displayed on the website.
6. In the Translation module, Ollama generates the translated text.
7. The backend compares the token counts of the original and translated text.

## Project Folder Structure

```text
Gen_AI_2520030206/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Learn.jsx
│   │   │   ├── TokenizationLab.jsx
│   │   │   ├── Translate.jsx
│   │   │   └── About.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── week1/
├── week2/
├── ...
│
├── Start_TokenWise.bat
└── README.md
```

## How to Run the Project

### Requirements

Before running the project, install:

- Python
- Node.js and npm
- Ollama

### First-Time Setup

**1. Install backend packages**

Open a terminal in the main project folder and run:

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
python -m pip install -r backend/requirements.txt
```

**2. Install frontend packages**

```bash
cd frontend
npm install
cd ..
```

**3. Download the translation model**

```bash
ollama pull llama3.2
```

### Start the Project

After the first-time setup, Windows users can simply double-click:

```text
Start_TokenWise.bat
```

The launcher starts the backend and frontend and opens the website.

Website address:

http://localhost:5173/

Backend API documentation:

http://localhost:8000/docs

Keep the terminal windows open while using the website.

## Current Progress

- [x] GenAI Learning Module
- [x] Tokenization Lab
- [x] Multilingual Translation API integration
- [x] Three tokenizer methods
- [x] Token count comparison
- [x] Frontend and backend connection
- [x] Basic API testing
- [x] One-click project launcher
- [ ] Token Saver Mode
- [ ] Complete frontend testing and final improvements

## Future Improvements

We plan to add:
- Token Saver Mode
- Better translation results
- More language support
- Token usage and cost estimation
- A more detailed comparison of token usage

## Conclusion

TokenWise AI is our attempt to make tokenization and Generative AI easier to understand through a simple website.

By bringing learning, token comparison and multilingual translation together, we hope to help users understand how AI handles text and why token usage matters.

---

**Project:** TokenWise AI  
**Tagline:** Understand. Compare. Optimize.
