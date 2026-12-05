import { ArrowUpRight } from 'lucide-react';
import { demos } from '@/demos/registry';
import { basePath } from '@/lib/paths';
export default function Demos(){return <main className="demo-lab-list"><h1>Your page workshop.</h1><p>Open a demo, try its controls, then replace the starter files with your own design. These pages are public; settings stay in each visitor’s browser.</p>{Object.entries(demos).map(([slug,demo])=><article key={slug}><h2>{demo.title}</h2><div><a href={`${basePath}/demos/${slug}/`}>Open page <ArrowUpRight size={14}/></a><a href={`${basePath}/demos/${slug}/preview/`}>Customize <ArrowUpRight size={14}/></a></div></article>)}</main>;}
