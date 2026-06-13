const fetchMedusaData = async (endpoint) => {
  const baseUrl =
    process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
  const response = await fetch(`${baseUrl}${endpoint}`)
  const data = await response.json()
  return data
}

module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://localhost:8000",
  generateRobotsTxt: true, // Generate robots.txt file
  exclude: ["/checkout", "/account/*"],
  outDir: "./public/in",
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: "*",
        disallow: ["/checkout", "/account/*"],
      },
    ],
  },
  additionalPaths: async (config) => {
    // Fetch products from Medusa
    const products = await fetchMedusaData("/store/products")
    const categories = await fetchMedusaData("/store/collections")

    // Generate product paths
    const productPaths = products.products.map((product) => ({
      loc: `/product/${product.handle}`,
      lastmod: product.updated_at || new Date().toISOString(),
    }))

    // Generate category paths
    const categoryPaths = categories.collections.map((category) => ({
      loc: `/collections/${category.handle}`,
      lastmod: category.updated_at || new Date().toISOString(),
    }))

    // Combine all paths
    return [
      { loc: "/", lastmod: new Date().toISOString() },
      { loc: "/store", lastmod: new Date().toISOString() },
      { loc: "/contact-us", lastmod: new Date().toISOString() },
      { loc: "/terms", lastmod: new Date().toISOString() },
      ...productPaths,
      ...categoryPaths,
    ]
  },
}
