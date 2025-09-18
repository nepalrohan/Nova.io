"use client";
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

function useSignout() {
    const router = useRouter();
  const handleSignout = async function signOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
          toast.success("Logout succesfully");
        },
        onError: () => {
          toast.error("Failed to logout");
        },
      },
    });
  }
  return handleSignout;
}

export default useSignout