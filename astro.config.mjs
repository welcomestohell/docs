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
				{
					label: "Guides",
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: "Getting Started", slug: "getting-started" },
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
