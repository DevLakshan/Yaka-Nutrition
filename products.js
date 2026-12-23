/* =====================================================================
   YAKA NUTRITION: PRODUCT LIST
   Edit this file in VS Code, save (Ctrl+S), then refresh the browser.

   Your WhatsApp number (country code first, no + and no spaces):
   ===================================================================== */
var PHONE = "94760590807";
var DELIVERY_FEE = 450;
var FREE_AREA_NAME = "Kandy area";

/* ---------------------------------------------------------------------
   HOW TO ADD A PRODUCT: copy one whole { ... }, block, paste it, change the values.
   Keep the comma after the closing }   (the last product may skip the comma)

   category : the category button name. A new name makes a new button.
   name     : product name
   price    : price in Rs, numbers only (7000, not Rs. 7,000). 0 = "Ask for price"
   oldPrice : optional. Put the old price here to show SALE and a strikethrough. Use 0 for none.
   image    : photo file inside the images folder, e.g. "images/whey.jpg". Leave "" if none yet.
   stock    : "in" or "out" (out shows Sold out)
   options  : optional flavours or sizes, each with its own price. Use [] if none.
   --------------------------------------------------------------------- */
var products = [
  {
    category: "Creatines",
    name: "Applied Nutrition Unflavoured Creatine Monohydrate",
    price: 6500,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-18 at 23.54.14 (1).jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Creatines",
    name: "Applied Nutrition Flavoured Creatine Monohydrate",
    price: 7000,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-18 at 23.54.14.jpeg",
    stock: "in",
    options: [
      { label: "Icy Blue Razz", price: 6800 },
      { label: "Strawberry & Rasberry", price: 7000 },
      { label: "Cherry & Apple", price: 6800 }
    ]
  },
   {
    category: "Creatines",
    name: "The Curse Creatine Monohydrate",
    price: 7000,
    oldPrice: 8000,
    image: "images/WhatsApp Image 2026-12-19 at 00.09.43.jpeg",
    stock: "in",
    options: []
  },
   {
    category: "Creatines",
    name: "Rc 120 Servings Creatine Monohydrate",
    price: 7500,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-18 at 23.58.53.jpeg",
    stock: "in",
    options: []
  },
   {
    category: "Creatines",
    name: "core Champ Unflavoured Creatine Monohydrate",
    price: 6500,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-18 at 23.54.38.jpeg",
    stock: "in",
    options: []
  },
   {
    category: "Creatines",
    name: "Kevin Levrone Unflavoured Creatine Monohydrate",
    price: 6500,
    oldPrice: 7000,
    image: "images/WhatsApp Image 2026-12-18 at 23.54.38 (1).jpeg",
    stock: "in",
    options: []
  },
   {
    category: "Creatines",
    name: "Kevin Levrone Flavoured Creatine Monohydrate",
    price: 7000,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-19 at 00.09.44.jpeg",
    stock: "in",
    options: [
      { label: "Fruit massage 2 flavour", price: 7000 },
      { label: "Strawberry & Rasberry", price: 7000 },
    ]
  },
    {
    category: "Creatines",
    name: "Cellucor Unflavoured Creatine Monohydrate",
    price: 9500,
    oldPrice: 11000,
    image: "images/WhatsApp Image 2026-12-23 at 20.07.56 (1).jpeg",
    stock: "in",
    options: []
  },
    {
    category: "Creatines",
    name: "Rc Adventure Unflavoured Creatine Monohydrate",
    price: 7000,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-18 at 23.54.13.jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Protein",
    name: "InzaneLabz Lean  Protein",
    price: 23000,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-23 at 22.57.28.jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Protein",
    name: "Applied Nutrition Diet Protein",
    price: 18000,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-23 at 22.57.28 (1).jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Protein",
    name: "Applied Nutrition Diet Whey Protein",
    price: 18000,
    oldPrice: 0,
    image: "images/WhatsApp Image 2026-12-23 at 22.57.28 (2).jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Protein",
    name: "hydrolyzed beef protein isolate powder",
    price: 29500,
    oldPrice: 33000,
    image: "images/WhatsApp Image 2026-12-23 at 22.57.28 (3).jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Protein",
    name: "Ultimate Nutrition Whey Protein",
    price: 34000,
    oldPrice: 35500,
    image: "images/WhatsApp Image 2026-12-23 at 22.57.29.jpeg",
    stock: "in",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "Shaaboom pump Pre Workout",
    price: 11000,
    oldPrice: 12500,
    image: "images/Untitled-1.png",
    stock: "in",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "Total War Pre Workout",
    price: 8500,
    oldPrice: 9500,
    image: "images/Untitled-2.png",
    stock: "out",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "Psychotic Extreme Pre Workout",
    price: 11000,
    oldPrice: 13000,
    image: "images/Untitled-5.png",
    stock: "in",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "C4 Pre Workout",
    price: 11500,
    oldPrice: 0,
    image: "images/Untitled-6.png",
    stock: "in",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "Curse Pre Workout",
    price: 8500,
    oldPrice: 0,
    image: "images/Untitled-7.png",
    stock: "in",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "Scatterbrain Pre Workout",
    price: 8500,
    oldPrice: 0,
    image: "images/Untitled-4.png",
    stock: "out",
    options: []
  },
  {
    category: "Pre-Workout",
    name: "Psychotic Pre Workout",
    price: 8500,
    oldPrice: 0,
    image: "images/Untitled-3.png",
    stock: "in",
    options: []
  },
  {
  category: "Mass Gainers",
  name: "Applied Nutrition Critical Mass Gainer",
  price: 29500,
  oldPrice: 32500,
  image: "images/WhatsApp Image 2026-12-24 at 02.04.22.jpeg",
  stock: "in",
  options: []
},
{
  category: "Multivitamins",
  name: "Applied Nutrition Multivitamin",
  price: 5800,
  oldPrice: 0,
  image: "images/WhatsApp Image 2026-12-24 at 02.09.35.jpeg",
  stock: "in",
  options: []
},
{
  category: "Multivitamins",
  name: "Dexter Jakson Multivitamin",
  price: 6500,
  oldPrice: 0,
  image: "images/WhatsApp Image 2026-12-24 at 02.13.12.jpeg",
  stock: "in",
  options: []
},
];
