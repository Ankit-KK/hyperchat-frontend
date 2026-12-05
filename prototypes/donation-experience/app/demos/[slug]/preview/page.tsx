import { notFound } from 'next/navigation';
import { demos } from '@/demos/registry';
import DemoHost from '@/components/DemoHost';
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(demos).map(slug=>({slug}));}
export default async function DemoPreview({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!Object.hasOwn(demos,slug))notFound();return <DemoHost slug={slug} preview/>;}
