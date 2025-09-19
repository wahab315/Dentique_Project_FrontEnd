/** @type {import('next').NextConfig} */
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const fs = require("fs");
const path = require("path");
class CleanupCssPlugin {
  apply(compiler) {
    compiler.hooks.done.tap("CleanupCssPlugin", (stats) => {
      const cssDir = path.join(__dirname, ".next/static/css");
      const files = fs.readdirSync(cssDir);

      files.forEach((file) => {
        if (
          file.endsWith(".css") &&
          !["styles.css", "globals.css"].includes(file)
        ) {
          fs.unlinkSync(path.join(cssDir, file));
        }
      });
    });
  }
}

const nextConfig = {
  output: "export",
  reactStrictMode: true,
  swcMinify: true,
  images: { unoptimized: true },
  webpack(config, { dev, isServer }) {
    if (!dev && !isServer) {
      // Modify CSS rules to use MiniCssExtractPlugin
      config.module.rules.forEach((rule) => {
        if (rule.test && rule.test.toString().includes(".css")) {
          rule.use = [
            MiniCssExtractPlugin.loader,
            {
              loader: "css-loader",
              options: {
                importLoaders: 1,
              },
            },
          ];
        }
      });

      // Add MiniCssExtractPlugin to plugins
      config.plugins.push(
        new MiniCssExtractPlugin({
          filename: "static/css/[name].css",
          chunkFilename: "static/css/[name].css",
        })
      );

      // Add custom plugin to clean up unwanted CSS files
      config.plugins.push(new CleanupCssPlugin());

      // Ensure all CSS files are included in the split chunks
      config.optimization.splitChunks = {
        cacheGroups: {
          styles: {
            name(module, chunks, cacheGroupKey) {
              const moduleFileName = module
                .identifier()
                .split("/")
                .reduceRight((item) => item);
              // const allChunksNames = chunks.map((item) => item.name).join('-');
              return `styles`;
            },
            test: /\.css$/,
            chunks: "all",
            enforce: true,
          },
        },
      };

      // Modify the output filenames for JS files as well
      config.output.filename = "static/js/[name].js";
      config.output.chunkFilename = "static/js/[name].js";
    }

    return config;
  },
};

module.exports = nextConfig;
