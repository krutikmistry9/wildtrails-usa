export type NpsPark = { parkCode:string; fullName:string; description:string; states:string; latitude:string; longitude:string; images:{url:string;altText:string}[]; url:string; designation:string; activities:{id:string;name:string}[] };
export async function fetchNpsParks(start=0,limit=100):Promise<{data:NpsPark[];total:string}> {
 const key=process.env.NPS_API_KEY;
 if(!key) throw new Error('Missing NPS_API_KEY');
 const response=await fetch(`https://developer.nps.gov/api/v1/parks?start=${start}&limit=${limit}`,{headers:{'X-Api-Key':key},cache:'no-store'});
 if(!response.ok) throw new Error(`NPS request failed: ${response.status}`);
 return response.json();
}
