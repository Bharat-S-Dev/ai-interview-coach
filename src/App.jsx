import { useState } from "react";
import RoleForm from "./components/RoleForm";
import { model } from "./services/gemini";

function App() {
  const [role, setRole] = useState("");
  const [question, setQuestion] = useState("");

  const generateQuestion = async () => {
    try {
      const prompt = `
      Ask one interview question for ${role}.
      Return only the question.
      `;

      const result = await model.generateContent(prompt);

      setQuestion(result.response.text());
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <RoleForm
        role={role}
        setRole={setRole}
        generateQuestion={generateQuestion}
      />

      {question && (
        <div>
          <h3>Interview Question:</h3>
          <p>{question}</p>
        </div>
      )}
    </div>
  );
}

export default App;