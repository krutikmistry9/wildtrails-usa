import Link from 'next/link';
import {prisma} from '@/lib/db';
import Search from '@/components/Search';
export const dynamic='force-dynamic';
export default async function Home({searchParams}:{searchParams:Promise<{q?:string;state?:string}>}){
 const {q='',state=''}=await searchParams;
 const parks=await prisma.park.findMany({where:{AND:[q?{OR:[{name:{contains:q,mode:'insensitive'}},{description:{contains:q,mode:'insensitive'}}]}:{},state?{states:{contains:state,mode:'insensitive'}}:{}]},orderBy:{name:'asc'},take:120});
 return <main><section className="hero"><div className="heroInner"><p className="eyebrow">THE GREAT OUTDOORS AWAITS</p><h1>Find your next<br/><em>wild adventure.</em></h1><p>Discover unforgettable landscapes, trails, and stories across America’s national parks.</p><Search q={q} state={state}/><Link href="/map" className="heroLink">Explore the interactive map →</Link></div></section><section className="content"><div className="sectionTitle"><div><p className="eyebrow dark">EXPLORE MORE</p><h2>Discover the parks</h2></div><span>{parks.length} results shown</span></div>{parks.length===0?<p>No parks found. Run the NPS synchronization or try another search.</p>:<div className="cards">{parks.map(p=><Link className="parkCard" key={p.code} href={`/parks/${p.code}`}><div className="photo">{p.imageUrl?<img src={p.imageUrl} alt={p.imageAlt||p.name} loading="lazy"/>:<div className="fallback">▲</div>}</div><div className="cardBody"><span className="eyebrow dark">{p.states}</span><h3>{p.name}</h3><p>{p.description.slice(0,135)}{p.description.length>135?'…':''}</p><span className="readMore">Explore park →</span></div></Link>)}</div>}</section></main>;
}
