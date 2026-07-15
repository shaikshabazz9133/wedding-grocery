import type { GroceryItemDef, Lang, Unit } from "./types";

export interface Category {
  id: string;
  en: string;
  te: string;
  icon: string; // emoji
}

export const categories: Category[] = [
  { id: "rice", en: "Rice & Grains", te: "బియ్యం & ధాన్యాలు", icon: "🌾" },
  { id: "pulses", en: "Pulses", te: "పప్పులు", icon: "🫘" },
  { id: "vegetables", en: "Vegetables", te: "కూరగాయలు", icon: "🥬" },
  { id: "oils", en: "Oils & Ghee", te: "నూనెలు & నెయ్యి", icon: "🛢️" },
  { id: "spices", en: "Spices", te: "మసాలాలు", icon: "🌶️" },
  { id: "dairy", en: "Dairy", te: "పాల ఉత్పత్తులు", icon: "🥛" },
  { id: "dryfruits", en: "Dry Fruits", te: "డ్రై ఫ్రూట్స్", icon: "🥜" },
  { id: "fruits", en: "Fruits", te: "పండ్లు", icon: "🍌" },
  { id: "others", en: "Others", te: "ఇతరాలు", icon: "🧂" },
];

const mk = (
  id: string,
  en: string,
  te: string,
  category: string,
  defaultUnit: Unit,
  step = 1,
): GroceryItemDef => ({ id, en, te, category, defaultUnit, step });

