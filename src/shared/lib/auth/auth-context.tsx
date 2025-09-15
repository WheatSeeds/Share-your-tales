import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { tokenService } from "../utils/token-service";

type AuthContextType = {
  isAuth: boolean;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    (async () => {
      const token = await tokenService.get("token");
      setIsAuth(!!token);
    })();
  }, []);

  const login = async (token: string) => {
    await tokenService.set("token", token);
    setIsAuth(true);
  };

  const logout = async () => {
    await tokenService.remove("token");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider value={{ isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("AuthContext error");
  }
  return ctx;
};
