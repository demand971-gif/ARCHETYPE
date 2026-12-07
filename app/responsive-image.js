import manifest from './image-manifest.json';
export default function ResponsiveImage({src,alt='',priority=false,loading,sizes='(max-width: 650px) 100vw, (max-width: 1100px) 60vw, 1100px',...props}){
const entry=manifest[src];if(!entry)return <img src={src} alt={alt} loading={loading} {...props}/>;
const fallback=entry.variants.find(v=>v.width>=1200)||entry.variants.at(-1);
return <img {...props} src={fallback.src} srcSet={entry.variants.map(v=>`${v.src} ${v.width}w`).join(', ')} sizes={sizes} alt={alt} width={entry.width} height={entry.height} loading={priority?'eager':loading||'lazy'} fetchPriority={priority?'high':'auto'} decoding="async"/>;
}
