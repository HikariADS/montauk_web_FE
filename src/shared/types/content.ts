export type DrinkCategory = "Signature" | "Coffee" | "Cocktail" | "Non-coffee" | "Seasonal";
export type Drink = { id: string; name: string; category: DrinkCategory; price: number; ingredients: string; notes: string; available: boolean; tone: string };
export type Vinyl = { id: string; title: string; artist: string; year: string; genre: string; tone: string };
export type GalleryItem = { id: string; alt: string; tone: string; format: "portrait" | "landscape" | "square" };
export type EventItem = { id: string; date: string; title: string; type: string; description: string; time: string };
