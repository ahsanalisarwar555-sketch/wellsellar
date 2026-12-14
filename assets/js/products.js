/**
 * ============================================================================
 * THE CURATED REPORT — PRODUCT CATALOG & EDITORIAL DATA
 * ============================================================================
 * Contains ONLY the 10 curated products across 4 categories:
 * Christmas Lights, Christmas Decor, Beauty, and Kids & Gifts.
 * Zero invented prices, ratings, review counts, or discounts.
 * ============================================================================
 */

window.SITE_CONFIG = {
  brandName: "THE CURATED REPORT",
  tagline: "Seasonal Lighting, Holiday Decor & Gift Guides",
  canonicalOrigin: "https://thecuratedreport.com",
  amazonDisclosureLine: "As an Amazon Associate I earn from qualifying purchases.",
  disclosureShort:
    "As an Amazon Associate I earn from qualifying purchases. Editorial guides are published independently.",
  disclosureFull:
    "As an Amazon Associate I earn from qualifying purchases. Product specifications, features, and buying considerations are compiled independently; verify current availability and details on Amazon.",
  affiliateTagNote: "Opens Amazon in a new tab to view current listing details.",
  contactEmail: "editorial@thecuratedreport.com",
  copyrightYear: "2026"
};

window.CATEGORIES = [
  {
    id: "christmas-lights",
    name: "Christmas Lights",
    shortName: "Christmas Lights",
    icon: "lightbulb",
    image: "assets/images/yeguo-300-led-curtain-lights.jpg",
    imageAlt: "Christmas Lights collection featuring warm curtain string lights and festive window glow",
    pagePath: "categories/christmas-lights.html",
    description:
      "Warm white curtain strands, climbing ladder displays, vintage snow globes, snowflake strings, and versatile indoor-outdoor fairy lighting."
  },
  {
    id: "christmas-decor",
    name: "Christmas Decor",
    shortName: "Christmas Decor",
    icon: "snowflake",
    image: "assets/images/mortime-9ft-led-christmas-garland.jpg",
    imageAlt: "Christmas Decor collection featuring pre-lit holiday garland on a fireplace mantel",
    pagePath: "categories/christmas-decor.html",
    description:
      "Pre-lit garlands with natural accents, lightweight glitter tree toppers, and faceted crystal ornaments for mantels, stairways, and trees."
  },
  {
    id: "beauty",
    name: "Beauty",
    shortName: "Beauty",
    icon: "sparkles",
    image: "assets/images/large-snowflake-christmas-nail-stickers.jpg",
    imageAlt: "Beauty collection featuring 3D snowflake and holiday nail art sticker sheets",
    pagePath: "categories/beauty.html",
    description:
      "Self-adhesive 3D seasonal nail art stickers designed for quick at-home holiday manicures."
  },
  {
    id: "kids-gifts",
    name: "Kids & Gifts",
    shortName: "Kids & Gifts",
    icon: "gift",
    image: "assets/images/monobeach-princess-tent-for-girls.jpg",
    imageAlt: "Kids & Gifts collection featuring a pink princess playhouse tent with warm star lights",
    pagePath: "categories/kids-gifts.html",
    description:
      "Imaginative playhouse tents with star string lights suited for cozy indoor reading corners and outdoor playtime."
  }
];

