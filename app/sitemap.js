import projects from './projects/data.json';
export default function sitemap(){const base='https://archetype-weld.vercel.app';return [{url:base,changeFrequency:'monthly',priority:1},...projects.map(p=>({url:base+'/projects/'+p.slug,changeFrequency:'monthly',priority:.8}))]}
