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
    Analyze the resume text. Do NOT be generous. If an experience block lacks quantifiable metrics (numbers, $, %), mark it as needing attention.
    Provide a structured JSON response EXACTLY matching this schema:
    {{
      "overallScore": 78,
      "radarChart": {{
        "leadership": 80,
        "productDesign": 90,
        "strategy": 70,
        "research": 60,
        "aiMl": 50
      }},
      "skillAlignment": [
        {{ "name": "Python", "score": 95 }},
        {{ "name": "React.js", "score": 88 }},
        {{ "name": "Agile Methodology", "score": 85 }},
        {{ "name": "AWS", "score": 70 }}
      ],
      "keyStrengths": [
        {{ "title": "Quantifiable Impact", "description": "Excellent use of metrics to demonstrate project success." }}
      ],
      "aiRecommendations": [
        {{ "title": "Action Verbs", "description": "Swap passive verbs with high-impact drivers." }}
      ],
      "keywords": {{
        "detected": 18,
        "total": 20
      }},
      "impactMetrics": {{
        "missingBlocks": 2,
        "totalBlocks": 4
      }},
      "experienceSuggestions": [
        {{
          "originalText": "Responsible for leading the design...",
          "suggestedText": "Spearheaded end-to-end design, driving a 24% increase in user acquisition.",
          "reason": "Lacks high-impact action verbs and business metrics"
        }}
      ]
    }}

    Rules:
    1. Only provide experienceSuggestions for blocks that TRULY need improvement.
    2. 'suggestedText' MUST use strong, active verbs and suggest where to insert quantifiable metrics if missing.
    3. For 'skillAlignment', extract 4-6 SPECIFIC, concrete skills (e.g., programming languages, tools, frameworks, exact methodologies) found in the text, not broad categories like 'Problem Solving'.
    4. Return ONLY valid JSON. No markdown, no preambles.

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

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)
