import React from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { addToCart } from "../utils";

const ProductCard = ({ data }) => {
	const { refreshCart } = useContext(CartContext);

	const handleAddToCart = async () => {
		try {
			const itemData = await addToCart(data.id);
			//frissítjül a context kosarat
			refreshCart();
			console.log(itemData.msg);
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<div className="card h-96 w-60 shadow-sm bg-white">
			<figure className="h-40 p-2">
				<img
					className="h-full w-full object-contain"
					src={data.thumbnail}
					alt={data.title}
					onError={(e) => (e.target.src = "/ImagePlaceholder.png")}
				/>
			</figure>
			<div className="card-body gap-1 p-2">
				<div className="flex items-center justify-between gap-1">
					<h2 className="min-w-0 font-semibold">{data.title}</h2>
					<span className="shrink-0 font-semibold text-fuchsia-600">
						{data.brand}
					</span>
				</div>
				<p className="line-clamp-3">{data.description}</p>
				<div className="flex items-center justify-between">
					<span>
						Price: <strong>{data.price}$</strong>
					</span>
					<span className="font-semibold text-fuchsia-600">
						Rating: {data.rating}
					</span>
				</div>
				<div className="card-actions justify-end">
					<button className="btn btn-primary" onClick={handleAddToCart}>
						Kosárba
					</button>
				</div>
			</div>
		</div>
	);
};

export default ProductCard;
