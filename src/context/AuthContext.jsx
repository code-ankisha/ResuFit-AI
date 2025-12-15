// src/context/AuthContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

// ✅ 1. Create context
const AuthContext = createContext(null);

// ✅ 2. Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};

// ✅ 3. Provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}
