import React from 'react'
import useInterview from "../../hooks/useInterview";
import useAuth from "../../hooks/useAuth";

const Home = () => {

    const { token } = useAuth();    

    const { generateInterviewReport } = useInterview();

    const jobDescriptionRef = React.useRef();
    const selfDescriptionRef = React.useRef();
    const resumeRef = React.useRef();

    const handleInetrviewForm = (e) => {
        e.preventDefault();
            const jobDescription = jobDescriptionRef.current.value;
            const selfDescription = selfDescriptionRef.current.value;
            const resumeFile = resumeRef.current.files[0];

            const formData = new FormData();
            formData.append('jobDescription', jobDescription);
            formData.append('selfDescription', selfDescription);
            formData.append('resume', resumeFile);

           generateInterviewReport(formData,token);
    }



  return (
    <div className="min-h-screen flex items-center justify-center 
    bg-linear-to-br from-indigo-900 via-black to-gray-900 px-4">

      <form onSubmit={handleInetrviewForm} className="w-full max-w-2xl p-8 rounded-2xl 
      bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl">

        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          🧠 AI Interview Report Generator
        </h2>

        {/* Job Description */}
        <div className="mb-5">
          <label className="block text-gray-300 mb-2">
            Job Description
          </label>
          <textarea
            name="jobDescription"
            placeholder="Paste job description here..."
            rows="4"
            className="w-full px-4 py-2 rounded-lg bg-white/20 
            text-white placeholder-gray-400 border border-white/20 
            focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          ref={jobDescriptionRef}></textarea>
        </div>

        {/* Self Description */}
        <div className="mb-5">
          <label className="block text-gray-300 mb-2">
            Self Description
          </label>
          <textarea
            name="selfDescription"
            placeholder="Tell about yourself..."
            rows="4"
            className="w-full px-4 py-2 rounded-lg bg-white/20 
            text-white placeholder-gray-400 border border-white/20 
            focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          ref={selfDescriptionRef}></textarea>
        </div>

        {/* Resume Upload */}
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">
            Upload Resume
          </label>
          <input
            type="file"
            name="resume"
            className="w-full text-gray-300 file:mr-4 file:py-2 file:px-4 
            file:rounded-lg file:border-0 file:text-sm file:font-semibold 
            file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 
            cursor-pointer" ref={resumeRef}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-indigo-600 
          hover:bg-indigo-700 text-white font-semibold 
          transition duration-300 shadow-lg"
        >
          Generate Report 🚀
        </button>
      </form>
    </div>
  );
}
 
export default Home