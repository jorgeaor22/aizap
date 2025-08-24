import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User } from '../types';
import { GoogleUser, decodeGoogleCredential, loadGoogleScript } from '../utils/googleAuth';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isGoogleLoaded: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: (credential: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction = 
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: User }
  | { type: 'CLEAR_USER' }
  | { type: 'SET_GOOGLE_LOADED'; payload: boolean };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_USER':
      return { 
        ...state, 
        user: action.payload, 
        isAuthenticated: true, 
        isLoading: false 
      };
    case 'CLEAR_USER':
      return { 
        ...state, 
        user: null, 
        isAuthenticated: false, 
        isLoading: false 
      };
    case 'SET_GOOGLE_LOADED':
      return { ...state, isGoogleLoaded: action.payload };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  isGoogleLoaded: false,
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Load Google Script and check for stored user data
    const initializeAuth = async () => {
      try {
        await loadGoogleScript();
        dispatch({ type: 'SET_GOOGLE_LOADED', payload: true });
      } catch (error) {
        console.error('Failed to load Google Auth:', error);
      }

      // Check for stored user data on app start
      const storedUser = localStorage.getItem('ai-messenger-user');
      if (storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          dispatch({ type: 'SET_USER', payload: userData });
        } catch (error) {
          localStorage.removeItem('ai-messenger-user');
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: 'user-1',
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${email}`,
      preferences: {
        theme: 'dark',
        notifications: true,
        language: 'pt-BR'
      }
    };

    localStorage.setItem('ai-messenger-user', JSON.stringify(user));
    dispatch({ type: 'SET_USER', payload: user });
  };

  const loginWithGoogle = async (credential: string): Promise<void> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    try {
      // Decode Google credential (mock implementation)
      const googleUser: GoogleUser = decodeGoogleCredential(credential);
      
      // Convert Google user to our User format
      const user: User = {
        id: `google_${googleUser.id}`,
        name: googleUser.name,
        email: googleUser.email,
        avatar: googleUser.picture,
        preferences: {
          theme: 'dark',
          notifications: true,
          language: 'pt-BR'
        }
      };

      localStorage.setItem('ai-messenger-user', JSON.stringify(user));
      dispatch({ type: 'SET_USER', payload: user });
    } catch (error) {
      console.error('Google login failed:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
      throw new Error('Falha no login com Google');
    }
  };

  const register = async (name: string, email: string, password: string): Promise<void> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${name}`,
      preferences: {
        theme: 'dark',
        notifications: true,
        language: 'pt-BR'
      }
    };

    localStorage.setItem('ai-messenger-user', JSON.stringify(user));
    dispatch({ type: 'SET_USER', payload: user });
  };

  const logout = (): void => {
    localStorage.removeItem('ai-messenger-user');
    localStorage.removeItem('ai-messenger-data');
    dispatch({ type: 'CLEAR_USER' });
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      loginWithGoogle,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
