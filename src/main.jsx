import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SignInPage from "./auth/sign-in";
import Home from "./home";
import Dashboard from "./dashboard";
import { ClerkProvider } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

const router = createBrowserRouter([
  // Protected layout: anything under this uses <App /> (Header + auth guard + <Outlet />)
  {
    element: <App />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
    ],
  },

  // Public routes
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/auth/sign-in",
    element: <SignInPage />,
  },

  // Safety aliases – just in case Clerk/Google touches these defaults
  {
    path: "/sign-in",
    element: <SignInPage />,
  },
  {
    path: "/sign-up",
    element: <SignInPage />,
  },

  // Catch-all: if Google/Clerk redirect to some weird path, don’t 404 – just show auth
  {
    path: "*",
    element: <SignInPage />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      routing="path"
      signInUrl="/auth/sign-in"
      signUpUrl="/auth/sign-in"
      afterSignInUrl="/dashboard"
      afterSignUpUrl="/dashboard"
    >
      <RouterProvider router={router} />
    </ClerkProvider>
  </React.StrictMode>
);
