import api from '../../lib/interceptors/api';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  company: string;
  industry: string;
  country: string;
}

export interface RegistrationResponse {
  success: boolean;
  message: string;
  userId?: string;
}

export const registrationApi = async (
  userData: RegistrationData,
): Promise<RegistrationResponse> => {
  try {
    const response = await api.post<RegistrationResponse>(
      'auth/register',
      userData,
    );
    return response.data;
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};

// Represents the data you send to the login endpoint
export interface LoginData {
  email: string;
  password: string;
}

// Represents the entire successful login API response
export interface LoginResponse {
  message: string;
  token: string;
}

export const loginApi = async (
  loginData: LoginData,
): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>('auth/login', loginData);
    return response.data;
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};

export interface Users {
  id: number;
  name: string;
}

export const AllUsers = async (): Promise<Users[]> => {
  try {
    const users = await api.get<Users[]>('users/all-users');
    return users.data;
  } catch (error) {
    console.error('users api failed:', error);
    throw error;
  }
};

export const forgotPasswordApi = async (
  email: string,
): Promise<{ message: string }> => {
  try {
    const res = await api.post<{ message: string }>('auth/forgot-password', {
      email,
    });
    return res.data;
  } catch (err) {
    console.error('Forgot password failed:', err);
    throw err;
  }
};

export const resetPasswordApi = async (
  token: string,
  newPassword: string,
): Promise<{ message: string }> => {
  try {
    const res = await api.post<{ message: string }>(
      `auth/reset-password/${token}`,
      { newPassword },
    );
    return res.data;
  } catch (err) {
    console.error('Reset password failed:', err);
    throw err;
  }
};
