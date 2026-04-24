import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv

# Load .env from the parent directory (where the backend .env is located)
load_dotenv(dotenv_path='../backend/.env')

app = Flask(__name__)
CORS(app)

api_key = os.getenv("GROQ_API_KEY")
if api_key:
    client = Groq(api_key=api_key)
    print("Groq API Key loaded")
else:
    client = None
    print("GROQ_API_KEY not found in environment")

MODEL_NAME = "llama-3.3-70b-versatile"

@app.route('/api/generate', methods=['POST'])
def generate():
    data = request.json
    resume_text = data.get('text', '')

    if not resume_text.strip():
        return jsonify({"error": "No resume text provided"}), 400

    if not client:
        return jsonify({"error": "GROQ_API_KEY not configured"}), 500

    prompt = f"""
    You are an elite, hyper-critical Executive Resume Reviewer and ATS algorithmic scanner.
    You strictly adhere to Harvard Business School and FAANG-tier resume standards.
    Analyze the resume text below and return a STRICTLY CALCULATED JSON response based ONLY on what is in the resume.
    Do NOT use placeholder or example data. Every score and list must reflect what you actually read.

    Return a JSON object with EXACTLY these fields:

    {{
      "overallScore": <integer 0-100, calculated based on: ATS keyword coverage, use of metrics/numbers, impact language, action verbs, structure clarity>,
      "radarChart": {{
        "leadership": <0-100, based on evidence of leading teams, mentoring, ownership language>,
        "productDesign": <0-100, based on evidence of design, architecture, UX, system design skills>,
        "strategy": <0-100, based on strategic thinking, business impact, goal setting language>,
        "research": <0-100, based on evidence of research, data analysis, experimentation>,
        "aiMl": <0-100, based on use of AI/ML technologies, models, frameworks>
      }},
      "skillAlignment": [
        <Extract 4 to 8 SPECIFIC concrete skills from the resume text: programming languages, frameworks, tools, cloud platforms, exact technologies. Score each from 60-100 based on how prominently/deeply they appear. Format: {{ "name": "Python", "score": 90 }}>
      ],
      "keywords": {{
        "detected": <count of strong industry-relevant technical/role keywords you found in the resume>,
        "total": <estimated total important keywords expected for this type of role, typically 20-30>
      }},
      "impactMetrics": {{
        "missingBlocks": <count of experience bullet points that have NO quantifiable metrics (no numbers, %, $, multipliers)>,
        "totalBlocks": <total count of experience bullet points analyzed>
      }},
      "keyStrengths": [
        <2-3 objects {{ "title": "...", "description": "..." }} describing genuine strong points observed in this specific resume>
      ],
      "aiRecommendations": [
        <2-3 objects {{ "title": "...", "description": "..." }} describing specific, actionable improvements for this specific resume>
      ],
      "experienceSuggestions": [
        <For each experience bullet that lacks metrics or strong impact language, provide: {{ "originalText": "<exact text from resume>", "suggestedText": "<rewritten version with strong action verb + specific quantifiable impact>", "reason": "<short specific reason why it was flagged>" }}>
      ]
    }}

    Rules:
    1. All scores must be CALCULATED, not guessed. Base them strictly on what is written.
    2. skillAlignment must contain ONLY skills explicitly mentioned in the resume text.
    3. experienceSuggestions must quote the EXACT original text from the resume.
    4. keyStrengths and aiRecommendations must be specific to THIS resume, not generic advice.
    5. Return ONLY valid JSON. No markdown, no preambles, no explanation.

    Resume Text:
    {resume_text}
    """

    try:
        response = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant that ALWAYS outputs valid JSON."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            model=MODEL_NAME,
            response_format={"type": "json_object"},
            temperature=0.2,
        )
        
        ai_text = response.choices[0].message.content
        
        # Validate JSON
        try:
            parsed_json = json.loads(ai_text)
            return jsonify({"success": True, "data": parsed_json})
        except json.JSONDecodeError:
            print(f"Failed to parse AI response: {ai_text}")
            return jsonify({"error": "Failed to parse AI response"}), 500

    except Exception as e:
        print(f"Analysis error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/cover-letter', methods=['POST'])
def generate_cover_letter():
    data = request.json
    resume_text = data.get('text', '')
    target_role = data.get('targetRole', 'the target position')
    target_company = data.get('targetCompany', 'the company')

    if not resume_text.strip():
        return jsonify({"error": "No resume text provided"}), 400

    prompt = f"""
    Write a highly professional, modern, and compelling cover letter for the following candidate applying for the role of {target_role} at {target_company}.
    The cover letter must be ATS-friendly, impactful, and focus on the candidate's achievements and value proposition.
    Do NOT include placeholder brackets like [Your Name] unless absolutely necessary.
    Keep it concise (3-4 paragraphs max).

    Candidate Resume Information:
    {resume_text}
    """

    try:
        response = client.chat.completions.create(
            messages=[
                {"role": "system", "content": "You are an elite career coach writing a cover letter."},
                {"role": "user", "content": prompt}
            ],
            model=MODEL_NAME,
            temperature=0.5,
        )
        return jsonify({"success": True, "data": response.choices[0].message.content.strip()})
    except Exception as e:
        print(f"Cover letter error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/parse-resume', methods=['POST'])
def parse_resume():
    data = request.json
    resume_text = data.get('text', '')
    suggestions = data.get('suggestions', [])  # applied AI suggestions

    if not resume_text.strip():
        return jsonify({"error": "No resume text provided"}), 400

    # Apply suggestions to the text before parsing
    optimized_text = resume_text
    for s in suggestions:
        optimized_text = optimized_text.replace(s.get('originalText', ''), s.get('suggestedText', ''))

    prompt = f"""
    You are an expert resume parser. Extract structured data from the resume text below.
    Return ONLY a valid JSON object with EXACTLY this structure (no markdown, no explanation):
    {{
      "name": "<full name of the candidate>",
      "email": "<email address or empty string>",
      "phone": "<phone number or empty string>",
      "linkedin": "<linkedin URL or handle or empty string>",
      "github": "<github URL or handle or empty string>",
      "location": "<city, state/country or empty string>",
      "summary": "<professional summary paragraph - if not present, write a 2-sentence summary based on their experience>",
      "experience": [
        {{
          "title": "<job title>",
          "company": "<company name>",
          "duration": "<e.g. Jan 2022 - Present>",
          "bullets": ["<bullet point 1>", "<bullet point 2>", "..."]
        }}
      ],
      "education": [
        {{
          "degree": "<degree name e.g. B.Tech Computer Science>",
          "institution": "<university/college name>",
          "duration": "<e.g. 2019 - 2023>",
          "gpa": "<GPA or CGPA if mentioned, else empty string>"
        }}
      ],
      "skills": ["<skill1>", "<skill2>", "..."],
      "certifications": ["<cert1>", "<cert2>"]
    }}

    Rules:
    1. Extract ALL experience entries. Do not skip any.
    2. For bullets, keep the text as close to the original as possible (use the optimized versions if they differ).
    3. skills must be a flat list of individual skill strings.
    4. If a field is not found, use an empty string or empty array.
    5. Return ONLY valid JSON.

    Resume Text:
    {optimized_text}
    """

    try:
        response = client.chat.completions.create(
            messages=[
                {"role": "system", "content": "You are a precise resume parser. Output valid JSON only."},
                {"role": "user", "content": prompt}
            ],
            model=MODEL_NAME,
            response_format={"type": "json_object"},
            temperature=0.1,
        )
        parsed = json.loads(response.choices[0].message.content)
        return jsonify({"success": True, "data": parsed})
    except Exception as e:
        print(f"Parse error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