window.PRODUCTS = [
  {
    slug: "mortime-9ft-led-christmas-garland",
    name: "MorTime 9ft LED Christmas Garland",
    category: "Christmas Decor",
    categoryId: "christmas-decor",
    badge: "Holiday Decor",
    highlightTag: "Pre-Lit 9ft Garland with Timer",
    bestFor: "Fireplace mantels, entry doors & banisters",
    layoutVariant: "classic-editorial",
    datePublished: "2026-12-10",
    featured: true,
    latest: false,
    hero: true,
    image: "assets/images/mortime-9ft-led-christmas-garland.jpg",
    imageAlt: "MorTime 9ft pre-lit LED Christmas garland with pine cones and red berries draped across a stone fireplace mantel",
    affiliateUrl: "https://link.amazon/B0bfADJCB",
    shortIntro:
      "A 9-foot pre-lit holiday garland accented with pine cones and red berries, powered by batteries with a built-in timer for cord-free placement on mantels, doors, and stair railings.",
    verdict:
      "Combines classic pine cone and red berry greenery with battery-powered LED convenience so you can drape mantels or banisters without searching for a nearby wall outlet.",
    detailedDescription: [
      "Draping a fireplace mantel, staircase banister, or front doorway is often complicated by stiff power cords and missing outlets. The MorTime 9ft LED Christmas Garland solves that layout hurdle with a cordless battery pack and an integrated timer, letting the warm LEDs switch on automatically on a daily schedule.",
      "Pre-decorated with pine cones and clusters of red berries along its full nine-foot span, the garland offers visual fullness out of the box while leaving enough branch flexibility to weave in ribbon bows, ornaments, or floral stems to match your room."
    ],
    keyFeatures: [
      "Full 9-foot length sized to span standard fireplace mantels, door frames, and stairways",
      "Pre-lit with integrated LED string lighting for an even evening glow",
      "Accented throughout with rustic pine cones and red berry clusters",
      "Cordless battery-operated power box eliminates visible extension cords",
      "Built-in timer function automates daily on/off lighting cycles"
    ],
    mainBenefits: [
      "Installs cleanly on floating shelves, banisters, and doorways far from wall outlets",
      "Saves prep time with foliage, berries, pine cones, and lights already integrated",
      "Timer operation helps conserve battery life without nightly manual switching"
    ],
    pros: [
      "Generous 9ft span suits wide mantels and double-door frames",
      "Battery operation with timer removes trailing power cords",
      "Classic pine cone and red berry accents fit traditional holiday styling"
    ],
    cons: [
      "Requires fresh batteries stored cleanly behind foliage or mantel decor",
      "Branches need light hand-fluffing after unpacking from the shipping box"
    ],
    specifications: [
      { label: "Length", value: "9 feet" },
      { label: "Accents", value: "Pine cones and red berries" },
      { label: "Lighting", value: "Integrated LED lights" },
      { label: "Power Source", value: "Battery operated" },
      { label: "Timer Function", value: "Included" },
      { label: "Recommended Placement", value: "Mantel, door frame, stairs" }
    ],
    whoShouldConsider:
      "Homeowners and apartment dwellers decorating fireplace mantels, entryways, or staircases where wall outlets are inconvenient or cords would look cluttered.",
    buyingConsiderations:
      "Measure your mantel or banister length beforehand—for a dramatic side drape down a fireplace, consider how much of the 9-foot span will hang vertically versus horizontally, and keep spare batteries ready before the season starts."
  },
  {
    slug: "yeguo-300-led-curtain-lights",
    name: "YEGUO 300 LED Curtain Lights",
    category: "Christmas Lights",
    categoryId: "christmas-lights",
    badge: "Backdrop Lighting",
    highlightTag: "300 LEDs & 8 Remote Modes",
    bestFor: "Picture windows, sheer curtains & wall backdrops",
    layoutVariant: "specs-audience-first",
    datePublished: "2026-12-09",
    featured: true,
    latest: false,
    hero: false,
    image: "assets/images/yeguo-300-led-curtain-lights.jpg",
    imageAlt: "YEGUO 300 LED curtain string lights hanging across a wooden pergola and evening holiday backdrop",
    affiliateUrl: "https://link.amazon/B0aEzR1Ak",
    shortIntro:
      "A dense 300-LED curtain light array featuring a handheld remote control and 8 selectable lighting modes for glowing windows and feature wall backdrops.",
    verdict:
      "Delivers broad vertical coverage with 300 LEDs and convenient remote mode switching for windows, patios, and indoor accent walls.",
    detailedDescription: [
      "Single-strand string lights leave wide dark gaps when hung across tall windows or living room walls. The YEGUO 300 LED Curtain Lights distribute 300 light points across vertical drops to form a continuous luminous curtain suited to sheer drapes, picture windows, or holiday party backdrops.",
      "With the included remote control, you can cycle effortlessly through 8 lighting patterns—ranging from steady warm glow to gentle waves and slow fades—without reaching behind furniture or climbing a step stool to press a controller button."
    ],
    keyFeatures: [
      "300 individual LED bulbs arranged in vertical curtain drops",
      "Included wireless remote control for convenient across-the-room operation",
      "8 built-in lighting modes including steady-on, twinkle, wave, and slow fade",
      "Designed for window treatments, sheer curtains, and wide wall backdrops"
    ],
    mainBenefits: [
      "Creates full vertical light coverage across glass windows and empty wall space",
      "Remote control makes nightly shutoff and mode changes effortless",
      "Flexible light pattern choices adapt from quiet cozy evenings to festive gatherings"
    ],
    pros: [
      "High 300-LED density produces an even, full-coverage curtain glow",
      "Remote control eliminates reaching behind heavy curtains",
      "8 lighting modes suit varied moods and occasions"
    ],
    cons: [
      "Requires careful unclipping strand by strand so vertical drops do not tangle",
      "Needs hooks, clips, or curtain rod rings to support the top horizontal line"
    ],
    specifications: [
      { label: "Total LED Count", value: "300 LEDs" },
      { label: "Light Style", value: "Curtain string lights" },
      { label: "Lighting Modes", value: "8 modes" },
      { label: "Control Type", value: "Remote control included" },
      { label: "Ideal Placement", value: "Windows, curtains, wall backdrops" }
    ],
    whoShouldConsider:
      "Anyone wanting a floor-to-ceiling or full-window wall of light for living rooms, bedrooms, or seasonal backdrop photography.",
    buyingConsiderations:
      "Mount the main horizontal top wire first before untying each vertical drop—keeping the individual strands bundled until hung prevents knots and saves considerable setup time."
  },
  {
    slug: "monobeach-princess-tent-for-girls",
    name: "Monobeach Princess Tent for Girls",
    category: "Kids & Gifts",
    categoryId: "kids-gifts",
    badge: "Gift Pick",
    highlightTag: "Playhouse Tent with Star Lights",
    bestFor: "Bedrooms, playrooms & backyard shade play",
    layoutVariant: "feature-spotlight",
    datePublished: "2026-12-08",
    featured: true,
    latest: false,
    hero: false,
    image: "assets/images/monobeach-princess-tent-for-girls.jpg",
    imageAlt: "Monobeach pink princess playhouse tent illuminated with warm star lights beside plush toys and a small Christmas tree",
    affiliateUrl: "https://link.amazon/B0eWgjYCk",
    shortIntro:
      "A spacious pink princess castle playhouse tent bundled with warm star lights, offering a cozy indoor reading nook and versatile outdoor play space.",
    verdict:
      "Pairs a roomy playhouse footprint with whimsical star string lights, making it a memorable gift centerpiece for playrooms and bedrooms.",
    detailedDescription: [
      "Kids love having a dedicated nook of their own for reading picture books, hosting stuffed-animal tea parties, or quiet afternoon play. The Monobeach Princess Tent creates a pink fabric pavilion tall and wide enough for pillows, blankets, and shared sibling playtime.",
      "Included star string lights drape easily along the canopy trim to give the tent a soft fairy-tale ambiance at dusk, while the lightweight structure moves easily from a bedroom corner to a dry backyard lawn on sunny afternoons."
    ],
    keyFeatures: [
      "Large pink castle-style playhouse silhouette designed for comfortable floor lounging",
      "Includes matching star string lights to illuminate the canopy",
      "Suitable for both indoor bedrooms/playrooms and outdoor backyard setups",
      "Tie-back front curtain panels allow open entry or cozy privacy"
    ],
    mainBenefits: [
      "Encourages screen-free imaginative play and quiet reading routines",
      "Roomy interior fits floor cushions, plush toys, and multiple children",
      "Bundled star lights add instant festive charm without extra purchases"
    ],
    pros: [
      "Spacious interior footprint compared to narrow pop-up tunnels",
      "Includes decorative star lights right in the package",
      "Works indoors year-round and outdoors in calm weather"
    ],
    cons: [
      "Requires clear floor space in a bedroom or living area",
      "Fabric canopy should be brought indoors during rain or heavy wind"
    ],
    specifications: [
      { label: "Product Type", value: "Princess playhouse tent" },
      { label: "Color", value: "Pink" },
      { label: "Included Lighting", value: "Star string lights" },
      { label: "Size Profile", value: "Large playhouse for kids" },
      { label: "Use Environment", value: "Indoor and outdoor" }
    ],
    whoShouldConsider:
      "Parents, grandparents, and holiday shoppers looking for a standout gift that doubles as both a decorative bedroom corner and an everyday imaginative playhouse.",
    buyingConsiderations:
      "Measure your intended playroom corner before assembly, and add a soft padded mat or thick quilt underneath if setting the tent on hardwood or tile floors."
  },
  {
    slug: "toodour-10ft-christmas-ladder-lights",
    name: "Toodour 10ft Christmas Ladder Lights",
    category: "Christmas Lights",
    categoryId: "christmas-lights",
    badge: "Statement Display",
    highlightTag: "10ft Climbing Santa LED Ladder",
    bestFor: "Exterior siding, eaves, porches & tall indoor walls",
    layoutVariant: "tradeoffs-first",
    datePublished: "2026-12-07",
    featured: true,
    latest: false,
    hero: false,
    image: "assets/images/toodour-10ft-christmas-ladder-lights.jpg",
    imageAlt: "Toodour 10ft Christmas ladder lights with a climbing Santa figure hanging down an exterior house wall above a front door",
    affiliateUrl: "https://link.amazon/B0ckEY7Fl",
    shortIntro:
      "A 10-foot vertical lighted rope ladder complete with a climbing Santa figure and warm white LEDs, built for eye-catching indoor walls and outdoor facades.",
    verdict:
      "Brings playful vertical storytelling to eaves, front porches, and tall interior walls with a full 10-foot lighted ladder and Santa centerpiece.",
    detailedDescription: [
      "Standard roofline icicle lights decorate horizontally, leaving tall exterior walls, porch columns, and second-story windows visually bare. The Toodour 10ft Christmas Ladder Lights introduce vertical motion with a glowing 10-foot LED ladder and a detachable climbing Santa figure suspended mid-climb.",
      "Rated for both indoor and outdoor placement, the warm white LED rungs stand out clearly against dark siding, brick chimneys, or tall living-room walls after sundown."
    ],
    keyFeatures: [
      "Tall 10-foot vertical ladder lighting span for dramatic height",
      "Includes attached climbing Santa figure for playful holiday character",
      "Warm white LED bulbs line the vertical rails and horizontal rungs",
      "Engineered for both indoor wall displays and outdoor house facades"
    ],
    mainBenefits: [
      "Fills tall vertical exterior spaces above entry doors, gutters, or balconies",
      "Creates an unmistakable focal point visible from the street",
      "Warm white glow pairs smoothly with existing wreaths and garland lighting"
    ],
    pros: [
      "Unique 10ft climbing Santa silhouette stands out from standard string lights",
      "Works equally well indoors on tall walls or outdoors under eaves",
      "Simple top-hook hanging layout avoids complex roofline clips"
    ],
    cons: [
      "10-foot vertical drop requires high eaves, upper windows, or tall ceilings",
      "Needs a secure upper anchor point so the Santa figure stays steady in breezes"
    ],
    specifications: [
      { label: "Height / Length", value: "10 feet" },
      { label: "Theme Figure", value: "Climbing Santa included" },
      { label: "LED Color", value: "Warm white LEDs" },
      { label: "Placement", value: "Indoor and outdoor walls" }
    ],
    whoShouldConsider:
      "Homeowners with two-story siding, tall front porches, balconies, or vaulted indoor walls who want a playful centerpiece beyond traditional string strands.",
    buyingConsiderations:
      "Check the vertical clearance from your hanging hook to the ground or porch awning so the 10-foot ladder hangs straight without bunching at the bottom."
  },
  {
    slug: "large-snowflake-christmas-nail-stickers",
    name: "Large Snowflake Christmas Nail Stickers",
    category: "Beauty",
    categoryId: "beauty",
    badge: "DIY Nail Art",
    highlightTag: "4 Sheets of 3D Self-Adhesive Decals",
    bestFor: "Quick at-home festive manicures & gift stockings",
    layoutVariant: "benefits-first",
    datePublished: "2026-12-06",
    featured: false,
    latest: true,
    hero: false,
    image: "assets/images/large-snowflake-christmas-nail-stickers.jpg",
    imageAlt: "Four sheets of 3D snowflake, Santa, reindeer elk, and snowman Christmas nail art stickers beside a festive manicure",
    affiliateUrl: "https://link.amazon/B00Jy7vCv",
    shortIntro:
      "Four sheets of 3D self-adhesive holiday nail art decals featuring raised snowflake, snowman, Santa, and elk designs for quick salon-inspired DIY manicures.",
    verdict:
      "Offers tactile 3D holiday motifs across 4 sheets with peel-and-stick convenience—no drying lamps or hand-painting skill needed.",
    detailedDescription: [
      "Hand-painting intricate winter snowflakes or tiny holiday characters takes steady brushwork and considerable time. These Large Snowflake Christmas Nail Stickers deliver crisp 3D embossed motifs on four self-adhesive sheets—mixing delicate snowflakes with cheerful snowmen, Santa faces, and elk accents.",
      "Because each decal has a peel-and-stick backing, you can apply them over bare nails, regular polish, or cured gel base coats in minutes, then seal everything smoothly with a clear top coat."
    ],
    keyFeatures: [
      "Includes 4 full sheets with varied sizes for accent nails or full sets",
      "Raised 3D texture adds depth beyond flat printed nail wraps",
      "Self-adhesive backing peels cleanly with tweezers—no water soaking required",
      "Seasonal variety featuring snowflakes, snowmen, Santa, and elk motifs"
    ],
    mainBenefits: [
      "Achieves detailed holiday nail art in minutes without freehand painting",
      "Four-sheet count covers multiple manicures or shared party prep",
      "Works seamlessly with natural nails, press-ons, acrylics, or gel polish"
    ],
    pros: [
      "Self-adhesive 3D designs apply cleanly with zero water-slide mess",
      "Four sheets provide plenty of motifs for fingers and toes",
      "Compact flat packaging makes an easy holiday stocking stuffer"
    ],
    cons: [
      "Raised 3D edges benefit from a generous clear top coat to prevent snagging",
      "Fine tweezers help lift delicate snowflake points without bending"
    ],
    specifications: [
      { label: "Pack Quantity", value: "4 sheets" },
      { label: "Style", value: "3D self-adhesive nail decals" },
      { label: "Designs Included", value: "Snowflake, snowman, Santa, elk" },
      { label: "Application", value: "Peel-and-stick DIY nail art" }
    ],
    whoShouldConsider:
      "DIY manicure enthusiasts, party hosts, and gift shoppers looking for festive holiday nail details without salon appointments.",
    buyingConsiderations:
      "Ensure base polish is completely dry and oil-free before pressing each sticker flat, and cap the free edge with a glossy or matte top coat for longer wear."
  },
  {
    slug: "glitter-star-christmas-tree-topper",
    name: "Glitter Star Christmas Tree Topper",
    category: "Christmas Decor",
    categoryId: "christmas-decor",
    badge: "Tree Essential",
    highlightTag: "8-Inch Lightweight Gold Glitter Star",
    bestFor: "6ft to 7.5ft indoor Christmas trees",
    layoutVariant: "classic-editorial",
    datePublished: "2026-12-05",
    featured: false,
    latest: true,
    hero: false,
    image: "assets/images/glitter-star-christmas-tree-topper.jpg",
    imageAlt: "8-inch faceted glitter star Christmas tree topper crowning a warmly lit evergreen tree",
    affiliateUrl: "https://link.amazon/B06iXLw83",
    shortIntro:
      "An 8-inch five-point glitter star tree topper with a warm gold finish and featherlight construction engineered to sit upright without bending slender top branches.",
    verdict:
      "Delivers classic five-point holiday sparkle in an easy-to-mount lightweight frame that won't droop the top of your tree.",
    detailedDescription: [
      "Heavy glass or solid metal tree toppers frequently pull the slender center spire of an artificial or fresh evergreen tree sideways. Weighing just enough to stay steady while remaining noticeably light, this 8-inch Glitter Star Christmas Tree Topper holds its five-point posture comfortably at the crown of your tree.",
      "Its dimensional faceted surface and gold glitter coating catch nearby warm white tree lights from multiple angles, brightening the top silhouette without requiring extra batteries or dangling power cords."
    ],
    keyFeatures: [
      "Classic 8-inch five-point star proportion suited to standard home trees",
      "Reflective gold glitter finish catches surrounding tree light",
      "Lightweight construction prevents top-branch leaning or drooping",
      "Conical base slips smoothly over the top center stem"
    ],
    mainBenefits: [
      "Zero cords or batteries needed—shimmers naturally from tree string lights",
      "Light weight works safely on both slender artificial tips and real evergreens",
      "Classic gold hue coordinates effortlessly with red, green, white, or neutral ornaments"
    ],
    pros: [
      "Lightweight build keeps the top tree tip upright",
      "Versatile 8-inch height avoids looking oversized on medium trees",
      "Warm gold glitter pairs well with warm or cool string lights"
    ],
    cons: [
      "Glitter finishes can shed a few loose sparkles during initial unpacking",
      "Unlit design relies on ambient room or tree lights for evening glow"
    ],
    specifications: [
      { label: "Size", value: "8 inches" },
      { label: "Finish", value: "Gold glitter" },
      { label: "Weight Profile", value: "Lightweight" },
      { label: "Placement", value: "Christmas tree top" }
    ],
    whoShouldConsider:
      "Households decorating 5-foot to 8-foot Christmas trees that need a timeless, cord-free gold star topper gentle on slim top branches.",
    buyingConsiderations:
      "Open the topper over a sheet of paper or trash bin before placing it on the tree to catch any loose transit glitter, and fold double top stems together if your tree tip is extra thin."
  },
  {
    slug: "crystal-christmas-ornaments-20pcs",
    name: "Crystal Christmas Ornaments 20pcs",
    category: "Christmas Decor",
    categoryId: "christmas-decor",
    badge: "Tree Set",
    highlightTag: "20 Clear Crystal Snowflake Decorations",
    bestFor: "Christmas trees, garlands & sunlit windows",
    layoutVariant: "specs-audience-first",
    datePublished: "2026-12-04",
    featured: false,
    latest: false,
    hero: false,
    image: "assets/images/crystal-christmas-ornaments-20pcs.jpg",
    imageAlt: "Clear faceted crystal snowflake ornaments hanging from snow-dusted evergreen branches with warm background lights",
    affiliateUrl: "https://link.amazon/B0biujldq",
    shortIntro:
      "A 20-piece collection of clear crystal snowflake hanging ornaments that refract tree lights and winter daylight across evergreen branches.",
    verdict:
      "Adds crisp ice-like sparkle across a full tree or window display with 20 matching clear snowflake pendants.",
    detailedDescription: [
      "Solid-color matte baubles give a Christmas tree visual anchor, while clear faceted ornaments add depth by catching light and letting evergreen needles peek through behind them. This 20-piece Crystal Christmas Ornaments set offers uniform clear snowflake silhouettes ready to scatter across a tree or suspend along a mantel garland.",
      "By placing clear snowflake drops right near LED mini-bulbs, each facet catches warm highlights at night and winter sunlight during the afternoon without clashing with your primary color palette."
    ],
    keyFeatures: [
      "Includes 20 clear crystal snowflake ornaments for cohesive tree coverage",
      "Faceted transparent design catches both indoor tree lights and daylight",
      "Hanging loop format fits tree tips, wreaths, garlands, and window hooks",
      "Neutral clear aesthetic blends with traditional, rustic, or monochrome decor"
    ],
    mainBenefits: [
      "20-piece count covers a medium tree evenly or accents multiple rooms",
      "Clear finish coordinates with any existing ornament colors you own",
      "Lightweight hanging loops distribute smoothly toward outer branch tips"
    ],
    pros: [
      "Generous 20-piece set creates unified visual rhythm across branches",
      "Transparent crystal look reflects warm white and multicolor lights alike",
      "Versatile enough for winter decor well past December"
    ],
    cons: [
      "Clear ornaments look most dramatic when placed directly near light bulbs",
      "Store in divided sleeves or tissue paper so points don't tangle in storage"
    ],
    specifications: [
      { label: "Quantity", value: "20 pieces" },
      { label: "Material Style", value: "Clear crystal appearance" },
      { label: "Motif", value: "Snowflake hanging ornaments" },
      { label: "Use Case", value: "Christmas tree, garland, window hanging" }
    ],
    whoShouldConsider:
      "Decorators building a winter-wonderland, silver-and-white, or classic lit tree palette who want shimmering clear accents rather than opaque plastic balls.",
    buyingConsiderations:
      "Hang these slightly closer to outer branch tips and next to warm LEDs so they spin gently and catch maximum light reflections."
  },
  {
    slug: "snow-globe-pompom-christmas-lights",
    name: "Snow Globe Pompom Christmas Lights",
    category: "Christmas Lights",
    categoryId: "christmas-lights",
    badge: "Cozy Accent",
    highlightTag: "20 LED Vintage Pompom Snow Globes",
    bestFor: "Mantels, bookshelves, bedframes & small trees",
    layoutVariant: "feature-spotlight",
    datePublished: "2026-12-03",
    featured: false,
    latest: true,
    hero: false,
    image: "assets/images/snow-globe-pompom-christmas-lights.jpg",
    imageAlt: "Warm white 20 LED snow globe and vintage knit pompom Christmas string lights draped across a wooden fireplace mantel",
    affiliateUrl: "https://link.amazon/B0cS3LsVN",
    shortIntro:
      "A 20-LED string light strand alternating miniature winter snow globes and soft textured pompoms in a cozy warm white glow with battery timer convenience.",
    verdict:
      "Turns bare string lighting into tactile seasonal art by pairing miniature snow globes and knit pompoms on a cordless timer strand.",
    detailedDescription: [
      "Most string lights fade into the background during daylight hours until they are switched on at night. The Snow Globe Pompom Christmas Lights stay decorative around the clock: miniature clear globes housing tiny winter tree scenes alternate with soft textured pompoms along a warm white 20-LED strand.",
      "Powered by a compact battery pack with an integrated timer, the strand drapes cleanly over a bookshelf, headboard, or evergreen mantel garland without tethering your display to an outlet."
    ],
    keyFeatures: [
      "20 warm white LEDs illuminating miniature snow globe ornaments",
      "Alternating vintage-style soft pompoms add cozy daytime texture",
      "Cordless battery-operated box allows placement anywhere indoors",
      "Built-in timer automates nightly warm illumination"
    ],
    mainBenefits: [
      "Looks charming even when switched off during daytime hours",
      "Soft warm white tone complements wood mantels, greenery, and knit stockings",
      "Automatic timer saves batteries and turns lights on at dusk"
    ],
    pros: [
      "Distinctive alternating snow globe and pompom craftsmanship",
      "Cord-free battery box fits neatly behind mantel decor",
      "Automatic timer simplifies daily seasonal lighting"
    ],
    cons: [
      "20-LED strand is suited to mantels, shelves, and small trees rather than whole exteriors",
      "Ornamented globes benefit from gentle indoor handling and storage"
    ],
    specifications: [
      { label: "LED Count", value: "20 LEDs" },
      { label: "Ornament Style", value: "Vintage pompoms & miniature snow globes" },
      { label: "Light Color", value: "Warm white" },
      { label: "Power Source", value: "Battery operated" },
      { label: "Timer", value: "Built-in timer included" }
    ],
    whoShouldConsider:
      "Anyone styling a cozy fireplace mantel, bedroom shelf, nursery bookcase, or tabletop tree who wants lights that look sculptural in daylight too.",
    buyingConsiderations:
      "Keep the battery case tucked behind books or pine branches for easy access to the timer switch, and use fresh batteries at the start of December."
  },
  {
    slug: "snowflake-string-lights-40-led",
    name: "Snowflake String Lights 40 LED",
    category: "Christmas Lights",
    categoryId: "christmas-lights",
    badge: "Indoor & Outdoor",
    highlightTag: "20ft Waterproof 40 LED Snowflakes",
    bestFor: "Porch railings, wreaths, windows & patios",
    layoutVariant: "tradeoffs-first",
    datePublished: "2026-12-02",
    featured: false,
    latest: true,
    hero: false,
    image: "assets/images/snowflake-string-lights-40-led.jpg",
    imageAlt: "40 LED luminous snowflake string lights draped across pine greenery and dark evening curtains",
    affiliateUrl: "https://link.amazon/B0c4bIGzM",
    shortIntro:
      "A generous 20-foot strand of 40 illuminated LED snowflakes powered by batteries with waterproof construction suited to both indoor rooms and covered outdoor railings.",
    verdict:
      "Combines 20 feet of flexible snowflake coverage with cordless waterproof battery operation for porches, windows, and trees.",
    detailedDescription: [
      "Short 6-foot novelty strands often run out halfway across a porch railing or large living room window. Extending a full 20 feet with 40 glowing snowflake heads, the Snowflake String Lights 40 LED offer enough reach to wrap banisters, frame wide doorways, or spiral neatly around mid-sized trees.",
      "Its waterproof, battery-operated design gives you freedom to hang the strand outdoors on patio rails or indoors around bedroom windows without running extension cords under doors."
    ],
    keyFeatures: [
      "40 illuminated snowflake LEDs spaced across a 20-foot strand",
      "Battery operated for cord-free indoor or outdoor decorating",
      "Waterproof build stands up to damp winter patio or porch air",
      "Flexible clear-style wire blends softly into greenery and curtains"
    ],
    mainBenefits: [
      "20-foot length spans double windows, stair banisters, or patio pergolas",
      "Cordless battery operation enables outdoor placement away from GFCI outlets",
      "Bright crisp snowflake silhouettes add unmistakable winter character"
    ],
    pros: [
      "Long 20ft reach with 40 full snowflake lights",
      "Waterproof construction works indoors and outdoors",
      "Battery power eliminates exterior extension cord clutter"
    ],
    cons: [
      "Battery compartment should still be tucked out of direct standing puddles",
      "40 rigid snowflake shapes take slightly more box space when coiled for storage"
    ],
    specifications: [
      { label: "LED Count", value: "40 LEDs" },
      { label: "Total Length", value: "20 feet" },
      { label: "Design", value: "Snowflake light covers" },
      { label: "Power Source", value: "Battery operated" },
      { label: "Weather Rating", value: "Waterproof (indoor & outdoor)" }
    ],
    whoShouldConsider:
      "Renters and homeowners decorating outdoor balcony railings, porch columns, or wide indoor windows where extension cords are impractical.",
    buyingConsiderations:
      "Plan your hanging hooks along the 20-foot span and tuck the battery pack neatly inside a sheltered spot behind greenery or trim."
  },
  {
    slug: "yayfazy-fairy-lights",
    name: "Yayfazy Fairy Lights",
    category: "Christmas Lights",
    categoryId: "christmas-lights",
    badge: "Everyday Glow",
    highlightTag: "Warm White Multi-Use Fairy Strand",
    bestFor: "Bedrooms, glass jars, parties & Christmas trees",
    layoutVariant: "benefits-first",
    datePublished: "2026-12-01",
    featured: false,
    latest: false,
    hero: false,
    image: "assets/images/yayfazy-fairy-lights.jpg",
    imageAlt: "Yayfazy warm white fairy lights glowing softly along a bedroom headboard, window frame, and small Christmas tree",
    affiliateUrl: "https://link.amazon/B09Ow3Otp",
    shortIntro:
      "Delicate warm white fairy string lights built for year-round ambiance across bedroom headboards, party centerpieces, wreaths, and Christmas trees.",
    verdict:
      "A versatile warm white fairy strand that transitions seamlessly from holiday evergreen trees to everyday bedroom and celebration lighting.",
    detailedDescription: [
      "While themed holiday bulbs get packed away in January, clean warm white fairy lights stay useful twelve months of the year. The Yayfazy Fairy Lights cast a gentle golden glow suited to wrapping bedroom headboards, lining window frames, tucking inside glass hurricane vases, or layering depth onto a Christmas tree.",
      "Lightweight and pliable, the slim strand shapes easily around mirrors, bookshelves, and dinner-party table runners without weighing down delicate branches or curtain rods."
    ],
    keyFeatures: [
      "Soft warm white fairy LEDs designed for inviting ambient light",
      "Flexible lightweight strand weaves effortlessly through trees and wreaths",
      "Multi-occasion styling suited to bedrooms, parties, and Christmas decor",
      "Compact profile hides neatly along frames, shelves, and foliage"
    ],
    mainBenefits: [
      "Remains useful year-round in bedrooms and event centerpieces after the holidays",
      "Warm light color softens evening rooms without harsh glare",
      "Light wire won't pull down sheer curtains or small tabletop trees"
    ],
    pros: [
      "Timeless warm white tone fits holidays, parties, and bedroom decor alike",
      "Slim, easy-to-shape strand wraps cleanly around wreaths and headboards",
      "Pairs smoothly with heavier ornaments, garlands, and curtain drapes"
    ],
    cons: [
      "Slim wire requires careful coiling around cardboard when storing away",
      "Subtle glow works best for ambiance rather than primary task lighting"
    ],
    specifications: [
      { label: "Light Color", value: "Warm white" },
      { label: "Style", value: "Fairy string lights" },
      { label: "Recommended Uses", value: "Bedroom, party, Christmas decor" },
      { label: "Placement", value: "Headboards, windows, trees, centerpieces" }
    ],
    whoShouldConsider:
      "Students, renters, party hosts, and holiday decorators looking for gentle warm white lights that stay out on display well beyond December.",
    buyingConsiderations:
      "Wind the strand onto a small piece of cardboard before storing between events so the slim fairy wire stays completely tangle-free."
  }
];

