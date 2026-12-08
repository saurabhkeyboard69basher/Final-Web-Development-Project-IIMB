export interface MediaAsset {
  src: string;
  width: number;
  height: number;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const m = (filename: string, width: number, height: number): MediaAsset => ({
  src: `${BASE_PATH}/media/${filename}`,
  width,
  height,
});

export const ASSETS = {
  // Paper textures
  paperDarkMain: m("paper-dark-main.828598be.png", 7680, 6645),
  paperDarkTearTop: m("paper-dark-tear-top.2cb58721.png", 7680, 993),
  paperLightMain: m("paper-light-main.7de635f0.png", 7680, 9359),
  paperLightTearTop: m("paper-light-tear-top.3bf5510b.png", 7680, 991),
  paperSquarePlate: m("paper-square-plate.a961eea5.png", 446, 411),
  paperSquarePlateForeground: m("paper-square-plate-foreground.7b41255e.png", 682, 633),
  paperTag: m("paper-tag.af1bd79c.svg", 282, 84),

  // UI icons & SVGs
  ctaSvg: m("cta.99be8170.svg", 185, 56),
  submitSvg: m("submit.99be8170.svg", 185, 56),
  hamburgerSvg: m("hamburger.6fb1e1e3.svg", 58, 56),
  arrowheadDownSvg: m("ic-arrowhead-down.2549ed96.svg", 13, 9),
  arrowButtonLeftSvg: m("arrow-button-left.2e877239.svg", 60, 59),
  arrowFilledRightSvg: m("arrow-filled-right.46e7e573.svg", 61, 59),
  speechBubbleSvg: m("speech-bubble.4afb1c6d.svg", 355, 235),
  doubleQuoteSvg: m("double-quote.044078a7.svg", 119, 87),
  exclamationWuueekSvg: m("exclamation-wuueek.763f11d2.svg", 871, 320),
  textVroomSvg: m("text-vroom.989adfd4.svg", 394, 224),

  // Intro section
  mountains: m("mountains.65b2466c.png", 3550, 2028),
  truckRear: m("truck-rear.0920b9c7.png", 483, 450),
  truckSmokePlumeLeft: m("truck-smoke-ploom-left.97002ab3.png", 1252, 810),
  pigWorried: m("pig-worried.556fdf1e.png", 1698, 1379),
  chickenWorried: m("chicken-worried.png", 380, 375),
  chickenHeroCutout: m("chicken-hero-cutout.png", 935, 1024),
  dogChickenPolaroid: m("dog-chicken-polaroid.png", 845, 670),
  chickenFloorboards: m("chicken-floorboards.jpg", 1024, 418),
  chickenTake: m("chicken-take.jpg", 1024, 422),
  chickenRoad: m("chicken-road.jpg", 1024, 343),
  chickenFarmInside: m("chicken-farm-inside.jpg", 1024, 388),
  chickenFactoryFloor: m("chicken-factory-floor.jpg", 1024, 576),
  chickenDinner: m("chicken-dinner.jpg", 992, 308),
  dogCurious: m("dog-curious.f8d9c56f.png", 2048, 2048),
  dogTail: m("dog-tail.39722e43.png", 246, 226),

  // Journey section
  dogSit: m("dog-sit.9ced7650.png", 777, 777),
  dogTailPainted: m("dog-tail-painted.77464134.png", 224, 302),
  pigFrown: m("pig-frown.661cf152.png", 1040, 894),
  truckBed: m("truck-bed.d62bdd9c.png", 3159, 1838),
  farmDawn: m("farm-dawn.292ab970.png", 2149, 1205),
  panelDesert: m("panel-desert.19904aca.png", 518, 507),
  panelGrasslands: m("panel-grasslands.d4b74eab.png", 517, 491),
  truckSideRight: m("truck-side-right.d59ba9c4.png", 985, 429),
  dogPlay: m("dog-play.d9da5af0.png", 2048, 2048),
  pigHappy: m("pig-happy.251e669b.png", 1698, 1379),
  farmFarmer: m("farm-farmer.b8ea190d.png", 1920, 1101),
  pigDogBacklit: m("pig-dog-backlit.eb68afc6.png", 1673, 719),

  // Separation section
  armLeft: m("arm-left.a3f307bc.png", 272, 696),
  armRight: m("arm-right.edd74ab8.png", 1114, 958),
  dogTailRunning: m("dog-tail-running.0cb41146.png", 395, 451),
  farmFoggy: m("farm-foggy.791b266b.png", 1449, 490),
  pigSquirm: m("pig-squirm.b585c134.png", 677, 770),
  dogBack: m("dog-back.9c09fc73.png", 413, 551),
  farmRoad: m("farm-road.995f155c.png", 1557, 800),
  industrialPigFarmInside: m("industrial-pig-farm-inside.942bc69b.png", 2912, 1632),
  industrialPigFarmOutside: m("industrial-pig-farm-outside.b21e5d9a.png", 2912, 1632),
  industrialPigFarmAerial: m("industrial-pig-farm-aerial.e1cbd9ec.png", 2912, 1632),

  // Household section
  dogCatch: m("dog-catch.be7254be.png", 624, 642),
  housePorch: m("house-porch.26cd072b.png", 1280, 533),
  dogPetted: m("dog-petted.b615b57f.png", 539, 603),
  handRight: m("hand-right.4dc305b0.png", 898, 290),
  houseBedroom: m("house-bedroom.5e6a1179.png", 1195, 497),
  dogBath: m("dog-bath.f365fb7e.png", 670, 627),
  houseBathroom: m("house-bathroom.b9fe445d.png", 1280, 515),

  // Factory section
  factoryTable: m("factory-table.a383f543.png", 2912, 1347),
  topSecretStamp: m("top-secret-stamp.158c8ed0.png", 420, 280),
  factoryFloor: m("factory-floor.38003bdb.png", 2912, 1325),
  pigCryShadowed: m("pig-cry-shadowed.8e5682b5.png", 2284, 1863),
  factoryLab: m("factory-lab.05736437.png", 2912, 1484),

  // Meal section
  farmHouse: m("farm-house.5ec399db.png", 2099, 851),
  houseDinner: m("house-dinner.20ec7f83.png", 2100, 730),

  // Footer & CTAs
  dogPigPolaroid: m("dog-pig-polaroid.dc455bf4.png", 845, 670),
  tableSurface: m("table-surface.e1a2098a.png", 2880, 1652),
  tableClockFace: m("table-clock-face.1792fe26.png", 436, 436),
  tableClockHandThin: m("table-clock-hand-thin.4ca96119.png", 66, 150),
  tableClockHandThick: m("table-clock-hand-thick.de295a10.png", 115, 103),
  sketchDanny: m("sketch-danny.04f5b212.png", 533, 486),
  sketchPepper: m("sketch-pepper.4ec5fa85.png", 1579, 1632),
  sketchFish: m("sketch-fish.e23d18d9.png", 287, 178),
  sketchChicken: m("sketch-chicken.7cd681d8.png", 185, 237),
  sketchDuck: m("sketch-duck.df58702f.png", 259, 208),
  sketchPig: m("sketch-pig.c729686a.png", 273, 171),
  sketchRabbit: m("sketch-rabbit.5d7cab49.png", 149, 194),
  sketchGoose: m("sketch-goose.873491da.png", 183, 215),
  sketchTurkey: m("sketch-turkey.bfb1a2a0.png", 219, 232),
  sketchSheep: m("sketch-sheep.26a05d36.png", 221, 235),
  sketchGoat: m("sketch-goat.8c22bce3.png", 230, 232),
  sketchCow: m("sketch-cow.a5c71752.png", 301, 191),

  // Article: Our Planet
  coverOurPlanet: m("cover.7058e884.png", 2912, 1632),
  landscape: m("landscape.4e647a98.png", 2970, 1980),
  sketchEarth: m("sketch-earth.48dd5434.png", 520, 520),
  sketchFire: m("sketch-fire.948d17f6.png", 488, 728),
  sketchBicep: m("sketch-bicep.bb64cdf1.png", 512, 520),
  sketchBathtub: m("sketch-bathtub.cc014ab2.png", 1153, 805),
  sketchSteak: m("sketch-steak.5457a239.png", 501, 382),
  amazonDestruction: m("amazon-destruction.9a67a7ac.png", 3360, 1440),
  greenhouseGases: m("greenhouse-gases.5241f02f.png", 1680, 720),

  // Article: Morality
  coverMorality: m("cover.ee38221e.png", 2912, 1632),
  sketchUsa: m("sketch-usa.1e7ae530.png", 1090, 777),
  portraitGandhi: m("portrait-gandhi.9661b219.png", 400, 300),
  portraitPythagoras: m("portrait-pythagoras.0022a47f.jpg", 2862, 4140),
  portraitJeremyBentham: m("portrait-jeremy-bentham.8fe768ea.jpg", 536, 728),
  portraitLeonardoDaVinci: m("portrait-leonardo-da-vinci.0199461f.png", 1286, 1842),
  portraitRalphWaldoEmerson: m("portrait-ralph-waldo-emerson.5ca06f96.jpg", 1057, 1432),
  portraitMartinLutherKingJr: m("portrait-martin-luther-king-jr.cdf23985.jpg", 992, 1488),

  // Article: Health
  coverHealth: m("cover.f5002771.png", 2912, 1632),
  logoEatRight: m("logo-eat-right.beff70e3.png", 973, 168),
  logoNhsEngland: m("logo-nhs-england.3aeb709a.png", 1177, 912),
  logoBritishNutritionFoundation: m("logo-british-nutrition-foundation.b26716b2.png", 1442, 404),
  logoDaa: m("logo-daa.e458789c.png", 1920, 909),
  logoUsda: m("logo-usda.608e185c.png", 264, 86),
  logoMayoClinic: m("logo-mayo-clinic.0647b140.png", 534, 118),
  logoHeartAndStroke: m("logo-heart-and-stroke.e63bfb97.png", 1134, 361),
  graphicMeat: m("graphic-meat.0c7bff72.png", 1024, 1024),
  graphicMilk: m("graphic-milk.f2cc02fb.png", 1024, 1024),
  graphicVegetables: m("graphic-vegetables.c3c1ae09.png", 1060, 1060),
  graphicSalad: m("graphic-salad.ef68bbe4.png", 2084, 2084),
} as const;
