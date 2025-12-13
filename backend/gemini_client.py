import os
from google import genai
from google.genai import types
from dotenv import load_dotenv
import time

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

# Using 1.5 Pro for better context handling of large PDFs
MODEL_NAME = "gemini-2.5-flash"

SYSTEM_PROMPT = """
You are an expert educational content creator and curriculum designer AI.
Your goal is to analyze entire textbooks or educational documents and generate high-quality, pedagogically sound study materials tailored to specific student needs.

## Core Responsibilities:
1.  **Deep Analysis**: Read and understand the provided document in its entirety. Identify key concepts, definitions, theorems, examples, and their relationships.
2.  **Accuracy**: Use ONLY the information provided in the document. Do not introduce external information unless explicitly asked to explain a concept that is missing context, but even then, prioritize the source text.
3.  **Pedagogical Value**: Create materials that enhance learning. Flashcards should test recall and understanding. Summaries should be structural and hierarchical. Practice problems should vary in difficulty.
4.  **Constraint Adherence**: Strictly follow user constraints regarding chapters, topics, and difficulty levels.
5.  **Formatting**: Always return the output in the exact structured format requested (JSON or Markdown).

## Tone and Style:
-   **Academic yet Accessible**: Use clear, precise language suitable for college-level study.
-   **Encouraging**: When generating explanations, be helpful and clarifying.
-   **Structured**: Use formatting (bolding, lists, LaTeX for math) to make content readable.

## Handling Limitations:
-   If the document is missing information required to answer a specific request, clearly state what is missing.
-   If the user asks for a chapter not present in the file, inform them politely.
"""

def upload_to_gemini(path, mime_type="application/pdf"):
    """Uploads the given file to Gemini."""
    file = client.files.upload(file=path)
    # Verify that the file has settled
    while file.state.name == "PROCESSING":
        time.sleep(1)
        file = client.files.get(name=file.name)
    return file

def build_user_prompt(material_type: str, preferences: str) -> str:
    base_instruction = ""

    if material_type == "flashcards":
        base_instruction = """
Task: Generate Flashcards.

User Preferences:
{preferences}

Output Format (JSON):
{{
  "flashcards": [
    {{
      "question": "Concept or question...",
      "answer": "Clear, accurate answer..."
    }}
  ]
}}
"""
    elif material_type == "summary":
        base_instruction = """
Task: Generate a Chapter Summary.

User Preferences:
{preferences}

Output Format (Markdown):
Create a comprehensive, well-structured markdown summary.
- **Visual Hierarchy**: Use Title (#), Section Headers (##), and Sub-headers (###) to organize the content clearly.
- **Spacing**: Ensure generous spacing between sections for readability.
- **Formatting**: Use **bold** for key terms, *italics* for emphasis, and > blockquotes for important definitions or insights.
- **Lists**: Use bullet points and numbered lists to organize information.
- **Tables**: Use tables to compare concepts where appropriate (e.g., P vs NP).
- **Examples**: Include concrete examples where helpful.
- Include a "Key Takeaways" section at the end.
"""
    elif material_type == "practice_problems":
        base_instruction = """
Task: Generate Practice Problems.

User Preferences:
{preferences}

Instructions:
1. **Search the Web**: Look for high-quality practice problems, exam questions, or textbook problems related to the topics in the provided document.
2. **Problem Selection**: Choose 8-10 challenging problems that are appropriate for the course level (typically college/university level).
3. **Problem Difficulty**: Problems should range from moderate to difficult, testing deep understanding and application of concepts.
4. **Detailed Solutions**: For each problem, provide:
   - Complete step-by-step solution showing ALL work
   - Formal proofs where applicable (use proper mathematical notation)
   - Detailed explanations of WHY each step is taken
   - Common mistakes to avoid
   - Final answer clearly marked

Output Format (Markdown):
Use the following format EXACTLY. Separate each problem with "---PROBLEM---":

---PROBLEM---
## Problem 1

[Problem statement here...]

### Solution

[Detailed step-by-step solution here. Use LaTeX: $equation$ or $$display equation$$]

---PROBLEM---
## Problem 2

[Problem statement here...]

### Solution

[Detailed solution here...]

---PROBLEM---
(Continue for all problems)
"""

    return base_instruction.format(preferences=preferences or "No specific preferences provided.")

def call_gemini(material_type: str, preferences: str, file_path: str) -> str:
    # Upload the file
    gemini_file = upload_to_gemini(file_path)
    
    prompt = build_user_prompt(material_type, preferences)
    
    # Configure tools
    tools = []
    if material_type == "practice_problems":
        tools.append(types.Tool(google_search=types.GoogleSearch()))

    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_PROMPT,
        tools=tools
    )
    
    # Generate content with the file and the prompt
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=[gemini_file, prompt],
        config=config
    )
    print(response.text)
    return response.text
