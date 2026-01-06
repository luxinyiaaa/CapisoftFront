import { createContext, useContext, useState, type ReactNode } from "react";

type User = {
  email: string;
  password: string;
} | null;

type AuthContextType = {
  user: User;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};
export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  const login = (email: string, password: string) => {
    if (email === "123@we.com" && password === "1234") {
      setUser({ email, password });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const infor = useContext(AuthContext);
  if (!infor) {
    throw new Error("must use in AuthProvider");
  }
  return infor;
};
