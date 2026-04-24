import streamlit as st
import google.generativeai as genai
import os
from dotenv import load_dotenv
import PyPDF2

# ----------------------------
# 1. Load environment variables
# ----------------------------
load_dotenv()  # loads .env from project root

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    st.error("❌ GOOGLE_API_KEY not found. Check your .env file")
    st.stop()

genai.configure(api_key=api_key)

# ----------------------------
# 2. Model setup
# ----------------------------
MODEL_NAME = "gemini-2.5-flash"

try:
    model = genai.GenerativeModel(MODEL_NAME)
except Exception as e:
    st.error(f"❌ Model initialization failed: {e}")
    st.stop()

# ----------------------------
# 3. PDF text extractor
# ----------------------------
def extract_text_from_pdf(file):
    text = ""
    pdf_reader = PyPDF2.PdfReader(file)

    for page in pdf_reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"

    return text.strip()

# ----------------------------
# 4. UI Layout
# ----------------------------
st.set_page_config(page_title="Resume Genie AI", layout="centered")

st.title("📄 Resume Genie AI")
st.write("Upload a PDF resume or paste text to get AI analysis")

# ----------------------------
# 5. Upload PDF
# ----------------------------
uploaded_file = st.file_uploader("Upload Resume (PDF)", type=["pdf"])

resume_text = ""

if uploaded_file is not None:
    resume_text = extract_text_from_pdf(uploaded_file)

    st.success("✅ PDF extracted successfully!")

    with st.expander("📄 View extracted text"):
        st.write(resume_text)

# ----------------------------
# 6. Manual text input
# ----------------------------
st.subheader("OR Paste Resume Text")
manual_text = st.text_area("Paste here", height=250)

if manual_text:
    resume_text = manual_text

# ----------------------------
# 7. AI Analysis
# ----------------------------
if st.button("Analyze Resume"):

    if not resume_text:
        st.warning("⚠️ Please upload or enter resume text")
        st.stop()

    prompt = f"""
You are an expert HR analyst and ATS system.

Analyze the resume and provide:

1. Key skills (technical + soft skills)
2. Work experience summary
3. Strengths
4. Weaknesses
5. ATS compatibility score (0–100)
6. Suggestions to improve hiring chances

Resume:
{resume_text}
"""

    with st.spinner("Analyzing resume with Gemini AI..."):
        try:
            response = model.generate_content(prompt)

            st.subheader("📊 AI Analysis Result")
            st.write(response.text)

        except Exception as e:
            st.error(f"❌ Error during analysis: {e}")