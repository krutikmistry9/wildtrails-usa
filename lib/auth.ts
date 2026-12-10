import {cookies} from 'next/headers';
import {SignJWT,jwtVerify} from 'jose';
const cookieName='wildtrails_session';
function secret(){const s=process.env.AUTH_SECRET;if(!s || s.length<32)throw new Error('AUTH_SECRET must contain at least 32 characters');return new TextEncoder().encode(s)}
export async function createSession(userId:string){const token=await new SignJWT({sub:userId}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret());(await cookies()).set(cookieName,token,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/',maxAge:7*86400})}
export async function currentUserId(){const token=(await cookies()).get(cookieName)?.value;if(!token)return null;try{const {payload}=await jwtVerify(token,secret());return typeof payload.sub==='string'?payload.sub:null}catch{return null}}
export async function clearSession(){(await cookies()).delete(cookieName)}
