module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  generateIndexSitemap: false,
  generateRobotsTxt: true, // (optional)
  sitemapSize: 1000,
  exclude: ['/sitemap-0.xml'],
};
