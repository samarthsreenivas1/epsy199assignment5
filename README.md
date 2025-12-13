# AI Textbook Study Material Generator

React + FastAPI app that lets you upload a textbook PDF and generate study materials (flashcards, practice problems, study guides, summaries) using Gemini.

## Prereqs
- Node.js (v18+ recommended)
- Python (3.10+ recommended)
- Gemini API key

## Setup + Run

### 1) Clone
```bash
git clone https://github.com/samarthsreenivas1/epsy199assignment5.git
cd epsy199assignment5

2) Backend (FastAPI)

cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

Run backend:

uvicorn main:app --reload --port 8000

3) Frontend (React)

Open a new terminal:

cd frontend
npm install
npm run dev

