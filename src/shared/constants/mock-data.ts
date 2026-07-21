import type { Drink, EventItem, GalleryItem, Vinyl } from "@/shared/types/content";

export const drinks: Drink[] = [
  { id: "mont-blend", name: "Mont Blend", category: "Signature", price: 120000, ingredients: "Cold brew, hazelnut, cream, dark rum", notes: "Velvety · roasted · warming", available: true, tone: "coffee" },
  { id: "red-mont", name: "Red Mont", category: "Signature", price: 130000, ingredients: "Hibiscus, citrus, dry gin, tonic", notes: "Floral · tart · bright", available: true, tone: "ruby" },
  { id: "after-hours", name: "After Hours", category: "Signature", price: 145000, ingredients: "Bourbon, coffee, cacao, orange", notes: "Deep · bittersweet · smoky", available: true, tone: "amber" },
  { id: "flat-white", name: "Flat White", category: "Coffee", price: 75000, ingredients: "Double espresso, textured milk", notes: "Balanced · caramel · silky", available: true, tone: "cream" },
  { id: "filter", name: "Slow Filter", category: "Coffee", price: 90000, ingredients: "Seasonal single origin", notes: "Clean · fruit-forward · delicate", available: true, tone: "coffee" },
  { id: "highball", name: "Hi-Fi Highball", category: "Cocktail", price: 150000, ingredients: "Japanese whisky, soda, lemon oil", notes: "Crisp · dry · lifted", available: true, tone: "gold" },
  { id: "negroni", name: "Needle Drop", category: "Cocktail", price: 155000, ingredients: "Gin, vermouth, bitter orange", notes: "Bitter · herbaceous · bold", available: false, tone: "ruby" },
  { id: "matcha", name: "Matcha Cloud", category: "Non-coffee", price: 100000, ingredients: "Ceremonial matcha, oat milk, sea salt", notes: "Grassy · creamy · soft", available: true, tone: "olive" },
  { id: "plum", name: "Plum Season", category: "Seasonal", price: 125000, ingredients: "Plum, shiso, sparkling tea", notes: "Juicy · aromatic · refreshing", available: true, tone: "plum" },
];

export const vinyls: Vinyl[] = [
  { id: "blue", title: "Kind of Blue", artist: "Miles Davis", year: "1959", genre: "Modal Jazz", tone: "blue" },
  { id: "rumours", title: "Rumours", artist: "Fleetwood Mac", year: "1977", genre: "Soft Rock", tone: "cream" },
  { id: "miseducation", title: "The Miseducation", artist: "Lauryn Hill", year: "1998", genre: "Neo Soul", tone: "ochre" },
  { id: "moon", title: "The Dark Side", artist: "Pink Floyd", year: "1973", genre: "Psychedelic", tone: "black" },
  { id: "sade", title: "Diamond Life", artist: "Sade", year: "1984", genre: "Soul", tone: "burgundy" },
];

export const gallery: GalleryItem[] = [
  { id: "g1", alt: "Warm bar counter at Montauk", tone: "bar", format: "portrait" },
  { id: "g2", alt: "Vinyl record spinning", tone: "record", format: "square" },
  { id: "g3", alt: "Cocktail under amber light", tone: "cocktail", format: "landscape" },
  { id: "g4", alt: "A quiet corner of the listening room", tone: "room", format: "portrait" },
  { id: "g5", alt: "Espresso served at the counter", tone: "espresso", format: "square" },
  { id: "g6", alt: "Friends listening together", tone: "people", format: "landscape" },
  { id: "g7", alt: "The Montauk record shelf", tone: "shelf", format: "portrait" },
];

export const events: EventItem[] = [
  { id: "e1", date: "JUL 25", title: "Blue Note Listening Session", type: "Listening session", description: "A full-album evening dedicated to the sound and silence of modal jazz.", time: "20:00" },
  { id: "e2", date: "AUG 02", title: "Midnight Selectors", type: "DJ night", description: "Soul, city pop and overlooked B-sides selected for a late summer room.", time: "21:00" },
  { id: "e3", date: "AUG 10", title: "Pour & Press", type: "Workshop", description: "Learn filter coffee while exploring how records are mastered and pressed.", time: "15:00" },
];
