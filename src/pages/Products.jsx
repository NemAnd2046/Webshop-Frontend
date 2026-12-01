import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router";
import { getProducts } from "../utils";
import ProductCard from "../components/ProductCard";
import SearchForm from "../components/SearchForm";

const Products = () => {
	const [products, setProducts] = useState([]);
	const { categId, searchText: routeSearchText } = useParams();
	const [searchText, setSearchText] = useState(routeSearchText ?? "");

	useEffect(() => {
		getProducts(categId, searchText).then((result) => {
			setProducts(Array.isArray(result) ? result : []);
		});
	}, [categId, searchText]);

	return (
		<div className="min-h-screen bg-slate-200 px-4 py-8">
			{products && products[0] && categId ? (
				<div>
					<h1 className="mb-3 text-center text-xl">
						<strong className="uppercase">
							{products.length > 0 && products[0].category_name}
						</strong>
						<span> kategória termékei</span>
					</h1>
				</div>
			) : (
				<div>
					<h1 className="mb-3 text-center text-2xl">Összes termék</h1>
					<SearchForm initialValue={searchText} onSearch={setSearchText} />
				</div>
			)}
			<div className="flex flex-wrap justify-center gap-2">
				{products.length == 0 ? (
					<p className="text-red-700">Nincs találat...</p>
				) : (
					products.map((p) => <ProductCard data={p} key={p.id} />)
				)}
			</div>
		</div>
	);
};

export default Products;
