import { useQuery } from '@tanstack/react-query';
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';
// import useAuth from './useAuth';
// import useAxiosSecure from './useAxiosSecure';

const useRole = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    data: roleData,
    isLoading: roleLoading,
    error: roleError,
    refetch,
  } = useQuery({
    queryKey: ['userRole', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;

      try {
        const response = await axiosSecure.get(`/users/${user.email}/role`);
        return response.data;
      } catch (error) {
        console.error('Error fetching user role:', error);
        throw error;
      }
    },
    enabled: !!user?.email && !authLoading,
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const role = roleData?.role || null;
  const isLoading = authLoading || roleLoading;
  const isError = !!roleError;

  return {
    role,
    isLoading,
    isError,
    error: roleError,
    refetch,
  };
};

export default useRole;
