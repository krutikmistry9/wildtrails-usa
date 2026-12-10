import {NextResponse} from 'next/server';
import {currentUserId} from './auth';
export const fail=(message:string,status=400)=>NextResponse.json({error:message},{status});
export async function requireUser(){return currentUserId()}
