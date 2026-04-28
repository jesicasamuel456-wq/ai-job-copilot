import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("http://127.0.0.1:8000/upload-resume", formData);
    setResumeText(res.data.resume_text);
  };

  const handleAnalyze = async () => const handleAnalyze = async () => {
  setLoading(true); // START loading

  try {
    const res = await axios.post("http://127.0.0.1:8000/analyze", {
      resume: resumeText,
      job: jobDesc,
    });

    setResult(res.data.result);
  } catch (error) {
    console.error(error);
    alert("Error analyzing");
  }

  setLoading(false); // STOP loading
};
{loading && <p>Analyzing...</p>}
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>🚀 AI Job Copilot</h1>

      <div style={{ marginBottom: "20px" }}>
        <h3>Upload Resume</h3>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleUpload}>Upload</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>Paste Job Description</h3>
        <textarea
          rows="6"
          style={{ width: "100%" }}
          placeholder="Paste job description..."
          onChange={(e) => setJobDesc(e.target.value)}
        />
      </div>

      <button onClick={handleAnalyze} style={{ width: "100%", padding: "10px" }}>
        Analyze
      </button>

      <div style={{ marginTop: "30px" }}>
        <h3>Result</h3>
        <pre style={{ background: "#f4f4f4", padding: "10px" }}>
          {result}
        </pre>
      </div>
    </div>
  );
}

export default App;