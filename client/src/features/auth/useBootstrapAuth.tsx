import { useAuth } from "@clerk/react";
import { useAuthStore } from "./store";
import { useEffect } from "react";
import { getMe, syncUser } from "./api";
import { setApiTokenGetter } from "@/lib/api";

export function useBootstrapAuth() {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  const { setLoading, setUser, clearAuth, setError } = useAuthStore();

  useEffect(()=>{
    setApiTokenGetter(async ()=> {
        const token = await getToken()
        return token ?? null
    })
  },[])

  useEffect(() => {
    async function run() {
      if (!isLoaded) return;

      if (!isSignedIn) {
        clearAuth();
        return;
      }

      try {
        setLoading();

        await syncUser();
        const me = await getMe();
        setUser(me?.user);
      } catch (error) {
        const errMessage =
          error instanceof Error ? error.message : "Failed To load user";
        setError(errMessage);
      }
    }

    void run();
  }, [isLoaded, isSignedIn, setLoading, setUser, clearAuth, setError]);
}
