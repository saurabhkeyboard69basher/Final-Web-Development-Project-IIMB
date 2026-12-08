export interface HuftProduct {
  id: string;
  title: string;
  shortTitle: string;
  handle: string;
  price: number;
  image: string;
  category: "food" | "treats" | "apparel" | "toys";
  format: string;
  summary: string;
  highlights: string[];
}

export interface HuftCategory {
  id: "food" | "treats" | "apparel" | "toys";
  label: string;
  backdropWord: string;
  headline: string;
}

export const HUFT_CATEGORIES: HuftCategory[] = [
  {
    id: "food",
    label: "Meals & Nutrition",
    backdropWord: "NUTRITION",
    headline: "Fresh kitchens, oven-baked kibble, and grain-free broths.",
  },
  {
    id: "treats",
    label: "Treats & Chews",
    backdropWord: "TREATS",
    headline: "Single-ingredient dehydrated meats, Himalayan chews, and biscuits.",
  },
  {
    id: "apparel",
    label: "Apparel & Gear",
    backdropWord: "APPAREL",
    headline: "Breathable cotton tees, hand-block Jaipuri jackets, and rainwear.",
  },
  {
    id: "toys",
    label: "Toys & Play",
    backdropWord: "PLAYTIME",
    headline: "Puzzle feeders, natural rubber tumblers, and plush companions.",
  },
];

