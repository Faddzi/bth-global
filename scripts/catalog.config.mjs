// Maps the client's photo folders (D:\bth global) to site categories.
// File and folder names are the product names. `fix` corrects obvious
// spelling only; products are never renamed. Add a photo to a folder and
// re-run `npm run images` to add it to the site.

export const categories = [
  {
    slug: "apparel",
    name: "Apparel",
    cover: "home page/apparel.jpg",
    groups: [
      { slug: "t-shirts", name: "T-shirts", dir: "refined/apparel/t-shirts" },
      { slug: "shirts", name: "Shirts", dir: "refined/apparel/shirts" },
      { slug: "mens-innerwear", name: "Men's innerwear", dir: "refined/apparel/mens-innerwear" },
      { slug: "womens-innerwear", name: "Women's innerwear", dir: "refined/apparel/womens-innerwear" },
      { slug: "socks", name: "Socks", dir: "refined/apparel/socks" },
      { slug: "gym-wear", name: "Gym wear", dir: "refined/apparel/gym-wear" },
      { slug: "loungewear", name: "Loungewear", dir: "refined/apparel/loungewear" },
    ],
  },
  {
    slug: "fabrics",
    name: "Fabrics",
    cover: "home page/fabrics.jpg",
    fabric: true,
    groups: [
      { slug: "knitted", name: "Knitted", dir: "refined/fabrics/knitted" },
      { slug: "woven", name: "Woven", dir: "refined/fabrics/woven" },
    ],
  },
  {
    slug: "belts",
    name: "Belts",
    cover: "refined/belts/italian-reversible/Alaska__1.jpg",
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
    cover: "refined/leather-goods/bags/Tan Leather Laptop Bag__1.jpg",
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
    cover: "home page/corp gift.jpg",
    groups: [
      { slug: "gifting", name: "Corporate gifting", dir: "refined/corporate-gifting/gifting" },
      { slug: "promotional", name: "Promotional products", dir: "refined/corporate-gifting/promotional" },
    ],
  },
  {
    slug: "trims-labels",
    name: "Trims & labels",
    cover: "refined/trims-labels/trims-labels/Leather Trims__1.jpg",
    groups: [{ slug: "trims-labels", name: "Trims & labels", dir: "refined/trims-labels/trims-labels" }],
  },
  { slug: "ceramics", name: "Ceramics", cover: "home page/ceramics.jpg", groups: [] },
  { slug: "paints", name: "Paints", cover: "home page/paints.jpg", groups: [] },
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
