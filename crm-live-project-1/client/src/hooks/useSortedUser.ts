import { useState, useEffect } from 'react';
import { AllUsers } from '../utils/api/auth';
import { loggedUser } from '../utils/helper/username';

interface User {
  id: string | number;
  name: string;
}

export type Users = User[];

export const useSortedUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchAndSort = async () => {
      try {
        const usersResponse: Users = await AllUsers();
        const currentUserName = loggedUser();

        let userList = usersResponse;

        if (currentUserName) {
          const currentUser = userList.find(
            (user: User) => user.name === currentUserName,
          );
          const otherUsers = userList.filter(
            (user: User) => user.name !== currentUserName,
          );

          if (currentUser) {
            setUsers([currentUser, ...otherUsers]);
          } else {
            setUsers(userList);
          }
        } else {
          setUsers(userList);
        }
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndSort();
  }, []);

  return { users, isLoading, error };
};
