import { jwtDecode, JwtPayload } from 'jwt-decode';

// 1. Define your custom payload interface
interface MyTokenPayload extends JwtPayload {
  id: number;
  email: string;
  name: string;
}

// Corrected function definition syntax
export const loggedUser = (field?: 'name' | 'email'): string | null => {
  const token = localStorage.getItem('token');
  if (!token) {
    return null;
  }

  try {
    // 2. Use the custom type with jwtDecode
    const decodedToken = jwtDecode<MyTokenPayload>(token);

    // 3. Now TypeScript recognizes 'name' and the error is gone!
    if (field === 'email') return decodedToken.email;
    return decodedToken.name;
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
};

// Example usage:
const fullName = loggedUser();
if (fullName) {
  console.log(`Welcome, ${fullName}!`);
}
