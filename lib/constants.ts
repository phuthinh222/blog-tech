export const SITE_NAME = "Zero Technology"

export const SITE_URL = "https://www.zerotech-lab.site"

// Bật link affiliate Amazon Associates (tracking ID US: AMAZON_WEB_TAG trong
// env). false = ẩn nút mua, bảng "Where to buy", thanh mua dính đáy, hộp công
// bố affiliate trong bài và câu disclosure Amazon ở footer.
export const AFFILIATE_LINKS_ENABLED = true

export const CONTACT_EMAIL = "tetdecor85@gmail.com"

// `key` là khoá trong namespace "Nav" của messages/*.json.
export const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/guides", key: "guides" },
  { href: "/categories", key: "categories" },
  { href: "/about", key: "about" },
] as const
