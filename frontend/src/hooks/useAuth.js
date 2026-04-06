import { useDispatch } from "react-redux"
import { logingThunk, registerThunk,logoutThunk } from "../stores/slice/authSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";


export const useAuth = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const { isLoggedIn,token,isLoading,isError } = useSelector((state) => state.auth);

    const registerUser = (name, email, password) => {
        try{
        dispatch(registerThunk({name, email, password}));
        navigate('/home');
        }catch(error){
            console.error("Registration failed:", error);
        }
    }

    const loginUser = (email, password) => {
        try{
        dispatch(logingThunk({email, password}));
        navigate('/home');
        }catch(error){
            console.error("Login failed:", error);
        }
    }

    const logoutUser = ()=>{
        try{
            dispatch(logoutThunk());
            navigate('/login');
        }catch(error){
            console.error("Logout failed:", error);
        }
    }

    return { isLoggedIn, token, registerUser, isLoading, isError,loginUser, logoutUser};
}
export default useAuth;
   