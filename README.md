# AI Textbook Study Material Generator

A React + FastAPI web app that lets you upload a textbook PDF and generate study materials (practice problems, flashcards, study guides, summaries).

## Prereqs
- Node.js (v18+ recommended)
- Python (3.10+ recommended)

## Run Locally

### 1) Clone the repo
git clone https://github.com/samarthsreenivas1/epsy199assignment5.git

cd epsy199assignment5

### 2) Start the backend (FastAPI)
cd backend

python3 -m venv .venv

source .venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload --port 8000


Backend runs at:

http://localhost:8000

### 3) Start the frontend (React)
Open a new terminal window/tab:

cd frontend

npm install

npm run dev

Frontend runs at:

http://localhost:5173

## How to Use
- Open http://localhost:5173
  
- Drag and drop a PDF textbook
  
- Choose a study material type
  
- Add optional preferences (example: "Only use chapters 2-4")
  
- Click Generate

## Stop the App
Press Ctrl + C in each terminal to stop the frontend/backend servers.