export const HUFT_PRODUCTS: HuftProduct[] = [
  // 1. Meals & Nutrition (6 products)
  {
    id: "food-1",
    title: "Sara's Wholesome Chicken Biryani Fresh Dog Food",
    shortTitle: "Sara's Chicken Biryani",
    handle: "saras-chicken-biryani-wholesome-food-for-dog",
    price: 123,
    image: "/huft/food-saras-biryani.jpg",
    category: "food",
    format: "Fresh Wet Meal · 100g",
    summary:
      "Slow-cooked fresh chicken, brown rice, carrots, and turmeric prepared in HUFT kitchens with zero artificial preservatives.",
    highlights: ["100% human-grade ingredients", "Ready-to-serve retort pouch", "Vet-formulated balanced nutrition"],
  },
  {
    id: "food-2",
    title: "Hearty Oven-Baked Chicken, Duck & Pumpkin Dry Food",
    shortTitle: "Hearty Oven-Baked Dry",
    handle: "hearty-oven-baked-food-for-adult-dog",
    price: 250,
    image: "/huft/food-hearty-oven-baked.jpg",
    category: "food",
    format: "Oven-Baked Kibble",
    summary:
      "Gently oven-baked in small batches to lock in natural meat flavour and digestive prebiotics for adult dogs.",
    highlights: ["Chicken, duck & pumpkin", "No corn, soy, or wheat", "Supports coat & gut health"],
  },
  {
    id: "food-3",
    title: "Sara's Wholesome Trial Pack of 3 Fresh Dog Food",
    shortTitle: "Sara's Fresh Trial Pack",
    handle: "saras-wholesome-100gm-trial-pack",
    price: 299,
    image: "/huft/food-saras-trial-pack.jpg",
    category: "food",
    format: "3 × 100g Tasting Box",
    summary:
      "Three signature fresh-cooked recipes in a starter sampler so picky eaters can pick their favourite bowl.",
    highlights: ["Three balanced fresh recipes", "Zero fillers or by-products", "Ideal meal topper or full feed"],
  },
  {
    id: "food-4",
    title: "Orijen Original Grain Free Dry Dog Food",
    shortTitle: "Orijen Original Grain Free",
    handle: "orijen-original-dog-food-available-in-multiple-sizes",
    price: 799,
    image: "/huft/food-orijen-original.jpg",
    category: "food",
    format: "Biologically Appropriate",
    summary:
      "85% quality animal ingredients including free-run chicken, turkey, and wild-caught fish for all breeds and life stages.",
    highlights: ["High-protein wholeprey diet", "Grain-free formulation", "Freeze-dried liver coated"],
  },
  {
    id: "food-5",
    title: "Farmina N&D Chicken & Pomegranate Grain Free Cat Food",
    shortTitle: "Farmina N&D Cat",
    handle: "farmina-n-d-grain-free-adult-cat-food-chicken-pomegranate",
    price: 936,
    image: "/huft/food-farmina-cat.jpg",
    category: "food",
    format: "Adult Cat Dry Food",
    summary:
      "Low-glycemic Italian nutrition combining boneless chicken with antioxidant-rich pomegranate for indoor and active cats.",
    highlights: ["70% animal protein sources", "Taurine & omega enriched", "Zero artificial preservatives"],
  },
  {
    id: "food-6",
    title: "Meowsi Tuna & Chicken Mousse Wet Cat Food",
    shortTitle: "Meowsi Tuna Mousse",
    handle: "meowsi-tuna-chicken-in-mousse-canned-cat-food",
    price: 139,
    image: "/huft/food-meowsi-mousse.jpg",
    category: "food",
    format: "80g Velvety Can",
    summary:
      "Smooth hydration-rich mousse whipped from real ocean tuna and tender chicken for effortless licking.",
    highlights: ["High moisture content", "Grain-free & gluten-free", "Rich in natural taurine"],
  },
  {
    id: "food-7",
    title: "Sara's Nourishing Gravy Chunky Lamb & Liver Wet Food",
    shortTitle: "Sara's Lamb Gravy",
    handle: "sara-s-nourishing-gravy-chunky-lamb-liver-wet-food-for-dog-70-gm",
    price: 70,
    image: "/huft/food-extra-7.jpg",
    category: "food",
    format: "Hydrating Meal · 70g",
    summary:
      "Slow-simmered lamb chunks and nutrient-dense liver in a rich broth crafted to boost hydration over dry kibble.",
    highlights: ["Real lamb & liver chunks", "No artificial thickeners", "Great picky-eater topper"],
  },
  {
    id: "food-8",
    title: "Pedigree Chicken & Vegetables Dry Food For Adult Dog",
    shortTitle: "Pedigree Chicken & Veg",
    handle: "pedigree-adult-dog-food-chicken-vegetables",
    price: 100,
    image: "/huft/food-extra-8.jpg",
    category: "food",
    format: "Complete Daily Kibble",
    summary:
      "Everyday balanced nutrition with chicken, vegetables, zinc, and omega fatty acids for strong muscles and coat.",
    highlights: ["20% crude protein", "Omega-6 & zinc for coat", "Crunchy dental-care kibble"],
  },
  {
    id: "food-9",
    title: "HUFT Birthday Star Combo For Dogs",
    shortTitle: "HUFT Birthday Combo",
    handle: "huft-birthday-star-combo-for-dogs",
    price: 1834,
    image: "/huft/food-extra-9.jpg",
    category: "food",
    format: "Celebration Feast Box",
    summary:
      "Festive celebration box pairing wholesome treats, party bandana, and gourmet goodies for birthday pups.",
    highlights: ["Pet-safe celebration treats", "Includes festive accessory", "Gift-ready HUFT box"],
  },
  {
    id: "food-10",
    title: "HUFT Gourmet Combo For Dogs",
    shortTitle: "HUFT Gourmet Combo",
    handle: "huft-gourmet-combo-for-dogs",
    price: 997,
    image: "/huft/food-extra-10.jpg",
    category: "food",
    format: "Curated Meal Bundle",
    summary:
      "Hand-picked bundle of HUFT's best-selling fresh meals and toppers for varied, nutrient-rich mealtimes.",
    highlights: ["Multi-recipe meal bundle", "Human-grade ingredients", "Vet-approved portions"],
  },

  // 2. Treats & Chews (10 products)
  {
    id: "treat-1",
    title: "HUFT Yummy In My Tummy Chicken Dog Biscuits",
    shortTitle: "YIMT Chicken Biscuits",
    handle: "huft-yimt-real-chicken-dog-biscuits",
    price: 225,
    image: "/huft/treat-yimt-biscuits.jpg",
    category: "treats",
    format: "Gluten-Free Baked",
    summary:
      "Crunchy oven-baked biscuits crafted with real chicken and oats for everyday training rewards.",
    highlights: ["Wheat & gluten free", "No added sugar or salt", "Easy-snap bite size"],
  },
  {
    id: "treat-2",
    title: "HUFT Natural Chews Dehydrated Chicken Wings",
    shortTitle: "Dehydrated Chicken Wings",
    handle: "huft-natural-chews-dehydrated-chicken-wings-treats-for-dogs",
    price: 237,
    image: "/huft/treat-chicken-wings.jpg",
    category: "treats",
    format: "Single Ingredient · 70g",
    summary:
      "Slowly air-dehydrated chicken wings that satisfy natural chewing instincts while supporting dental hygiene.",
    highlights: ["100% real chicken", "Zero bleaching or chemicals", "High natural protein"],
  },
  {
    id: "treat-3",
    title: "Sara's Doggie Treats Dehydrated Chicken Jerky",
    shortTitle: "Sara's Chicken Jerky",
    handle: "saras-doggie-treats-chicken-jerky-70-g",
    price: 332,
    image: "/huft/treat-saras-jerky.jpg",
    category: "treats",
    format: "Lean Breast Strips · 70g",
    summary:
      "Thin strips of pure chicken breast gently dehydrated at low heat to keep natural aroma and amino acids intact.",
    highlights: ["Single-protein snack", "Zero glycerin or fillers", "Breaks cleanly for training"],
  },
  {
    id: "treat-4",
    title: "HUFT Yakies Vegetarian Natural Chew Bone",
    shortTitle: "HUFT Yakies Chew Bone",
    handle: "huft-yakies-vegetarian-organic-chew-bone",
    price: 129,
    image: "/huft/treat-yakies-chew.jpg",
    category: "treats",
    format: "Long-Lasting Chew",
    summary:
      "Traditional Himalayan-style hardened milk cheese bar that keeps heavy chewers busy for hours without splintering.",
    highlights: ["100% vegetarian milk recipe", "Helps scrape away plaque", "Odour-free indoor chew"],
  },
  {
    id: "treat-5",
    title: "HUFT Goat Milk Dog Cookies - Pumpkin",
    shortTitle: "Goat Milk Cookies",
    handle: "huft-goat-milk-dog-cookies-pumpkin",
    price: 349,
    image: "/huft/treat-goat-milk-cookies.jpg",
    category: "treats",
    format: "Digestive Bake · 200g",
    summary:
      "Gentle goat milk paired with fibre-rich pumpkin for dogs with sensitive tummies.",
    highlights: ["Easy-to-digest goat milk", "Real pumpkin puree", "Baked in small batches"],
  },
  {
    id: "treat-6",
    title: "HUFT Calcium Chews Bite-Sized Bone Treats",
    shortTitle: "Calcium Bone Chews",
    handle: "huft-calcium-chews-bite-sized-bone-treats-for-dog-1",
    price: 299,
    image: "/huft/treat-calcium-chews.jpg",
    category: "treats",
    format: "Strawberry · 200g",
    summary:
      "Fortified bite-sized bone chews designed to support growing puppy bones and active adult joints.",
    highlights: ["Calcium & phosphorus balanced", "Soft chewable texture", "Resealable freshness jar"],
  },
  {
    id: "treat-7",
    title: "HUFT Yummy In My Tummy Chicken Liver Biscuits",
    shortTitle: "YIMT Chicken Liver",
    handle: "huft-yimt-chicken-liver-dog-biscuits",
    price: 225,
    image: "/huft/treats-extra-7.jpg",
    category: "treats",
    format: "Gluten-Free Baked",
    summary:
      "Aromatic chicken liver biscuits baked crisp with oats and flaxseed for high-value training sessions.",
    highlights: ["Real chicken liver", "100% wheat & gluten free", "Zero artificial flavours"],
  },
  {
    id: "treat-8",
    title: "HUFT Chewbarks Smoked Chicken Soft Chew Strips",
    shortTitle: "Chewbarks Soft Strips",
    handle: "huft-chewbarks-smoked-chicken-soft-chew-strips-dog-treats",
    price: 99,
    image: "/huft/treats-extra-8.jpg",
    category: "treats",
    format: "Soft Strip · 30g",
    summary:
      "Tender wood-smoked chicken strips easy to tear for puppies, seniors, and gentle chewers.",
    highlights: ["Soft easy-chew texture", "Real smoked chicken", "Pocket-sized reward pack"],
  },
  {
    id: "treat-9",
    title: "Sara's Doggie Treats Dehydrated Lamb Jerky",
    shortTitle: "Sara's Lamb Jerky",
    handle: "huft-saras-dehydrated-lamb-jerky-dog-treat",
    price: 475,
    image: "/huft/treats-extra-9.jpg",
    category: "treats",
    format: "Single Protein · 70g",
    summary:
      "Slow-dehydrated lean lamb slices packed with natural iron and protein for dogs sensitive to poultry.",
    highlights: ["100% pure lamb", "Zero preservatives or glycerin", "Small-batch dehydrated"],
  },
  {
    id: "treat-10",
    title: "Chip Chops Chicken & Codfish Sandwich Treats",
    shortTitle: "Chicken Codfish Sandwich",
    handle: "chip-chops-dog-treats-chicken-codfish-sandwich-70-gms",
    price: 214,
    image: "/huft/treats-extra-10.jpg",
    category: "treats",
    format: "Omega-Rich · 70g",
    summary:
      "Layered real chicken and wild codfish strips delivering lean protein and coat-nourishing omega-3s.",
    highlights: ["Real chicken & codfish", "High digestibility", "Resealable pouch"],
  },

  // 3. Apparel & Gear (10 products)
  {
    id: "apparel-1",
    title: "HUFT Bear Hug T-Shirt For Dog - Blue",
    shortTitle: "Bear Hug Cotton Tee",
    handle: "huft-bear-hug-t-shirt-for-dog-blue",
    price: 1199,
    image: "/huft/cloth-bear-hug-tee.jpg",
    category: "apparel",
    format: "100% Combed Cotton",
    summary:
      "Feather-light stretch cotton tee with ribbed neck and high belly cut for mess-free walks.",
    highlights: ["Breathable summer knit", "Harness leash-hole slot", "Machine washable"],
  },
  {
    id: "apparel-2",
    title: "HUFT Twinkle Hearts T-Shirt For Dog",
    shortTitle: "Twinkle Hearts Tee",
    handle: "huft-twinkle-hearts-t-shirt-for-dog-black-white",
    price: 899,
    image: "/huft/cloth-twinkle-hearts.jpg",
    category: "apparel",
    format: "Monochrome Stretch Knit",
    summary:
      "Easy pull-on jersey tailored to reduce shedding indoors while keeping movement unrestricted.",
    highlights: ["Soft anti-chafe seams", "Lightweight everyday wear", "High-cut tummy panel"],
  },
  {
    id: "apparel-3",
    title: "HUFT Cloudy Bear T-Shirt For Dog - Red",
    shortTitle: "Cloudy Bear Red Tee",
    handle: "huft-cloudy-bear-t-shirt-for-dog-red",
    price: 1199,
    image: "/huft/cloth-cloudy-bear.jpg",
    category: "apparel",
    format: "Crimson Jersey Knit",
    summary:
      "Bold crimson cotton tee with playful bear back-print and snug elasticised armholes.",
    highlights: ["Colourfast azo-free dye", "Gentle on sensitive skin", "Tailored breed sizing"],
  },
  {
    id: "apparel-4",
    title: "HUFT Floral Love Sweatshirt For Dog",
    shortTitle: "Floral Love Sweatshirt",
    handle: "huft-floral-love-sweatshirt-for-dog-light-purple",
    price: 1299,
    image: "/huft/cloth-floral-sweatshirt.jpg",
    category: "apparel",
    format: "Brushed Fleece",
    summary:
      "Cozy winter fleece pullover with soft ribbed cuffs built for brisk morning walks.",
    highlights: ["Warm fleece interior", "Easy slip-on fit", "Built-in leash pass-through"],
  },
  {
    id: "apparel-5",
    title: "HUFT Jaipuri Gul Block-Printed Jacket",
    shortTitle: "Jaipuri Block Jacket",
    handle: "huft-jaipuri-gul-block-printed-jacket-for-dog-turquoise-green",
    price: 2199,
    image: "/huft/cloth-jaipuri-gul.jpg",
    category: "apparel",
    format: "Hand-Block Quilted",
    summary:
      "Artisanal Rajasthani block-printed cotton shell with soft quilted padding and velcro belly straps.",
    highlights: ["Handcrafted Indian block print", "Adjustable velcro closure", "Reversible festive warmth"],
  },
  {
    id: "apparel-6",
    title: "HUFT Rain Dancers Raincoat For Dog & Cat",
    shortTitle: "Rain Dancers Raincoat",
    handle: "huft-rain-dancers-raincoats-for-pets-blue",
    price: 600,
    image: "/huft/cloth-rain-dancers.jpg",
    category: "apparel",
    format: "Waterproof Shell",
    summary:
      "Monsoon-ready waterproof cape with reflective piping and foldable hood for dry rainy walks.",
    highlights: ["Quick-dry waterproof fabric", "High-visibility trim", "Lightweight packable fit"],
  },
  {
    id: "apparel-7",
    title: "Dash Dog Outdoor Dog Jacket - Violet & Red",
    shortTitle: "Dash Outdoor Jacket",
    handle: "dog-winter-jacket",
    price: 1619,
    image: "/huft/apparel-extra-7.jpg",
    category: "apparel",
    format: "All-Weather Fleece",
    summary:
      "Wind-resistant outdoor shell lined with soft fleece and reflective piping for crisp winter trails.",
    highlights: ["Water-repellent outer", "Reflective night trim", "Adjustable chest strap"],
  },
  {
    id: "apparel-8",
    title: "Dash Dog Puffer Dog Jacket - Aqua & Coral",
    shortTitle: "Dash Puffer Jacket",
    handle: "puffer-dog-jacket",
    price: 1200,
    image: "/huft/apparel-extra-8.jpg",
    category: "apparel",
    format: "Quilted Puffer",
    summary:
      "Feather-light insulated puffer vest that locks in warmth without restricting shoulder stride.",
    highlights: ["Insulated baffle quilting", "Easy zip/velcro entry", "Machine washable"],
  },
  {
    id: "apparel-9",
    title: "HUFT Grrberry Quilted Waterproof Dog Jacket",
    shortTitle: "Grrberry Quilted Jacket",
    handle: "huft-grrberry-quilted-dog-jacket-teal-blue",
    price: 1020,
    image: "/huft/apparel-extra-9.jpg",
    category: "apparel",
    format: "Waterproof Teal",
    summary:
      "Diamond-quilted waterproof coat with cozy collar fold for drizzly winter mornings.",
    highlights: ["Waterproof outer shell", "Soft cotton-blend lining", "Leash D-ring opening"],
  },
  {
    id: "apparel-10",
    title: "HUFT Magical Mist Dog Raincoat - Red",
    shortTitle: "Magical Mist Raincoat",
    handle: "huft-magical-mist-dog-raincoat-red",
    price: 1140,
    image: "/huft/apparel-extra-10.jpg",
    category: "apparel",
    format: "Crimson Rain Shell",
    summary:
      "Full-coverage crimson monsoon raincoat with transparent hood visor and tail loop.",
    highlights: ["Full belly splash guard", "Clear-view rain hood", "Reflective safety strips"],
  },

  // 4. Toys & Play (10 products)
  {
    id: "toy-1",
    title: "HUFT Puppercorn Squeaky Plush Toy",
    shortTitle: "Puppercorn Squeaky Plush",
    handle: "huft-puppercorn-squeaky-plush-toy-for-dog-multicolor-copy",
    price: 549,
    image: "/huft/toy-puppercorn.jpg",
    category: "toys",
    format: "Crinkle & Squeaker",
    summary:
      "Movie-night popcorn bucket plush packed with hidden squeakers and crinkle paper for indoor fetch.",
    highlights: ["Dual squeaker & crinkle", "Reinforced double stitching", "Soft on gums"],
  },
  {
    id: "toy-2",
    title: "HUFT Frankie Frog Plush Toy For Dog",
    shortTitle: "Frankie Frog Plush",
    handle: "huft-frankie-frog-plush-toy-for-dogs-green",
    price: 499,
    image: "/huft/toy-frankie-frog.jpg",
    category: "toys",
    format: "Cuddle & Squeak",
    summary:
      "Long-legged plush buddy easy for dogs to shake, carry, and curl up with after play.",
    highlights: ["Non-toxic polyfill", "Built-in squeaker core", "Easy-grab floppy limbs"],
  },
  {
    id: "toy-3",
    title: "HUFT Forest Fox Plush Toy For Dog",
    shortTitle: "Forest Fox Plush",
    handle: "huft-forest-fox-plush-toy-for-dog-orange",
    price: 499,
    image: "/huft/toy-forest-fox.jpg",
    category: "toys",
    format: "Textured Plush",
    summary:
      "Bright orange woodland fox built for gentle tugging, tossing, and afternoon naps.",
    highlights: ["Plush velveteen outer", "Engaging squeaker", "Lightweight indoor toss"],
  },
  {
    id: "toy-4",
    title: "HUFT Flip 'n Slide Treat Dispensing Toy",
    shortTitle: "Flip 'n Slide Puzzle",
    handle: "huft-flip-n-slide-treat-dispensing-interactive-toy",
    price: 1199,
    image: "/huft/toy-flip-n-slide.jpg",
    category: "toys",
    format: "Level-2 Brain Puzzle",
    summary:
      "Interactive sliding compartments and flip lids that turn kibble time into 20 minutes of mental enrichment.",
    highlights: ["BPA-free durable base", "Slows fast eaters", "Non-slip floor pads"],
  },
  {
    id: "toy-5",
    title: "HUFT Chewtastic Treat Tumbler - Red",
    shortTitle: "Chewtastic Tumbler",
    handle: "huft-chewtastic-treat-tumbler-red-dog-chew-toy",
    price: 639,
    image: "/huft/toy-chewtastic-tumbler.jpg",
    category: "toys",
    format: "Wobble Feeder",
    summary:
      "Weighted natural-rubber tumbler that wobbles unpredictably and drops treats as your dog nudges it.",
    highlights: ["Food-grade natural rubber", "Supports solo play", "Easy-clean twist opening"],
  },
  {
    id: "toy-6",
    title: "HUFT Tennis Ball For Dog (Set of 2)",
    shortTitle: "HUFT Tennis Balls (2)",
    handle: "huft-tennis-ball-set-of-2",
    price: 224,
    image: "/huft/toy-tennis-balls.jpg",
    category: "toys",
    format: "High-Bounce Fetch",
    summary:
      "Pet-safe non-abrasive felt fetch balls engineered to protect tooth enamel during park sprints.",
    highlights: ["Enamel-safe soft felt", "High-visibility crimson & gold", "Fits standard ball launchers"],
  },
  {
    id: "toy-7",
    title: "Dash Dog Tugger Ball Rope Toy - Blue & Pink",
    shortTitle: "Dash Tugger Rope Ball",
    handle: "dash-dog-light-blue-pink-tugger-ball-rope-dog-toy",
    price: 327,
    image: "/huft/toys-extra-7.jpg",
    category: "toys",
    format: "Braided Cotton Tug",
    summary:
      "Tightly knotted cotton rope ball built for interactive tug-of-war and gentle gum flossing.",
    highlights: ["100% braided cotton", "Easy-grip loop handle", "Helps clean teeth while chewing"],
  },
  {
    id: "toy-8",
    title: "HUFT Clever Raccoon Plush Toy For Dog - Blue",
    shortTitle: "Clever Raccoon Plush",
    handle: "huft-clever-raccoon-plush-toy-for-dog-blue",
    price: 499,
    image: "/huft/toys-extra-8.jpg",
    category: "toys",
    format: "Squeaky Woodland Plush",
    summary:
      "Soft blue woodland raccoon plush with hidden squeaker core for indoor fetch and cuddle time.",
    highlights: ["Soft plush exterior", "Built-in squeaker", "Lightweight toss & carry"],
  },
  {
    id: "toy-9",
    title: "Dash Dog Quadrafun Chew Toy - Blue & Orange",
    shortTitle: "Dash Quadrafun Chew",
    handle: "dash-dog-quadrafun-blue-orange-dog-chew-toy",
    price: 419,
    image: "/huft/toys-extra-9.jpg",
    category: "toys",
    format: "Multi-Grip TPR",
    summary:
      "Four-arm textured chew ring designed for solo gnawing and multi-angle grip during tug play.",
    highlights: ["Durable non-toxic TPR", "Massages gums", "Bounces unpredictably"],
  },
  {
    id: "toy-10",
    title: "Dash Dog Mighty Football Chew Toy - Blue",
    shortTitle: "Dash Mighty Football",
    handle: "dash-dog-mighty-football-blue-chew-dog-toy",
    price: 524,
    image: "/huft/toys-extra-10.jpg",
    category: "toys",
    format: "Heavy-Duty Fetch",
    summary:
      "Textured rubberized football built for high-energy park fetch and outdoor chew sessions.",
    highlights: ["Easy-pickup ridges", "Weatherproof & washable", "Built for active chewers"],
  },
];