window.COMPARISON_ROWS = [
  {
    productSlug: "mortime-9ft-led-christmas-garland",
    shortName: "MorTime 9ft LED Garland",
    category: "Christmas Decor",
    keyBenefit: "9ft pre-lit greenery with pine cones, berries & timer",
    bestFor: "Mantels, doors & staircases"
  },
  {
    productSlug: "yeguo-300-led-curtain-lights",
    shortName: "YEGUO 300 LED Curtain",
    category: "Christmas Lights",
    keyBenefit: "300 LEDs with wireless remote & 8 light modes",
    bestFor: "Windows & wall backdrops"
  },
  {
    productSlug: "toodour-10ft-christmas-ladder-lights",
    shortName: "Toodour 10ft Ladder Lights",
    category: "Christmas Lights",
    keyBenefit: "10ft vertical warm white ladder with climbing Santa",
    bestFor: "Exterior walls & tall porches"
  },
  {
    productSlug: "monobeach-princess-tent-for-girls",
    shortName: "Monobeach Princess Tent",
    category: "Kids & Gifts",
    keyBenefit: "Large pink castle playhouse with star lights",
    bestFor: "Playrooms & backyard play"
  }
];

window.EDITORS_PICKS = [
  {
    kicker: "Lighting Guide • Indoor & Outdoor",
    title: "Curtain, Ladder & Snowflake String Lights Compared",
    subtitle: "Choosing between 300-LED window drops, climbing Santa ladders, and 20ft waterproof snowflakes.",
    slug: "yeguo-300-led-curtain-lights"
  },
  {
    kicker: "Decor Guide • Mantel & Tree",
    title: "Coordinating Garlands, Crystal Ornaments & Tree Toppers",
    subtitle: "Pairing a 9ft pre-lit pine cone garland with clear crystal snowflakes and an 8-inch gold star.",
    slug: "mortime-9ft-led-christmas-garland"
  },
  {
    kicker: "Gift Guide • Kids",
    title: "Setting Up a Cozy Kids Reading & Play Tent with Star Lights",
    subtitle: "Space planning and floor layering tips for the Monobeach Princess Tent.",
    slug: "monobeach-princess-tent-for-girls"
  },
  {
    kicker: "Beauty Guide • Seasonal DIY",
    title: "Quick Festive Manicures with 3D Holiday Nail Stickers",
    subtitle: "How peel-and-stick snowflake, Santa, snowman, and elk sheets speed up holiday nail prep.",
    slug: "large-snowflake-christmas-nail-stickers"
  }
];

