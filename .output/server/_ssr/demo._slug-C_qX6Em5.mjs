import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/demo._slug-C_qX6Em5.js
var seo = (title, description) => ({ meta: [
	{ title },
	{
		name: "description",
		content: description
	},
	{
		property: "og:title",
		content: title
	},
	{
		property: "og:description",
		content: description
	},
	{
		property: "og:type",
		content: "website"
	},
	{
		name: "twitter:card",
		content: "summary_large_image"
	}
] });
var $$splitComponentImporter = () => import("./demo._slug-D2ioCof5.mjs");
var Route = createFileRoute("/demo/$slug")({
	head: () => seo("Live Preview Demo — Vektora Digital", "Pratinjau interaktif demo website buatan Vektora Digital dalam mode desktop, tablet, dan mobile."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { seo as n, Route as t };
