import { useState } from "react"

// 👇 Local API URL (your FastAPI backend)
const API_BASE = "http://localhost:8000"

export function useInterviewQuestions() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [questions, setQuestions] = useState([])

  /**
   * generateQuestions({
   *   domain: string,            // e.g. "Backend Developer"
   *   adapter: string,           // "Sql" | "Dsa" | "Technical" | "Behavioral" | "Hr" | "CaseStudy"
   *   resumeText: string,        // plain text from resume (parse client-side if file)
   *   jobDescription: string,    // plain text JD
   *   n?: number,                // number of questions (default 8)
   * })
   */
  const generateQuestions = async ({
    domain,
    adapter,
    resumeText,
    jobDescription,
    n = 8,
  }) => {
    setLoading(true)
    setError(null)

    try {
      // Create FormData for the API
      const formData = new FormData()
      formData.append("domain", domain)
      formData.append("interview_type", adapter) // Map adapter to interview_type
      formData.append("resume_text", (resumeText || "").toString())
      formData.append("jd_text", (jobDescription || "").toString())
      formData.append("n", n.toString())

      const res = await fetch(`${API_BASE}/gen_questions`, {
        method: "POST",
        body: formData, // Send as FormData instead of JSON
      })

      if (!res.ok) throw new Error(`Server returned ${res.status}`)
      const data = await res.json()

      setQuestions(Array.isArray(data.questions) ? data.questions : [])
    } catch (err) {
      console.error("❌ Failed to fetch questions:", err)
      setQuestions([])
      setError(err.message || "Failed to generate questions.")
    } finally {
      setLoading(false)
    }
  }

  return { questions, loading, error, generateQuestions }
}

