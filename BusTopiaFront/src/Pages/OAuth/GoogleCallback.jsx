import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export function GoogleCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    async function handleCallback() {
      try {
        // Wait a moment for session to be established
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const response = await fetch('http://localhost:8080/api/auth/me', {
          credentials: 'include'
        });
        
        if (response.ok) {
          const userData = await response.json();
          
          // Set user data in session storage
          sessionStorage.setItem('user', JSON.stringify({
            email: userData.email,
            name: userData.name,
            status: userData.status
          }));
          
          navigate("/");
        } else {
          toast.error("Authentication failed");
          navigate("/login");
        }
      } catch {
        toast.error("Login failed");
        navigate("/login");
      }
    }

    handleCallback();
  }, [navigate, searchParams]);

  return (
    <div>
      <p>Loading...</p>
    </div>
  );
}