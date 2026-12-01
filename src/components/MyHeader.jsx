import React from "react";
import { NavLink } from "react-router";
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const MyHeader = () => {
	const { cartCount } = useContext(CartContext);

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
					<div className="indicator">
						{cartCount > 0 && (
							<span className="indicator-item badge badge-secondary badge-sm px-1">
								{cartCount}
							</span>
						)}
						<FaShoppingCart className="text-xl" />
					</div>
				</NavLink>
			</div>
		</header>
	);
};

export default MyHeader;
