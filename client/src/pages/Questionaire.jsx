import React, { useState } from "react";
import "./Questionaire.css";
import { useNavigate } from "react-router-dom";

const questions = [
  { label: "Upload your scalp image", type: "file", name: "image" },
  { label: "How often do you wash your hair?", name: "washFrequency", options: ["Daily", "Every other day", "Once a week", "Rarely"] },
  { label: "What type of shampoo do you use?", name: "shampooType", options: ["Anti-dandruff", "Moisturizing", "Volumizing", "Clarifying", "Other"] },
  { label: "Do you use conditioner?", name: "useConditioner", options: ["Yes", "No"] },
  { label: "How often do you oil your hair?", name: "oilFrequency", options: ["Daily", "Weekly", "Occasionally", "Never"] },
  { label: "Do you experience hair fall?", name: "hairFall", options: ["Yes", "No"] },
  { label: "Do you have dandruff?", name: "dandruff", options: ["Yes", "No"] },
  { label: "Is your scalp itchy?", name: "itchyScalp", options: ["Yes", "No"] },
  { label: "Do you have a dry scalp?", name: "dryScalp", options: ["Yes", "No"] },
  { label: "Do you have an oily scalp?", name: "oilyScalp", options: ["Yes", "No"] },
  { label: "Do you use heat styling tools?", name: "heatStyling", options: ["Regularly", "Occasionally", "Never"] },
  { label: "Do you color your hair?", name: "colorHair", options: ["Yes", "No"] },
  { label: "Do you have split ends?", name: "splitEnds", options: ["Yes", "No"] },
  { label: "What is your hair type?", name: "hairType", options: ["Straight", "Wavy", "Curly", "Coily"] },
  { label: "What is your scalp type?", name: "scalpType", options: ["Normal", "Dry", "Oily", "Combination"] },
  { label: "Do you experience scalp acne?", name: "scalpAcne", options: ["Yes", "No"] },
  { label: "Do you sweat excessively on your scalp?", name: "sweatScalp", options: ["Yes", "No"] },
  { label: "How often do you expose your hair to the sun?", name: "sunExposure", options: ["Daily", "Sometimes", "Rarely", "Never"] },
  { label: "Do you have any scalp allergies?", name: "scalpAllergies", options: ["Yes", "No"] },
  { label: "Do you take any medications affecting your hair?", name: "medication", options: ["Yes", "No"] },
];

const Questionnaire = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");

  const navigate = useNavigate(); // for navigation

  const currentQuestion = questions[step];
  const totalSteps = questions.length;

  const handleChange = (e) => {
    if (currentQuestion.type === "file") {
      setAnswers({ ...answers, [currentQuestion.name]: e.target.files[0] });
    } else {
      setAnswers({ ...answers, [currentQuestion.name]: e.target.value });
    }
    setError("");
  };

  const handleNext = () => {
    if (!answers[currentQuestion.name]) {
      setError("⚠️ Please select an option to continue.");
      return;
    }
    if (step < totalSteps - 1) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
      setError("");
    }
  };

  const handleSubmit = () => {
    if (!answers[currentQuestion.name]) {
      setError("⚠️ Please select an option before submitting.");
      return;
    }

    console.log("Submitted Answers:", answers);
    alert("Thank you! Your responses have been submitted successfully.");

    // ✅ Redirect to product recommendations page
    navigate("/product-recommendations");
  };

  return (
    <div className="questionnaire-container">
      <div className="question-box">
        <h2>Personalized Hair Analysis</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          ></div>
        </div>

        <p className="question">
          {step + 1}. {currentQuestion.label}
        </p>

        {/* Render input */}
        {currentQuestion.type === "file" ? (
          <input
            type="file"
            onChange={handleChange}
            accept="image/*"
            className="file-input"
          />
        ) : (
          <select
            value={answers[currentQuestion.name] || ""}
            onChange={handleChange}
            className="dropdown"
          >
            <option value="">-- Select an option --</option>
            {currentQuestion.options.map((opt, index) => (
              <option key={index} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )}

        {error && <p className="error">{error}</p>}

        <div className="button-group">
          <button onClick={handlePrevious} disabled={step === 0}>
            Previous
          </button>

          {step === totalSteps - 1 ? (
            <button onClick={handleSubmit}>Submit</button>
          ) : (
            <button onClick={handleNext}>Next</button>
          )}
        </div>
      </div>
    </div>
  );
};


export default Questionnaire;
