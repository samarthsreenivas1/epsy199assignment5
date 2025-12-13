from pypdf import PdfReader

def extract_text_from_pdf(file_obj, max_chars: int = 20000) -> str:
    reader = PdfReader(file_obj)
    texts = []
    for page in reader.pages:
        texts.append(page.extract_text() or "")
        if sum(len(t) for t in texts) > max_chars:
            break
    raw = "\n\n".join(texts)
    return raw[:max_chars]
