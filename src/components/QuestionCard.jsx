export const generateQuestion = async(role) => {

  const prompt = `
  Ask one interview question for ${role}.
  Return only the question.
  `;

  const result = await model.generateContent(prompt);

  return result.response.text();
};