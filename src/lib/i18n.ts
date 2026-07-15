import type { Lang, Unit } from "./types";

type Dict = Record<string, { te: string; en: string }>;

export const t: Dict = {
  appName: { te: "పెళ్లి వంట సరుకులు", en: "Wedding Grocery" },
  appTagline: { te: "వంటవారి కోసం సరుకుల జాబితా", en: "Grocery lists for wedding cooks" },

  // Nav
  dashboard: { te: "హోమ్", en: "Home" },
  newList: { te: "కొత్త జాబితా", en: "New List" },
  createList: { te: "కొత్త జాబితా చేయండి", en: "Create New List" },
  lists: { te: "జాబితాలు", en: "Lists" },
  previousLists: { te: "పాత జాబితాలు", en: "Previous Lists" },
  recentLists: { te: "ఇటీవలి జాబితాలు", en: "Recent Lists" },
  search: { te: "వెతకండి", en: "Search" },

  // Stats
  totalLists: { te: "మొత్తం జాబితాలు", en: "Total Lists" },
  todaysLists: { te: "నేటి జాబితాలు", en: "Today's Lists" },
  upcomingEvents: { te: "రాబోయే కార్యక్రమాలు", en: "Upcoming Events" },
  welcome: { te: "నమస్కారం!", en: "Welcome!" },
  welcomeSub: {
    te: "పెళ్లి వంటకు కావలసిన సరుకుల జాబితా సులభంగా తయారు చేయండి",
    en: "Prepare grocery lists for weddings easily",
  },

  // Details form
  weddingDetails: { te: "వివరాలు", en: "Wedding Details" },
  customerName: { te: "వినియోగదారు పేరు", en: "Customer Name" },
  brideName: { te: "వధువు పేరు", en: "Bride Name" },
  groomName: { te: "వరుడు పేరు", en: "Groom Name" },
  functionName: { te: "కార్యక్రమం పేరు", en: "Function Name" },
  eventDate: { te: "కార్యక్రమం తేది", en: "Event Date" },
  place: { te: "ఊరు / పట్టణం", en: "Village / City" },
  mobile: { te: "మొబైల్ నంబర్", en: "Mobile Number" },
  guests: { te: "అతిథుల సంఖ్య", en: "Number of Guests" },
  notes: { te: "గమనికలు", en: "Notes" },
  preparedBy: { te: "తయారు చేసినవారు", en: "Prepared By" },
  optional: { te: "ఐచ్ఛికం", en: "Optional" },

  // Items
  groceries: { te: "సరుకులు", en: "Groceries" },
  addItems: { te: "సరుకులు ఎంచుకోండి", en: "Select Items" },
  selectedItems: { te: "ఎంచుకున్న సరుకులు", en: "Selected Items" },
  addCustomItem: { te: "కొత్త సరుకు జోడించండి", en: "Add Custom Item" },
  itemName: { te: "సరుకు పేరు", en: "Item Name" },
  category: { te: "విభాగం", en: "Category" },
  quantity: { te: "పరిమాణం", en: "Quantity" },
  unit: { te: "కొలత", en: "Unit" },
  remarks: { te: "వ్యాఖ్యలు", en: "Remarks" },
  totalItems: { te: "మొత్తం సరుకులు", en: "Total Items" },
  noItems: { te: "ఇంకా సరుకులు ఎంచుకోలేదు", en: "No items selected yet" },
  searchItems: { te: "సరుకు వెతకండి...", en: "Search item..." },
  addToList: { te: "జోడించండి", en: "Add" },
  added: { te: "జోడించబడింది", en: "Added" },

  // Actions
  save: { te: "సేవ్", en: "Save" },
  saved: { te: "సేవ్ అయింది", en: "Saved" },
  cancel: { te: "రద్దు", en: "Cancel" },
  print: { te: "ప్రింట్", en: "Print" },
  share: { te: "షేర్", en: "Share" },
  pdf: { te: "PDF", en: "PDF" },
  downloadPdf: { te: "PDF దించండి", en: "Download PDF" },
  shareWhatsapp: { te: "వాట్సాప్‌లో పంపండి", en: "Share on WhatsApp" },
  shareLink: { te: "లింక్ షేర్", en: "Share Link" },
  edit: { te: "మార్చండి", en: "Edit" },
  delete: { te: "తొలగించండి", en: "Delete" },
  view: { te: "చూడండి", en: "View" },
  back: { te: "వెనక్కి", en: "Back" },
  next: { te: "తర్వాత", en: "Next" },
  done: { te: "పూర్తయింది", en: "Done" },
  confirmDelete: { te: "ఖచ్చితంగా తొలగించాలా?", en: "Delete this list?" },

  // Misc
  createdOn: { te: "తయారు చేసిన తేది", en: "Created On" },
  noLists: { te: "ఇంకా జాబితాలు లేవు", en: "No lists yet" },
  noListsSub: {
    te: "మొదటి జాబితా తయారు చేయడానికి కింది బటన్ నొక్కండి",
    en: "Tap the button below to create your first list",
  },
  noResults: { te: "ఏమీ దొరకలేదు", en: "No results found" },
  step1: { te: "వివరాలు", en: "Details" },
  step2: { te: "సరుకులు", en: "Groceries" },
  step3: { te: "పూర్తి", en: "Review" },
  requiredField: { te: "ఈ వివరం అవసరం", en: "This field is required" },
  listSaved: { te: "జాబితా సేవ్ అయింది!", en: "List saved!" },
  listDeleted: { te: "జాబితా తొలగించబడింది", en: "List deleted" },
  copiedLink: { te: "లింక్ కాపీ అయింది", en: "Link copied" },
  language: { te: "భాష", en: "Language" },
  theme: { te: "థీమ్", en: "Theme" },

  // Optional details + custom fields
  optionalDetails: { te: "వివరాలు (ఐచ్ఛికం)", en: "Details (optional)" },
  detailsHint: {
    te: "వివరాలు అవసరం లేదు — నేరుగా సరుకులు ఎంచుకోవచ్చు",
    en: "Details are optional — you can skip straight to groceries",
  },
  addField: { te: "కొత్త వివరం జోడించండి", en: "Add your own field" },
  fieldLabel: { te: "వివరం పేరు", en: "Field name" },
  fieldValue: { te: "విలువ", en: "Value" },
  extraDetails: { te: "అదనపు వివరాలు", en: "Extra Details" },
  skip: { te: "దాటవేయి", en: "Skip" },

  // Price
  price: { te: "ధర", en: "Price" },
  amount: { te: "మొత్తం ధర", en: "Amount" },
  grandTotal: { te: "మొత్తం ధర", en: "Grand Total" },
  addPrice: { te: "ధర (ఐచ్ఛికం)", en: "Price (optional)" },

  // Export scope
  exportAs: { te: "ఎలా తీయాలి?", en: "Export as" },
  scopeAll: { te: "పూర్తి జాబితా", en: "Full List" },
  scopeVegetables: { te: "కూరగాయలు మాత్రమే", en: "Vegetables Only" },
  scopeGroceries: { te: "సరుకులు మాత్రమే", en: "Groceries Only" },
  vegetablesList: { te: "కూరగాయల జాబితా", en: "Vegetables List" },
  groceriesList: { te: "సరుకుల జాబితా", en: "Grocery List" },
  fullList: { te: "పూర్తి జాబితా", en: "Complete List" },
  groceryListTitle: { te: "సరుకుల జాబితా", en: "Grocery List" },
  noItemsScope: {
    te: "ఈ విభాగంలో సరుకులు లేవు",
    en: "No items in this section",
  },
  receivedBy: { te: "అందుకున్నవారు", en: "Received By" },
  shopName: { te: "దుకాణం పేరు", en: "Shop Name" },
};

export const currency = "₹";

export const unitLabels: Record<Unit, { te: string; en: string }> = {
  kg: { te: "కిలో", en: "Kg" },
  gram: { te: "గ్రాము", en: "Gram" },
  liter: { te: "లీటరు", en: "Liter" },
  packet: { te: "ప్యాకెట్", en: "Packet" },
  box: { te: "బాక్స్", en: "Box" },
  piece: { te: "ముక్క", en: "Piece" },
  bundle: { te: "కట్ట", en: "Bundle" },
};

export const units: Unit[] = [
  "kg",
  "gram",
  "liter",
  "packet",
  "box",
  "piece",
  "bundle",
];

export function tr(key: string, lang: Lang): string {
  const entry = t[key];
  if (!entry) return key;
  return entry[lang];
}

export function unitLabel(u: Unit, lang: Lang): string {
  return unitLabels[u][lang];
}
