import React from "react";
import { Link } from "react-router";

const CategCard = ({ data }) => {
	return (
		<Link to={`/products/${data.id}`}>
			<div className="card image-full h-64 shadow-sm">
				<figure>
					<img
						className="w-full h-full object-cover"
						src={data.thumbnail}
						alt={data.name}
						onError={(e) => (e.target.src = "/ImagePlaceholder.png")}
					/>
				</figure>
				<div className="card-body justify-end">
					<h2 className="card-title text-3xl text-fuchsia-500 uppercase">
						{data.name}
					</h2>
					<div className="card-actions justify-end">
						<button className="btn border-fuchsia-200 bg-fuchsia-100 text-black hover:bg-fuchsia-200">
							Termékek megtekintése →
						</button>
					</div>
				</div>
			</div>
		</Link>
	);
};

export default CategCard;
