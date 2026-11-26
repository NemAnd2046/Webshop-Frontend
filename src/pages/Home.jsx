import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { getCategs } from "../utils";
import CategCard from "../components/CategCard";

const Home = () => {
	const [categs, setCategs] = useState([]);

	useEffect(() => {
		getCategs().then(setCategs);
	}, []);

	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 p-2">
			{categs.map((obj) => (
				<CategCard data={obj} key={obj.id} />
			))}
		</div>
	);
};

export default Home;
