import CredentialsProvider from 'next-auth/providers/credentials';
import { MongoDBAdapter } from '@next-auth/mongodb-adapter';
import dbConnect from '@/lib/dbConnect';
import bcrypt from 'bcryptjs';
import UserModel from '@/models/user.model';
import clientPromise from '@/lib/mongodb';
import {NextAuthOptions} from "next-auth"

export const authOptions:NextAuthOptions = {
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text", placeholder: "johndoe@abc.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials: any): Promise<any> {
                await dbConnect()
                try {
                    if (!credentials?.email || !credentials.password) {
                        throw new Error('Please provide email and password');
                    }

                    const user = await UserModel.findOne({
                        email: credentials.email
                    })

                    if (!user) {
                        throw new Error("No user found with this email")
                    }

                    if (!user || !user.password) {
                        throw new Error('Invalid credentials');
                    }

                    const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password)
                    if (isPasswordCorrect) {
                        return user
                    } else {
                        throw new Error("Incorrect Password")
                    }

                } catch (error: any) {
                    throw error;
                }
            }
        })
    ],
    callbacks: {
         async session({ session, token }) {
            if(token && session.user) {
                session.user._id = token._id as string;
                session.user.name = token.name;
                session.user.email = token.email as string;
            }
            return session
        },
        async jwt({ token, user }) {
            if(user) {
                token._id = (user as any)._id?.toString()
                token.name = user.name 
            }
            return token
        }
    },
    adapter: MongoDBAdapter(clientPromise),
    session: {
        strategy: "jwt",
        maxAge: 60 * 60 * 24 * 7,
    },
    jwt: {
        maxAge: 60 * 60 * 24 * 7,
    },
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: '/login',
    },
};
