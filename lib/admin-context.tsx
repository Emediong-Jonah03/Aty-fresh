"use client"

import type React from "react"
import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react"

interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin"
}

interface AdminState {
  admin: AdminUser | null
  isLoading: boolean
  isAuthenticated: boolean
}

type AdminAction = { type: "LOGIN"; admin: AdminUser } | { type: "LOGOUT" } | { type: "SET_LOADING"; loading: boolean }

const AdminContext = createContext<{
  state: AdminState
  dispatch: React.Dispatch<AdminAction>
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
} | null>(null)

function adminReducer(state: AdminState, action: AdminAction): AdminState {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        admin: action.admin,
        isAuthenticated: true,
        isLoading: false,
      }
    case "LOGOUT":
      return {
        ...state,
        admin: null,
        isAuthenticated: false,
        isLoading: false,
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

export function AdminProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(adminReducer, {
    admin: null,
    isLoading: true,
    isAuthenticated: false,
  })

  // Load admin from localStorage on mount
  useEffect(() => {
    const savedAdmin = localStorage.getItem("aquafresh_admin")
    if (savedAdmin) {
      try {
        const admin = JSON.parse(savedAdmin)
        dispatch({ type: "LOGIN", admin })
      } catch (error) {
        localStorage.removeItem("aquafresh_admin")
      }
    }
    dispatch({ type: "SET_LOADING", loading: false })
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", loading: true })

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock admin authentication - in real app, this would be an API call
    if (email === "admin@aquafresh.com" && password === "admin123") {
      const admin: AdminUser = {
        id: "admin-1",
        email: "admin@aquafresh.com",
        name: "Admin User",
        role: "admin",
      }
      localStorage.setItem("aquafresh_admin", JSON.stringify(admin))
      dispatch({ type: "LOGIN", admin })
      return true
    }

    dispatch({ type: "SET_LOADING", loading: false })
    return false
  }

  const logout = () => {
    localStorage.removeItem("aquafresh_admin")
    dispatch({ type: "LOGOUT" })
  }

  return <AdminContext.Provider value={{ state, dispatch, login, logout }}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
