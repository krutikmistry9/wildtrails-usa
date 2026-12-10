'use client';
import {useRouter} from 'next/navigation';
import {useState} from 'react';
export default function Search({q,state}:{q:string;state:string}){const router=useRouter();const [term,setTerm]=useState(q);const [region,setRegion]=useState(state);return <form className="search" onSubmit={e=>{e.preventDefault();const p=new URLSearchParams();if(term)p.set('q',term);if(region)p.set('state',region);router.push('/?'+p.toString())}}><input aria-label="Search parks" placeholder="Search parks, landscapes, activities..." value={term} onChange={e=>setTerm(e.target.value)}/><input aria-label="State abbreviation" maxLength={2} placeholder="State (e.g. CA)" value={region} onChange={e=>setRegion(e.target.value.toUpperCase())}/><button>Search parks →</button></form>}
