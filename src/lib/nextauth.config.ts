import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig : NextAuthOptions = {
    providers:[
        Credentials({
            name:'Login Auth',
            credentials:{
                email:{},
                password:{}
            },
            authorize(){
                return null
            }
        })
        
    ]
}