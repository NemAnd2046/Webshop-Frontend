import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { getCart } from "../utils";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
	const [cartItems, setCartItems] = useState([]);

	const refreshCart = () => {
		getCart().then(setCartItems);
	};

	useEffect(() => {
		refreshCart();
	}, []);

	const cartCount = cartItems.reduce((sum, item) => (sum += item.quantity), 0);

	return (
		<CartContext.Provider
			value={{ cartItems, setCartItems, cartCount, refreshCart }}
		>
			{children}
		</CartContext.Provider>
	);
};