export const HUFT_CHAPTERS = [
  {
    index: "01",
    title: "Sara's Kitchen & Hearty",
    detail:
      "Fresh-cooked Indian recipes and small-batch oven-baked kibble formulated with veterinary nutritionists.",
  },
  {
    index: "02",
    title: "100+ Experience Stores & Spas",
    detail:
      "Walk-in bakeries, custom bandana counters, and gentle grooming spas across Delhi NCR, Mumbai, Bengaluru, Hyderabad, and Pune.",
  },
  {
    index: "03",
    title: "The HUFT Foundation",
    detail:
      "Community street-dog feeding, reflective collar drives, and adoption partnerships funded by every store visit.",
  },
  {
    index: "04",
    title: "Made-to-Order Gear",
    detail:
      "Personalised collars, engraved brass tags, and custom-measured rainwear stitched at our Gurugram atelier.",
  },
];

export const HUFT_REVIEWS = [
  {
    quote:
      "Switched my picky beagle to Sara's Chicken Biryani packets two months ago—bowl is licked clean in ninety seconds every night.",
    author: "Ananya Kapoor",
    city: "Gurugram · Galleria Store",
  },
  {
    quote:
      "The groomers at Bandra took twenty minutes just letting our rescue sniff the table before touching the clippers. Zero stress.",
    author: "Rohan Deshmukh",
    city: "Mumbai · Bandra West",
  },
  {
    quote:
      "Jaipuri block-printed jacket survived three winters and still looks crisp. The belly velcro makes dressing a wiggly indie effortless.",
    author: "Meera Nair",
    city: "Bengaluru · Indiranagar",
  },
];
