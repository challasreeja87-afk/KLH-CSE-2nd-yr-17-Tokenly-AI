
from functools import lru_cache

import json
import urllib.request
import urllib.error

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from transformers import AutoTokenizer

app = FastAPI(
    title="TokenWise AI API",
    description="Multilingual tokenization and token analysis API",
    version="1.0.0",
)

# Allow the React frontend to communicate with this backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

TOKENIZERS = {
    "GPT-2 BPE": {
        "model": "gpt2",
        "method": "Byte Pair Encoding (BPE)",
    },
    "Multilingual BERT": {
        "model": "bert-base-multilingual-cased",
        "method": "WordPiece",
    },
    "XLM-R": {
        "model": "xlm-roberta-base",
        "method": "SentencePiece",
    },
}


class TokenizeRequest(BaseModel):
    text: str = Field(min_length=1, max_length=2000)


@lru_cache(maxsize=3)
def load_tokenizer(model_name: str):
    """Load each tokenizer once and reuse it."""
    return AutoTokenizer.from_pretrained(model_name)


@app.get("/")
def home():
    return {
        "message": "Welcome to TokenWise AI API!",
        "status": "running",
    }


@app.get("/api/health")
def health():
    return {"status": "healthy"}


@app.post("/api/tokenize")
def tokenize(request: TokenizeRequest):
    text = request.text.strip()

    if not text:
        raise HTTPException(
            status_code=400,
            detail="Please enter some text.",
        )

    results = []

    for name, details in TOKENIZERS.items():
        try:
            tokenizer = load_tokenizer(details["model"])

            encoded = tokenizer(
                text,
                add_special_tokens=True,
            )

            token_ids = encoded["input_ids"]
            tokens = tokenizer.convert_ids_to_tokens(token_ids)

            results.append({
                "name": name,
                "method": details["method"],
                "model": details["model"],
                "token_count": len(token_ids),
                "tokens": tokens,
                "token_ids": token_ids,
            })

        except Exception as error:
            results.append({
                "name": name,
                "method": details["method"],
                "model": details["model"],
                "error": str(error),
            })

    return {
        "input_text": text,
        "word_count": len(text.split()),
        "results": results,
    }


class TranslationRequest(BaseModel):
    text: str = Field(min_length=1, max_length=2000)
    source_language: str
    target_language: str


@app.post("/api/translate")
def translate(request: TranslationRequest):
    text = request.text.strip()

    if not text:
        raise HTTPException(
            status_code=400,
            detail="Please enter some text."
        )

    supported_languages = [
        "English",
        "Telugu",
        "Hindi",
    ]

    if request.source_language not in supported_languages:
        raise HTTPException(
            status_code=400,
            detail="Unsupported source language."
        )

    if request.target_language not in supported_languages:
        raise HTTPException(
            status_code=400,
            detail="Unsupported target language."
        )

    if request.source_language == request.target_language:
        raise HTTPException(
            status_code=400,
            detail="Choose two different languages."
        )

    prompt = f"""
You are a professional multilingual translator.

Translate the following text from {request.source_language}
to {request.target_language}.

Rules:
1. Preserve the complete original meaning.
2. Use natural, grammatically correct language.
3. Do not add explanations or unrelated information.
4. Do not invent or remove information.
5. Return only the translated text.

Text:
{text}
"""

    payload = {
        "model": "llama3.2",
        "messages": [
            {
                "role": "user",
                "content": prompt
            }
        ],
        "stream": False,
        "options": {
            "temperature": 0.1
        }
    }

    try:
        data = json.dumps(payload).encode("utf-8")

        req = urllib.request.Request(
            "http://localhost:11434/api/chat",
            data=data,
            headers={"Content-Type": "application/json"},
            method="POST"
        )

        with urllib.request.urlopen(req, timeout=180) as response:
            result = json.loads(response.read().decode("utf-8"))

        translated_text = result["message"]["content"].strip()

        if not translated_text:
            raise ValueError("The translation was empty.")

        # Compare token counts using the same tokenizer models.
        token_comparison = []

        for name, details in TOKENIZERS.items():
            tokenizer = load_tokenizer(details["model"])

            original_ids = tokenizer.encode(
                text,
                add_special_tokens=True
            )

            translated_ids = tokenizer.encode(
                translated_text,
                add_special_tokens=True
            )

            original_count = len(original_ids)
            translated_count = len(translated_ids)

            token_comparison.append({
                "tokenizer": name,
                "original_tokens": original_count,
                "translated_tokens": translated_count,
                "tokens_saved": original_count - translated_count,
                "reduction_percent": round(
                    ((original_count - translated_count) / original_count) * 100,
                    2
                ) if original_count else 0
            })

        return {
            "source_language": request.source_language,
            "target_language": request.target_language,
            "original_text": text,
            "translated_text": translated_text,
            "token_comparison": token_comparison
        }

    except urllib.error.URLError:
        raise HTTPException(
            status_code=503,
            detail="Ollama is unavailable. Please make sure Ollama is running."
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Translation failed: {str(error)}"
        )
