import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { authConfig } from './auth.config'
import { z } from 'zod'
import type { User } from '@/app/lib/definitions'
import { prisma } from '@/app/lib/prisma'
import { Request, Response } from 'express'

const express = require('express')
const app = express()
const bodyParser = require('body-parser')
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

/** Hier wurde zwei API GET Endpunkte mit NodeJs umgesetzt*/

async function getUser(email: string): Promise<User> {
  try {
    const user = await prisma.user.findFirst({
      where: { email: email }
    })   
    return user as User;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}

app.get('/user', async (req: Request, res: Response) => {
  try {
    res.send(await getUser("a@gmail.com"));
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  } 
})

async function getInfluencers(): Promise<[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/influencers`)
    return res.json();
  } catch (error) {
    console.error('Failed to fetch influencers', error);
    throw new Error('Failed to fetch influencers.');
  }
}

app.get('/iInfluencers', async (req: Request, res: Response) => {
  try {
    res.send(await getInfluencers());
  } catch (error) {
    console.error('Failed to fetch influencers', error);
    throw new Error('Failed to fetch influencers.');
  } 
})

export const { auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
      Credentials({
        async authorize(credentials) {
        
          const parsedCredentials = z
            .object({ email: z.string(), password: z.string().min(6) })
            .safeParse(credentials)

          if (parsedCredentials.success) {
            const { email, password } = parsedCredentials.data;
            const user : User = await getUser(email);
            user.password = user?.password ? user.password : ""       
            console.log("password", password, user?.password ? user.password : "")
            if (!user) return null
            if (password === user.password) return user
          }
          console.log('Invalid credentials');
          return null;
        },
      }),
    ],
  });