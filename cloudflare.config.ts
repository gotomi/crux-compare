import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "crux-compare",
		compatibilityDate: "2026-10-01",
		compatibilityFlags: ["nodejs_compat"],
		observability: {
			enabled: true,
		},
		env: {
			PSIKUS: bindings.secret(),
		},
	},
});
