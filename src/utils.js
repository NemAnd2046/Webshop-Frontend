import axios from "axios";

const baseURL = "http://localhost:8000/";

export const getCategs = async () => {
	try {
		const response = await axios.get(baseURL + "categories");
		return response.data;
	} catch (error) {
		console.log(error);
		throw error;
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

export const addToCart = async (prodId, qty = 1) => {
	try {
		const newItem = { prodId, qty };
		const response = await axios.post(baseURL + "cart", newItem);
		return response.data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const changeCartAmount = async (prodId, qty) => {
	try {
		const response = await axios.patch(baseURL + `cart/${prodId}`, { qty });
		return response.data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const deleteCartItem = async (prodId) => {
	try {
		const response = await axios.delete(baseURL + `cart/${prodId}`);
		return response.data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const deleteCart = async () => {
	try {
		const response = await axios.delete(baseURL + `cart`);
		return response.data;
	} catch (error) {
		console.log(error);
		throw error;
	}
};

export const getCartTotal = async () => {
	try {
		const response = await axios.get(baseURL + `cart/total`);
		const total = response.data.totalPrice;
		return total.toFixed(2);
	} catch (error) {
		console.log(error);
	}
};