export const groceryItems: GroceryItemDef[] = [
  // Rice & Grains
  mk("rice", "Rice", "బియ్యం", "rice", "kg", 5),
  mk("basmati", "Basmati Rice", "బాస్మతి బియ్యం", "rice", "kg", 5),
  mk("wheat", "Wheat", "గోధుమలు", "rice", "kg", 1),
  mk("rava", "Rava", "రవ్వ", "rice", "kg", 1),
  mk("vermicelli", "Vermicelli", "సేమియా", "rice", "kg", 1),

  // Pulses
  mk("toordal", "Toor Dal", "కందిపప్పు", "pulses", "kg", 1),
  mk("moongdal", "Moong Dal", "పెసరపప్పు", "pulses", "kg", 1),
  mk("chanadal", "Chana Dal", "శనగపప్పు", "pulses", "kg", 1),
  mk("uraddal", "Urad Dal", "మినపప్పు", "pulses", "kg", 1),

  // Vegetables
  mk("onion", "Onion", "ఉల్లిపాయ", "vegetables", "kg", 1),
  mk("tomato", "Tomato", "టమాటా", "vegetables", "kg", 1),
  mk("potato", "Potato", "బంగాళాదుంప", "vegetables", "kg", 1),
  mk("brinjal", "Brinjal", "వంకాయ", "vegetables", "kg", 1),
  mk("carrot", "Carrot", "క్యారెట్", "vegetables", "kg", 1),
  mk("beans", "Beans", "బీన్స్", "vegetables", "kg", 1),
  mk("cabbage", "Cabbage", "క్యాబేజీ", "vegetables", "kg", 1),
  mk("cauliflower", "Cauliflower", "కాలీఫ్లవర్", "vegetables", "kg", 1),
  mk("greenchilli", "Green Chilli", "పచ్చిమిర్చి", "vegetables", "kg", 1),
  mk("ginger", "Ginger", "అల్లం", "vegetables", "kg", 1),
  mk("garlic", "Garlic", "వెల్లుల్లి", "vegetables", "kg", 1),
  mk("lemon", "Lemon", "నిమ్మకాయ", "vegetables", "piece", 10),
  mk("coriander", "Coriander", "కొత్తిమీర", "vegetables", "bundle", 1),
  mk("curryleaves", "Curry Leaves", "కరివేపాకు", "vegetables", "bundle", 1),

  // Oils & Ghee
  mk("groundnutoil", "Groundnut Oil", "వేరుశనగ నూనె", "oils", "liter", 1),
  mk("sunfloweroil", "Sunflower Oil", "పొద్దుతిరుగుడు నూనె", "oils", "liter", 1),
  mk("ghee", "Ghee", "నెయ్యి", "oils", "kg", 1),

  // Spices
  mk("turmeric", "Turmeric", "పసుపు", "spices", "gram", 100),
  mk("chillipowder", "Chilli Powder", "కారం", "spices", "kg", 1),
  mk("corianderpowder", "Coriander Powder", "ధనియాల పొడి", "spices", "gram", 100),
  mk("garammasala", "Garam Masala", "గరం మసాలా", "spices", "gram", 100),
  mk("pepper", "Pepper", "మిరియాలు", "spices", "gram", 100),
  mk("jeera", "Jeera", "జీలకర్ర", "spices", "gram", 100),
  mk("mustard", "Mustard", "ఆవాలు", "spices", "gram", 100),
  mk("cardamom", "Cardamom", "యాలకులు", "spices", "gram", 50),
  mk("cloves", "Cloves", "లవంగాలు", "spices", "gram", 50),
  mk("cinnamon", "Cinnamon", "దాల్చిన చెక్క", "spices", "gram", 50),

  // Dairy
  mk("milk", "Milk", "పాలు", "dairy", "liter", 1),
  mk("curd", "Curd", "పెరుగు", "dairy", "kg", 1),
  mk("paneer", "Paneer", "పనీర్", "dairy", "kg", 1),
  mk("butter", "Butter", "వెన్న", "dairy", "gram", 100),

  // Dry Fruits
  mk("cashew", "Cashew", "జీడిపప్పు", "dryfruits", "kg", 1),
  mk("raisins", "Raisins", "ఎండుద్రాక్ష", "dryfruits", "gram", 100),
  mk("almonds", "Almonds", "బాదం", "dryfruits", "gram", 100),

  // Fruits
  mk("banana", "Banana", "అరటిపండు", "fruits", "piece", 12),
  mk("apple", "Apple", "ఆపిల్", "fruits", "kg", 1),
  mk("orange", "Orange", "నారింజ", "fruits", "kg", 1),
  mk("grapes", "Grapes", "ద్రాక్ష", "fruits", "kg", 1),
  mk("coconut", "Coconut", "కొబ్బరికాయ", "fruits", "piece", 1),

  // Others
  mk("sugar", "Sugar", "చక్కెర", "others", "kg", 1),
  mk("salt", "Salt", "ఉప్పు", "others", "kg", 1),
  mk("jaggery", "Jaggery", "బెల్లం", "others", "kg", 1),
  mk("teapowder", "Tea Powder", "టీ పొడి", "others", "gram", 100),
  mk("coffeepowder", "Coffee Powder", "కాఫీ పొడి", "others", "gram", 100),
  mk("plates", "Disposable Plates", "ప్లేట్లు", "others", "packet", 1),
  mk("cups", "Cups", "కప్పులు", "others", "packet", 1),
  mk("tissues", "Tissues", "టిష్యూలు", "others", "packet", 1),
];

export const VEGETABLE_CATEGORY = "vegetables";

/** Split items for separate shop lists: vegetables vs. everything else. */
export function filterByScope<T extends { category: string }>(
  items: T[],
  scope: "all" | "vegetables" | "groceries",
): T[] {
  if (scope === "all") return items;
  if (scope === "vegetables")
    return items.filter((i) => i.category === VEGETABLE_CATEGORY);
  return items.filter((i) => i.category !== VEGETABLE_CATEGORY);
}

export const itemsByCategory = (categoryId: string) =>
  groceryItems.filter((i) => i.category === categoryId);

export function categoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function itemName(item: { en: string; te: string }, lang: Lang): string {
  return lang === "te" ? item.te : item.en;
}

export function categoryName(cat: Category, lang: Lang): string {
  return lang === "te" ? cat.te : cat.en;
}
