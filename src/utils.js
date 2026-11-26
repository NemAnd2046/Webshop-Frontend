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

export const getProducts = async (categId = "") => {
	try {
		const url = categId
			? `${baseURL}products/${categId}`
			: `${baseURL}products`;
		const response = await axios.get(url);
		return response.data;
	} catch (error) {
		console.log(error);
	}
};
