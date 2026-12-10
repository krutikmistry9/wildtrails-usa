import {prisma} from '@/lib/db';
import NationalParksExplorer from '@/components/NationalParksExplorer';
export const dynamic='force-dynamic';
export const metadata={title:'US National Parks Explorer',description:'Explore designated US national parks on an interactive map, filter by state, and track your visits.'};
export default async function MapPage(){
 const parks=await prisma.park.findMany({where:{latitude:{not:null},longitude:{not:null},OR:[{designation:{equals:'National Park',mode:'insensitive'}},{designation:{equals:'National Park & Preserve',mode:'insensitive'}},{designation:{equals:'National Parks',mode:'insensitive'}}]},select:{code:true,name:true,states:true,description:true,latitude:true,longitude:true,imageUrl:true,designation:true,websiteUrl:true},orderBy:{name:'asc'}});
 const pins=parks.filter((p):p is typeof p & {latitude:number;longitude:number}=>p.latitude!==null&&p.longitude!==null);
 return <NationalParksExplorer parks={pins}/>;
}
