import { Reveal } from "./Reveal";
export function PageHero({ eyebrow, title, intro, index = "01" }: { eyebrow:string; title:string; intro:string; index?:string }) { return <section className="page-hero"><Reveal><div className="page-hero-meta"><span className="label">{eyebrow}</span><span className="page-index">{index} / MONTAUK</span></div><h1>{title}</h1><p>{intro}</p></Reveal></section>; }
