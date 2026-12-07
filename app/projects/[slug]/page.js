import projects from '../data.json';
import Gallery from '../gallery';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)return {};return {title:`${p.title} | Archetype Design and Construction Limited`,description:p.description,alternates:{canonical:'/projects/'+p.slug},openGraph:{title:p.title,description:p.description,url:'/projects/'+p.slug,images:[{url:'/images/'+p.cover,alt:p.title}]}}}
export default async function Project({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <Gallery project={p}/>}
