const InterviewReport = require('../models/InterviewReport');
const generateInterviewReport = require('../services/aiService');
const pdfParser = require('pdf-parse');

exports.createInterviewReport =  async (req, res) => {
    try {
        const userId = req.userId
        const { selfDescription, jobDescription } = req.body; 
        const resume  = req.file; // Assuming the resume is uploaded as a file

        const resumeText = await pdfParser(resume.buffer).then(data => data.text);

        if (!resume || !selfDescription || !jobDescription) {
            return res.status(400).json({ error: "Resume, self-description, and job description are required" });
        };

        const report = await generateInterviewReport(resume, selfDescription, jobDescription);

        const interviewReport = await new InterviewReport({
            user:userId.toString(),
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...report
        }).save();

        res.status(201).json({ message: "Interview report generated successfully", interviewReport });

    }catch (error) {
        console.error("Error generating interview report:", error);
        res.status(500).json({ error: "Failed to generate interview report" });
    }  
}