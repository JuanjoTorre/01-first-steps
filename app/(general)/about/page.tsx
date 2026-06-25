// PAGINA PRINCIPAL DE LA RUTA ABOUT
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "About",
	description: "SEO Description",
	keywords: ["About Page", "Juanjo", "infomacion"],
};
export default function AboutPage() {
	return (
		<>
			<span className="text-7xl">About Page</span>
		</>
	);
}
