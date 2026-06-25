// MODULO QUE DIBUJA EL NAVBAR DE LA APLICACION

import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";
import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
	{ path: "/about", text: "About" },
	{ path: "/pricing", text: "Pricing" },
	{ path: "/contact", text: "Contact" },
];
export const Navbar = () => {
	return (
		<nav className="flex bg-blue-800 text-white bg-opacity-30 p-2 m-2">
			<Link href={"/"} className="flex items-center">
				<span>
					<HomeIcon size={16} className="ml-2" />
				</span>
			</Link>
			<div className="flex flex-1"></div>
			{navItems.map((navItem) => (
				<ActiveLink key={navItem.path} {...navItem} />
			))}
		</nav>
	);
};
