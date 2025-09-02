import React, { useState } from 'react';
import { registrationApi, RegistrationData } from '../../utils/api/auth';
import { AxiosError } from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  validateForm,
  ValidationRule,
} from '../../utils/validation/validation';

const registrationRules: ValidationRule<RegistrationData>[] = [
  { field: 'firstName', required: true },
  { field: 'lastName', required: true },
  { field: 'email', required: true },
  { field: 'email', pattern: /\S+@\S+\.\S+/ },
  { field: 'password', required: true },
  { field: 'password', minLength: 8 },
  { field: 'confirmPassword', required: true },
  { field: 'phone', required: true },
  { field: 'country', required: true },
];

const Register: React.FC = () => {
  const navigate = useNavigate();
  const initialState: RegistrationData = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    company: '',
    industry: '',
    country: '',
  };

  const [formData, setFormData] = useState<RegistrationData>(initialState);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // 1. DEDICATED STATE FOR VALIDATION & API ERRORS
  // `validationErrors` is for client-side checks (e.g., "Field is required")
  const [validationErrors, setValidationErrors] = useState<
    Partial<RegistrationData>
  >({});
  // `apiError` is for server-side messages (e.g., "Email already exists")
  const [apiError, setApiError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationErrors({});
    setApiError(null);
    setSuccessMessage(null);

    // 3. RUN VALIDATION BEFORE API CALL
    const formErrors = validateForm(formData, registrationRules);

    if (
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      formErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(formErrors).length > 0) {
      setValidationErrors(formErrors);
      return; // Stop the submission if there are validation errors
    }

    setIsLoading(true);

    try {
      const response = await registrationApi(formData);
      setSuccessMessage(response.message || 'Registration successful!');

      // Navigate after a short delay to allow the user to see the success message
      setTimeout(() => {
        navigate('/login');
      }, 1500);

      setFormData(initialState);
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        const errorMessage =
          err.response?.data?.message || 'An unexpected error occurred.';
        setApiError(errorMessage);
      } else {
        setApiError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-md shadow-md w-full max-w-2xl">
        <h2 className="text-2xl font-semibold text-center mb-6">Register</h2>
        {/* We remove the `required` attribute to use our custom validation */}
        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
            {/* First Name Input */}
            <div>
              <label htmlFor="firstName" className="block mb-2">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                placeholder="Enter your first name"
                value={formData.firstName}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.firstName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.firstName && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.firstName}
                </p>
              )}
            </div>

            {/* Last Name Input */}
            <div>
              <label htmlFor="lastName" className="block mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                placeholder="Enter your last name"
                value={formData.lastName}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.lastName ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.lastName && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.lastName}
                </p>
              )}
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.email}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter a password"
                value={formData.password}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.password ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.password}
                </p>
              )}
            </div>

            {/*conform Password*/}
            <div>
              <label htmlFor="password" className="block mb-2">
                Conform Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.confirmPassword}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="company" className="block mb-2">
                Company Name
              </label>
              <input
                type="text"
                name="company"
                placeholder="Enter your company name (Optional)"
                value={formData.company}
                onChange={handleChange}
                className="border p-2 rounded w-full border-gray-300"
              />
            </div>

            {/* Phone Input */}
            <div>
              <label htmlFor="phone" className="block mb-2">
                Phone Number
              </label>
              <input
                type="text" // Use text to allow for formatting like + or -
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.phone ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.phone && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.phone}
                </p>
              )}
            </div>

            {/* Country Input */}
            <div>
              <label htmlFor="country" className="block mb-2">
                Country or Region
              </label>
              <input
                type="text"
                name="country"
                placeholder="Enter your country or region"
                value={formData.country}
                onChange={handleChange}
                className={`border p-2 rounded w-full ${validationErrors.country ? 'border-red-500' : 'border-gray-300'}`}
              />
              {validationErrors.country && (
                <p className="text-red-500 text-xs mt-1">
                  {validationErrors.country}
                </p>
              )}
            </div>

            {/* Industry Input */}
            <div>
              <label htmlFor="industry" className="block mb-2">
                Industry Type
              </label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className={`border p-2 rounded w-full text-gray-500`}
              >
                <option value="">Choose Industry</option>
                <option value="Tech">Tech</option>
                <option value="Finance">Finance</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-indigo-600 text-white py-2 px-4 rounded w-full hover:bg-indigo-700 disabled:bg-indigo-300"
            >
              {isLoading ? 'Registering...' : 'Register'}
            </button>
          </div>

          <div className="h-6 text-center">
            {successMessage && (
              <p className="text-green-600 text-sm">{successMessage}</p>
            )}
            {apiError && <p className="text-red-600 text-sm">{apiError}</p>}
          </div>

          <p className="text-center text-sm">
            Already have an account?{' '}
            <a href="/login" className="text-indigo-600 hover:underline">
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
