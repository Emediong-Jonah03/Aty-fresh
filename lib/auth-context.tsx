"use client"

import type React from "react"
import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react"
import type { User } from "./types"

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

type AuthAction =
  | { type: "LOGIN"; user: User }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; user: User }
  | { type: "SET_LOADING"; loading: boolean }

const AuthContext = createContext<{
  state: AuthState
  dispatch: React.Dispatch<AuthAction>
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
} | null>(null)

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        user: action.user,
        isAuthenticated: true,
        isLoading: false,
      }
    case "LOGOUT":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      }
    case "UPDATE_USER":
      return {
        ...state,
        user: action.user,
      }
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.loading,
      }
    default:
      return state
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("aquafresh_user")
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        dispatch({ type: "LOGIN", user })
      } catch (error) {
        localStorage.removeItem("aquafresh_user")
      }
    }
    dispatch({ type: "SET_LOADING", loading: false })
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", loading: true })

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would be an API call
    const mockUsers = JSON.parse(localStorage.getItem("aquafresh_users") || "[]")
    const user = mockUsers.find((u: any) => u.email === email && u.password === password)

    if (user) {
      const { password: _, ...userWithoutPassword } = user
      localStorage.setItem("aquafresh_user", JSON.stringify(userWithoutPassword))
      dispatch({ type: "LOGIN", user: userWithoutPassword })
      return true
    }

    dispatch({ type: "SET_LOADING", loading: false })
    return false
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", loading: true })

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock registration - in real app, this would be an API call
    const mockUsers = JSON.parse(localStorage.getItem("aquafresh_users") || "[]")

    // Check if user already exists
    if (mockUsers.find((u: any) => u.email === email)) {
      dispatch({ type: "SET_LOADING", loading: false })
      return false
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In real app, this would be hashed
    }

    mockUsers.push(newUser)
    localStorage.setItem("aquafresh_users", JSON.stringify(mockUsers))

    const { password: _, ...userWithoutPassword } = newUser
    localStorage.setItem("aquafresh_user", JSON.stringify(userWithoutPassword))
    dispatch({ type: "LOGIN", user: userWithoutPassword })
    return true
  }

  const logout = () => {
    localStorage.removeItem("aquafresh_user")
    dispatch({ type: "LOGOUT" })
  }

  return <AuthContext.Provider value={{ state, dispatch, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
