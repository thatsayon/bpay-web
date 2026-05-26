import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX({
	// customize the config file path
	// configPath: "source.config.ts",
});

const nextConfig = {
	reactStrictMode: true,
};

export default withMDX(nextConfig);