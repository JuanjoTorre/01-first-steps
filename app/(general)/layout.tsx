// LAYOUT QUE AFECTA A LA CARPETA (GENERAL)
//El nombre de la carpeta va entre parentesis para que no aparezca en el path
import { Navbar } from "@/components";

export default function GeneralLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<Navbar />
			<main className="flex flex-col items-center p-24">
				<span className="text-lg">Hola Mundo</span>

				{children}
			</main>
		</>
	);
}
