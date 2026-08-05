from pypdf import PdfReader


def load_pdf(file_path: str) -> str:
    """
    Reads a PDF file and returns all extracted text.
    """
    reader = PdfReader(file_path)

    text = ""

    for page in reader.pages:
        extracted = page.extract_text()
        if extracted:
            text += extracted + "\n"

    return text