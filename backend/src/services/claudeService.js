const { genAI, GEMINI_MODEL } = require('../config/claude');
const { truncateText } = require('../utils/helpers');
const logger = require('../utils/logger');

async function analyzeResume(resumeText, jobDescription) {
  const truncatedResume = truncateText(resumeText, 6000);
  const truncatedJD = truncateText(jobDescription, 3000);

  const prompt = `You are an expert ATS (Applicant Tracking System) analyst and career coach.
Analyze the resume against the job description below and return ONLY a valid JSON object — no markdown, no explanation, no code blocks.

RESUME:
${truncatedResume}

JOB DESCRIPTION:
${truncatedJD}

Return exactly this JSON structure:
{
  "ats_score": <integer 0-100>,
  "score_breakdown": {
    "keyword_match": <integer 0-100>,
    "skills_relevance": <integer 0-100>,
    "experience_match": <integer 0-100>,
    "education_match": <integer 0-100>
  },
  "matched_skills": [<strings of skills present in both resume and JD>],
  "missing_skills": [<strings of important skills from JD not found in resume>],
  "suggestions": [<strings, each a specific actionable improvement suggestion>],
  "improved_bullet_points": [
    {
      "original": "<exact bullet point from resume>",
      "improved": "<rewritten version with stronger action verb, quantifiable metrics, and impact>"
    }
  ],
  "summary": "<2-3 sentence overall assessment>"
}`;

  try {
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      generationConfig: {
        responseMimeType: 'application/json',
        maxOutputTokens: 4096,
        temperature: 0.3,
      },
    });

    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();
    const analysis = JSON.parse(rawText);
    return analysis;
  } catch (err) {
    logger.error('Gemini analysis failed:', err);
    throw new Error('AI analysis failed. Please try again.');
  }
}

module.exports = { analyzeResume };
