import alpinejs from "@astrojs/alpinejs";
import netlify from "@astrojs/netlify";
import { defineConfig, envField } from "astro/config";

// https://astro.build/config
export default defineConfig({
	integrations: [alpinejs()],
	output: "server",
	adapter: netlify(),
	env: {
		schema: {
			NEO4J_URI: envField.string({ context: "server", access: "secret" }),
			NEO4J_USERNAME: envField.string({
				context: "server",
				access: "public",
			}),
			NEO4J_PASSWORD: envField.string({
				context: "server",
				access: "secret",
			}),
			POSTGRES_URL: envField.string({
				context: "server",
				access: "public",
			}),
		},
	},
});
