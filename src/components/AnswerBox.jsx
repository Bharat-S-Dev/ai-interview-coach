export const evaluateAnswer = async(question, answer) => {

  const prompt = `
  Interview Question:
  ${question}

  Candidate Answer:
  ${answer}

  Evaluate answer and return:

  Score: x/10

  Strengths:
  -

  Improvements:
  -
  `;

  const result = await model.generateContent(prompt);

  return result.response.text();
};