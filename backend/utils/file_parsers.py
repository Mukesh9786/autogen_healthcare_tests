import PyPDF2
import docx
import io

def parse_file(file_content: bytes, filename: str) -> str:
    """
    Parses the content of a file and returns the text.
    Supports PDF, DOCX, and TXT files.
    """
    if filename.endswith(".pdf"):
        return parse_pdf(file_content)
    elif filename.endswith(".docx"):
        return parse_docx(file_content)
    elif filename.endswith(".txt"):
        return file_content.decode("utf-8")
    else:
        # For other file types, try to decode as text
        try:
            return file_content.decode("utf-8")
        except UnicodeDecodeError:
            raise ValueError(f"Unsupported file type: {filename}. Could not decode as text.")


def parse_pdf(file_content: bytes) -> str:
    """
    Parses the content of a PDF file and returns the text.
    """
    text = ""
    with io.BytesIO(file_content) as f:
        reader = PyPDF2.PdfReader(f)
        for page in reader.pages:
            text += page.extract_text()
    return text


def parse_docx(file_content: bytes) -> str:
    """
    Parses the content of a DOCX file and returns the text.
    """
    text = ""
    with io.BytesIO(file_content) as f:
        doc = docx.Document(f)
        for para in doc.paragraphs:
            text += para.text + "\n"
    return text
