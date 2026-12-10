import {NextRequest,NextResponse} from 'next/server';import {syncParks} from '@/lib/sync';
export const maxDuration=300;
export async function GET(req:NextRequest){const secret=process.env.CRON_SECRET;if(!secret || req.headers.get('authorization')!==`Bearer ${secret}`)return NextResponse.json({error:'Unauthorized'},{status:401});try{return NextResponse.json(await syncParks())}catch(e){console.error(e);return NextResponse.json({error:'Sync failed'},{status:500})}}
