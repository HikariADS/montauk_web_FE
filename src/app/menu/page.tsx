import type { Metadata } from "next";
import { PageHero } from "@/shared/components/PageHero";
import { MenuBrowser } from "@/features/drinks/components/MenuBrowser";
import { getDrinks } from "@/services/drinks-api";
export const metadata: Metadata = { title: "Menu", description: "Coffee, cocktails and seasonal signatures from the Montauk bar.", alternates: { canonical: "/menu" } };
export default async function MenuPage() { const items = await getDrinks(); return <main><PageHero eyebrow="THE MENU" index="02" title="Drinks with a sense of place." intro="Built slowly, served simply. Our menu moves between coffee ritual and cocktail hour."/><section className="section menu-section"><MenuBrowser items={items}/></section></main>; }
