const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");




// ai instance create
const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const interviewSchema = z.object({

    score: z.number().describe("a score between the 0 to 100 indicating how well the codidate profile matchs the job description"),

    technicalQuestions: z.array(z.object({
        question: z.string().describe("the technical question asked in the interview"),
        intention: z.string().describe("the intention behind asking the question"),
        answer: z.string().describe("how to answer this question what point to cover,what apporoach to take,what things to keep in mind while answering this question"),
    })).describe("techinical questions asked in the interview"),

    behavioralQuestions: z.array(z.object({
        question: z.string().describe("the behavioral question asked in the interview"),
        intention: z.string().describe("the intention behind asking the question"),
        answer: z.string().describe("how to answer this question what point to cover,what apporoach to take,what things to keep in mind while answering this question").describe("how to answer this question what point to cover,what apporoach to take,what things to keep in mind while answering this question"),
    })),

    skillgap: z.array(z.object({
        skill: z.string().describe("the skill in which the candidate is lacking"),
        saverity: z.string().describe("the severity of the skill gap with respect to the job requirements i.e. low, medium, high"),
    })).describe("the skills in which the candidate is lacking and how to improve them"),

    preparationPlan: z.array(z.object({
        day: z.string().describe("the day of the preparation plan"),
        focus: z.string().describe("the focus of the day in the preparation plan"),
        task: z.string().describe("the task to be done on that day in the preparation plan"),
    })).describe("a day-wise preparation plan for the candidate to prepare for the interview"),

})

const generateInterviewReport = async (resume, selfDescription, jobDescription) => {

    const prompt = `
You must generate ONLY a valid JSON response matching the given schema.
Do NOT add extra fields.
Do NOT change field names.
Do NOT include explanations.

Generate interview report with:

Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}
`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate an interview report for a software engineer position at google based on the following information:
        Resume: ${resume}
        Self Description: ${selfDescription}
        Job Description: ${jobDescription}`,

        config: { 
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewSchema),
            temperature: 0,
            topP: 0.1
        }

    });
    console.log(JSON.parse(response.text));
};

module.exports = generateInterviewReport;


