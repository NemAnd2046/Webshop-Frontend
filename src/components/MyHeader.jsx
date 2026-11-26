import React from "react";
import { NavLink } from "react-router";
import { FaShoppingCart } from "react-icons/fa";

const MyHeader = () => {
	const navLinkClass = ({ isActive }) =>
		`${isActive ? "text-fuchsia-500" : ""} flex items-center font-bold`;
	return (
		<header className="flex bg-white p-4 items-center justify-between">
			<NavLink
				className={({ isActive }) => `${navLinkClass({ isActive })} text-2xl`}
				to="/"
			>
				Webshop
			</NavLink>
			<div className="flex gap-4">
				<NavLink className={navLinkClass} to="/products">
					Termékek
				</NavLink>
				<NavLink className={navLinkClass} to="/cart">
					<FaShoppingCart />
				</NavLink>
			</div>
		</header>
	);
};

export default MyHeader;
