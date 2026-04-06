const handleInterviewApi = async (data,token) => {
    try {
      const response = await fetch('http://localhost:3000/api/interview', {
        method: 'POST',
        headers: {
          "authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error submitting interview data:', error);
      throw error;
    }
  };

export default handleInterviewApi;