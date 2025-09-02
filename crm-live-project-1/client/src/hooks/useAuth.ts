import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { toast } from 'react-toastify'; // 1. Import the toast function

export const useAuth = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    let logoutTimer: number;

    // Helper function to centralize logout logic
    const logout = (message: string) => {
      // 2. Show the toast message
      toast.warn(message);
      localStorage.removeItem('token');
      navigate('/login');
    };

    if (token) {
      try {
        const decodedToken: JwtPayload = jwtDecode(token);
        const currentTime = Date.now();

        if (decodedToken.exp) {
          const expirationTime = decodedToken.exp * 1000;
          const expiresIn = expirationTime - currentTime;

          if (expiresIn > 0) {
            // Token is valid, set a timer to log out when it expires
            logoutTimer = window.setTimeout(() => {
              // 3. Call the logout function with a specific message
              logout('Session expired. Please log in again.');
            }, expiresIn);
          } else {
            // Token is already expired on load
            logout('Your session has expired. Please log in again.');
          }
        } else {
          // Token has no expiration, treat as invalid
          logout('Invalid session token. Please log in again.');
        }
      } catch (error) {
        // Token is malformed
        console.error('Failed to decode token:', error);
        logout('Invalid session. Please log in again.');
      }
    }

    // This cleans up the timer if the component unmounts
    return () => {
      clearTimeout(logoutTimer);
    };
  }, [navigate]);
};
