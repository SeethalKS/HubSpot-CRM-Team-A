import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { loginApi } from '../../utils/api/auth';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null); // Clear previous errors

    try {
      // 1. Call the API. The `loginApi` will throw an error if credentials are bad.
      const response = await loginApi(formData);
      console.log('New token from backend:', response.token);
      // 2. If the API call succeeds, the code continues here.
      // Save the token and user data from the successful API response.
      localStorage.setItem('token', response.token);

      // 3. Redirect to the dashboard.
      navigate('/');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response) {
          let message = '';
          if (err.response.status === 404) {
            message = 'Invalid email or password';
          } else {
            message = `Request failed with status code ${err.response.status}`;
          }
          setErrorMessage(message);
        } else if (err.request) {
          setErrorMessage('No response from server. Please try again.');
        } else {
          setErrorMessage(err.message);
        }
      } else if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage('An unexpected error occurred.');
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-md shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* --- EMAIL FIELD --- */}
          <div>
            {/* FIX 1: Correct htmlFor and add id */}
            <label htmlFor="email" className="block mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            />
          </div>

          {/* --- PASSWORD FIELD --- */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="password" className="block">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-indigo-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            {/* FIX 2: The relative container now only wraps the input and button */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="border p-2 rounded w-full pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="bg-indigo-600 text-white py-2 px-4 rounded w-full"
          >
            Login
          </button>

          {errorMessage && (
            <p className="text-red-600 text-sm text-center">{errorMessage}</p>
          )}

          <p className="text-center text-sm mt-4">
            Don&apos;t have an account?{' '}
            <a href="/register" className="text-indigo-600 hover:underline">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
