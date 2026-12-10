import {NextRequest,NextResponse} from 'next/server';
import {prisma} from '@/lib/db';
export async function GET(request:NextRequest){const q=(request.nextUrl.searchParams.get('q')||'').slice(0,100);const state=(request.nextUrl.searchParams.get('state')||'').slice(0,2);const parks=await prisma.park.findMany({where:{AND:[q?{name:{contains:q,mode:'insensitive'}}:{},state?{states:{contains:state,mode:'insensitive'}}:{}]},take:100,orderBy:{name:'asc'}});return NextResponse.json({count:parks.length,data:parks})}
