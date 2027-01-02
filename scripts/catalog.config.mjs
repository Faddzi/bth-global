// Maps the client's photo folders (D:\bth global) to site categories.
// File and folder names are the product names. `fix` corrects obvious
// spelling only; products are never renamed. Add a photo to a folder and
// re-run `npm run images` to add it to the site.

export const categories = [
  {
    slug: "apparel",
    name: "Apparel",
    cover: "stock-products/covers/apparel.jpg",
    groups: [
      { slug: "t-shirts", name: "T-shirts", dir: "stock-products/apparel/t-shirts" },
      { slug: "shirts", name: "Shirts", dir: "stock-products/apparel/shirts" },
      { slug: "mens-innerwear", name: "Men's innerwear", dir: "stock-products/apparel/mens-innerwear" },
      { slug: "womens-innerwear", name: "Women's innerwear", dir: "stock-products/apparel/womens-innerwear" },
      { slug: "socks", name: "Socks", dir: "stock-products/apparel/socks" },
      { slug: "gym-wear", name: "Gym wear", dir: "stock-products/apparel/gym-wear" },
      { slug: "loungewear", name: "Loungewear", dir: "stock-products/apparel/loungewear" },
    ],
  },
  {
    slug: "fabrics",
    name: "Fabrics",
    cover: "stock-products/covers/fabrics.jpg",
    fabric: true,
    groups: [
      { slug: "knitted", name: "Knitted", dir: "stock-products/fabrics/knitted" },
      { slug: "woven", name: "Woven", dir: "stock-products/fabrics/woven" },
    ],
  },
  {
    slug: "belts",
    name: "Belts",
    cover: "refined/covers/belts.jpg",
    // Cleaned-up photos (background replaced, labels and maker's stamps removed); see docs/LOG.md.
    groups: [
      { slug: "italian-reversible", name: "Italian reversible belts", dir: "refined/belts/italian-reversible" },
      { slug: "formal", name: "Formal leather belts", dir: "refined/belts/formal" },
      { slug: "casual", name: "Casual leather belts", dir: "refined/belts/casual" },
      { slug: "womens", name: "Women's belts", dir: "refined/belts/womens" },
      { slug: "non-leather", name: "Non-leather belts", dir: "refined/belts/non-leather" },
    ],
  },
  {
    slug: "leather-goods",
    name: "Bags & leather goods",
    cover: "refined/covers/leather-goods.jpg",
    groups: [
      { slug: "bags", name: "Bags", dir: "refined/leather-goods/bags" },
      { slug: "wallets", name: "Men's wallets", dir: "refined/leather-goods/wallets" },
      { slug: "womens-wallets", name: "Women's wallets", dir: "refined/leather-goods/womens-wallets" },
      { slug: "jackets", name: "Jackets", dir: "refined/leather-goods/jackets" },
    ],
  },
  {
    slug: "corporate-gifting",
    name: "Corporate gifting",
    cover: "stock-products/covers/corporate-gifting.jpg",
    groups: [
      { slug: "promotional", name: "Promotional products", dir: "stock-products/corporate-gifting/promotional" },
    ],
  },
  {
    slug: "trims-labels",
    name: "Trims & labels",
    cover: "refined/covers/trims-labels.jpg",
    groups: [{ slug: "trims-labels", name: "Trims & labels", dir: "refined/trims-labels/trims-labels" }],
  },
  {
    slug: "ceramics",
    name: "Ceramics",
    cover: "refined/covers/ceramics.jpg",
    // Bathroom ceramics from the supplier catalogue the client sent (logo removed, by the client's choice); see docs/LOG.md.
    groups: [
      { slug: "one-piece-closets", name: "One-piece western toilets", dir: "refined/ceramics/one-piece-closets" },
      { slug: "wall-hung-closets", name: "Wall-hung western toilets", dir: "refined/ceramics/wall-hung-closets" },
      { slug: "water-closets", name: "Floor-mounted toilets", dir: "refined/ceramics/water-closets" },
      { slug: "urinals-pans", name: "Urinals & Indian pans", dir: "refined/ceramics/urinals-pans" },
      { slug: "designer-closets", name: "Designer toilets", dir: "refined/ceramics/designer-closets" },
      { slug: "table-top-basins", name: "Table-top basins", dir: "refined/ceramics/table-top-basins" },
      { slug: "counter-basins", name: "Counter basins", dir: "refined/ceramics/counter-basins" },
      { slug: "one-piece-basins", name: "One-piece basins", dir: "refined/ceramics/one-piece-basins" },
      { slug: "pedestal-basins", name: "Pedestal basins", dir: "refined/ceramics/pedestal-basins" },
      { slug: "wall-hung-basins", name: "Wall-hung basins", dir: "refined/ceramics/wall-hung-basins" },
      { slug: "salon-basins", name: "Salon hair wash basins", dir: "refined/ceramics/salon-basins" },
      { slug: "designer-table-top-basins", name: "Designer table-top basins", dir: "refined/ceramics/designer-table-top-basins" },
      { slug: "designer-one-piece-basins", name: "Designer one-piece basins", dir: "refined/ceramics/designer-one-piece-basins" },
      { slug: "designer-pedestal-basins", name: "Designer pedestal basins", dir: "refined/ceramics/designer-pedestal-basins" },
    ],
  },
  { slug: "paints", name: "Paints", cover: "stock-products/covers/paints.jpg", groups: [] },
];

// Spelling fixes keyed by the file name without extension (lower case).
export const fix = {
  goza: "Giza",
  pollycotton: "Polycotton",
  strips: "Stripes",
  stipes: "Stripes",
  "casual sicks": "Casual Socks",
  bottus: "Buttons",
  money: "Wallet",
  pu: "PU",
  "gym tank top": "Gym Tank Top",
  "poly cotton based underwear": "Poly Cotton Based Underwear",
  "dry-fit- polycot": "Dry-Fit Polycot",
  "prints (2)": "Prints",
  "gym tshirt": "Gym T-shirt",
  "lounge tshirt": "Lounge T-shirt",
  "cm furnishing": "CM Furnishing",
  "cm knitted": "CM Knitted",
  "cm woven": "CM Woven",
  "promo idholder": "Promo ID Holder",
};

// Files left out, with the reason (see docs/LOG.md).
export const skip = {
  "home page/belts/trims & labels/images.jpg": "225px with a generic file name; too small to use",
};

// Hidden for now: the original photos carried another company's brand name (Samsonite, Crocodile),
// which was edited out. Files are kept; delete a line here and re-run `npm run images` to restore.
export const hidden = {
  "refined/leather-goods/bags/Leather Backpack__1.jpg": "Samsonite logo in the original photo",
  "refined/leather-goods/bags/Leather Backpacks__1.jpg": "Crocodile logo in the original photo",
  "refined/leather-goods/bags/Black Leather Laptop Bag__1.jpg": "Crocodile logo in the original photo",
  "refined/leather-goods/bags/Grey Leather Laptop Bag__1.jpg": "Crocodile logo in the original photo",
  "refined/leather-goods/bags/Leather Messenger Bags__1.jpg": "Crocodile logo in the original photo",
};
