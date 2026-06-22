// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	site: "https://docs.welcomestohell.com",
	integrations: [
		starlight({
			title: "Tower Kit",
			tableOfContents: false,
			components: {
				Header: "./src/components/Header.astro",
			},
			favicon: "./src/assets/brand/favicon.ico",
			logo: {
				src: "./src/assets/brand/wth-logo-1x.png",
				alt: "Welcome To Hell",
			},
			customCss: ["./src/styles/global.css"],
			social: [
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/welcomestohell/towerkit",
				},
			],
			sidebar: [
				{ label: "Get Started", slug: "get-started" },
				{
					label: "Learn",
					items: [
						{ label: "Luau Tutorial", slug: "learn/luau-tutorial" },
						{
							label: "Your Own Mechanics",
							slug: "learn/your-own-mechanics",
						},
					],
				},
				{
					label: "Reference",
					items: [{ autogenerate: { directory: "reference" } }],
				},
			],
		}),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
