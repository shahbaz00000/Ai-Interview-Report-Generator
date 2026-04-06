
const handleRegisterApi = async ({name, email, password}) => {
    try {
        const response = await fetch('http://localhost:3000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({name, email, password})
        });
        const result = await response.json();
        if(response.status === 201){
            console.log('Registration successful:', result);
            return result;
        } else {
            throw new Error(result.error || 'Registration failed');
        }
    } catch (error) {
        console.error(error.message);
        throw error;
    }
};


const handleLoginApi = async ({email, password}) => {
    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({email, password})
        });
        const result = await response.json();
        if(response.status === 200){
            console.log('Login successful:', result);
            return result;
        } else {
            throw new Error(result.error || 'Login failed');
        }
    } catch (error) {
        console.error(error.message);
        throw error;
    }
};

const handleLogoutApi = async () => {
    try {
        const response = await fetch('http://localhost:3000/api/auth/logout', {
            method: 'POST',
        });
        const result = await response.json();
        if(response.status === 200){
            console.log('Logout successful:', result);
            return result;
        } else {
            throw new Error(result.error || 'Logout failed');
        }
    } catch (error) {
        console.error(error.message);
        throw error;
    }
};


export { handleRegisterApi, handleLoginApi,handleLogoutApi };