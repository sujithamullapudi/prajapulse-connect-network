
import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export type UserRole = "mla" | "mandal_coordinator" | "village_leader" | "ward_member" | "nri";

interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  constituency?: string;
  mandal?: string;
  village?: string;
  ward?: string;
  country?: string; // For NRIs
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demo purposes
const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Raj Kumar",
    role: "mla",
    email: "mla@example.com",
    constituency: "East Godavari"
  },
  {
    id: "2",
    name: "Venkat Rao",
    role: "mandal_coordinator",
    email: "mandal@example.com",
    constituency: "East Godavari",
    mandal: "Rajahmundry Rural"
  },
  {
    id: "3",
    name: "Lakshmi Devi",
    role: "village_leader",
    email: "village@example.com",
    constituency: "East Godavari",
    mandal: "Rajahmundry Rural",
    village: "Katheru"
  },
  {
    id: "4",
    name: "Surya Prakash",
    role: "ward_member",
    email: "ward@example.com",
    constituency: "East Godavari",
    mandal: "Rajahmundry Rural",
    village: "Katheru",
    ward: "Ward 7"
  },
  {
    id: "5",
    name: "Anil Reddy",
    role: "nri",
    email: "nri@example.com",
    constituency: "East Godavari",
    mandal: "Rajahmundry Rural",
    village: "Katheru",
    country: "USA"
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem("prajapulse_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Find user by email (in a real app, this would be a server validation)
      const foundUser = MOCK_USERS.find(u => u.email === email);
      
      if (foundUser && password === "password") {
        setUser(foundUser);
        localStorage.setItem("prajapulse_user", JSON.stringify(foundUser));
        toast.success(`Welcome, ${foundUser.name}!`);
        navigate("/dashboard");
      } else {
        toast.error("Invalid credentials");
      }
    } catch (error) {
      toast.error("Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("prajapulse_user");
    toast.info("You have been logged out");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
