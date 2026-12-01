import axios from "axios";

const baseURL = "http://localhost:8000/";

export const getCategs = async () => {
	try {
		const response = await axios.get(baseURL + "categories");
		return response.data;
	} catch (error) {
		console.log(error);
	}
};

export const getProducts = async (categId = "", searchText) => {
	try {
		const query = searchText?.trim() ?? "";
		const url = categId
			? `${baseURL}products/${categId}`
			: query
				? `${baseURL}products/search/${encodeURIComponent(query)}`
				: `${baseURL}products`;
		const response = await axios.get(url);

		return response.data;
	} catch (error) {
		console.log(error);
	}
};

export const getCart = async () => {
	try {
		const response = await axios.get(baseURL + "cart");

		return response.data;
	} catch (error) {
		console.log(error);
	}
};

export const addToCart = async (prodId, qty=1) => {
	try {
		const newItem = { prodId, qty };
		const response = await axios.post(baseURL + "cart", newItem);
		return response.data;
	} catch (error) {
		console.log(error);
	}
};
