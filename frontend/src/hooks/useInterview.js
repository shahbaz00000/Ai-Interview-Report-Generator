import { useDispatch } from "react-redux";


const useInterview = () => {
    
    const dispatch = useDispatch();

    const { interviewReport,isError,isLoading } = useSelector((state) => state.interview);

    const generateInterviewReport = (data,token) => {
        dispatch(interviewThunk({data,token}));
    }

    return {
        interviewReport,
        isError,
        isLoading,
        generateInterviewReport
    };

}