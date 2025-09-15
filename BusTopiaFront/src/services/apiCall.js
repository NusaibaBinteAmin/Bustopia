const API_BASE_URL = 'http://localhost:8080/api/auth';


const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(errorData || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};


export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for session management
      body: JSON.stringify({
        email: userData.email,
        name: userData.fullName, // Backend expects 'name', frontend has 'fullName'
        password: userData.password,
        gender: userData.gender
      }),
    });

    return await handleResponse(response);
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// Login API call
export const loginUser = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for session management
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password
      }),
    });

    return await handleResponse(response);
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/user-logout`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return { status: 'logged out' };
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};


export const checkAuthStatus = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/status`, {
      method: 'GET',
      credentials: 'include',
    });

    return await handleResponse(response);
  } catch (error) {
    console.error('Auth status check error:', error);
    throw error;
  }
}; 

export async function forgotPassword(email){
  try {
    const response = await fetch(`${API_BASE_URL}/forgot-password?email=${encodeURIComponent(email)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include'
    });

    return await handleResponse(response);
  } catch (error) {
    console.error('Forgot password error:', error);
  }
};

export async function resetPassword(id, password) {
  try {
    const response = await fetch(`${API_BASE_URL}/reset-password?id=${encodeURIComponent(id)}&password=${encodeURIComponent(password)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include'
    });

    return await handleResponse(response);
  } catch (error) {
    console.error('Forgot password error:', error);
  }
};

export async function fetchBusCompanies() {
  try {
    const response = await fetch(`http://localhost:8080/api/bus/companies`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include'
    });

    return await handleResponse(response);
  } catch (error) {
    console.error('Forgot password error:', error);
  }
};
