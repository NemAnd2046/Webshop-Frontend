import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router";
import { getProducts } from "../utils";

const Products = () => {
	const [products, setProducts] = useState([]);
	const { categId } = useParams();

	console.log(categId, products);

	useEffect(() => {
		getProducts(categId).then(setProducts);
	}, []);

	return (
		<div>Kategória: {products.length > 0 && products[0].category_name}</div>
	);
};

export default Products;
