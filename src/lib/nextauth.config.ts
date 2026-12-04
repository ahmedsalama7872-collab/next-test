import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Login Auth",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(data) {
        
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`,
          {
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
            method: "POST",
          },
        );
        const response = await res.json();
        if (response.message == "success") {
            return response.token;
        }
        else{
            return null;
        }
      },
    }),
  ],
  session:{
    maxAge:60*60*24,

  },
  pages:{
    signIn:'/login',
    signOut:''
  }
};
