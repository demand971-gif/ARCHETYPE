import projects from '../data.json';
import Gallery from '../gallery';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);return {title:p?`${p.title} | Archetype Design and Construction Limited`:'Project',description:p?.description}}
export default async function Project({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <Gallery project={p}/>}
