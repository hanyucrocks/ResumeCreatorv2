import React from "react";
import { SignIn } from "@clerk/clerk-react";
function SignInPage() {
  return (
    <div className="flex justify-center my-20 items-center">
      <SignIn
        routing="path"
        path="/auth/sign-in"
        signUpUrl="/auth/sign-in"
        afterSignInUrl="/dashboard"
        afterSignUpUrl="/dashboard"
      />
    </div>
  );
}

export default SignInPage;
