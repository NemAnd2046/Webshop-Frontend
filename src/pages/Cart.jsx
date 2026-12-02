import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router";
import {
	changeCartAmount,
	deleteCart,
	deleteCartItem,
	getCartTotal,
} from "../utils";
import { useEffect } from "react";
import { useState } from "react";
import { MyMessage } from "../components/MyMessage";

const Cart = () => {
	const { cartItems, refreshCart } = useContext(CartContext);
	const [cartTotal, setCartTotal] = useState(0);
	const [message, setMessage] = useState("");
	const [error, setError] = useState(false);

	const navigate = useNavigate();

	const handleChangeCartAmount = async (item, amount) => {
		try {
			await changeCartAmount(item.id, amount);
			refreshCart();
			setMessage(
				item.quantity + amount <= 0 ? "Sikeres törlés!" : "Sikeres módosítás!",
			);
			setError(false);
		} catch (error) {
			setMessage(error.response?.data?.msg || "Hiba történt a módosításkor!");
			setError(true);
		}
	};

	const handleDeleteCartItem = async (itemId) => {
		try {
			await deleteCartItem(itemId);
			refreshCart();
			setMessage("Sikeres törlés!");
			setError(false);
		} catch (error) {
			setMessage(error.response?.data?.msg || "Hiba történt a törléskor!");
			setError(true);
		}
	};

	const handlePay = async () => {
		try {
			await deleteCart();
			refreshCart();
			setMessage("Sikeres törlés!");
			setError(false);
		} catch (error) {
			setMessage(error.response?.data?.msg || "Hiba történt a törléskor!");
			setError(true);
		}
	};

	useEffect(() => {
		getCartTotal().then(setCartTotal);
	}, [cartItems]);

	return (
		<div>
			<h1 className="text-center text-2xl">Kosár</h1>
			<div className="bg-white rounded-md flex flex-col p-4">
				<ul>
					{cartItems &&
						cartItems.map((obj) => (
							<li
								className="flex flex-col space-y-3 py-6 text-left sm:flex-row sm:space-x-5 sm:space-y-0"
								key={obj.id}
							>
								<div className="shrink-0">
									<img
										className="h-24 w-24 max-w-full rounded-lg object-cover"
										src={obj.thumbnail}
										alt={obj.title}
									/>
								</div>

								<div className="relative flex flex-1 flex-col justify-between">
									<div className="sm:col-gap-5 sm:grid sm:grid-cols-2">
										<div className="pr-8 sm:pr-5">
											<p className="text-base font-semibold text-gray-900">
												{obj.title}
											</p>
											<p className="mx-0 mt-1 mb-0 text-sm text-gray-400">
												{obj.brand}
											</p>
										</div>

										<div className="mt-4 flex items-end justify-between sm:mt-0 sm:items-start sm:justify-end">
											<p className="shrink-0 w-20 text-base font-semibold text-gray-900 sm:order-2 sm:ml-8 sm:text-right">
												${obj.price}
											</p>

											<div className="sm:order-1">
												<div className="mx-auto flex h-8 items-stretch text-gray-600">
													<button
														className="flex items-center justify-center rounded-l-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
														onClick={() => handleChangeCartAmount(obj, -1)}
													>
														-
													</button>
													<div className="flex w-full items-center justify-center bg-gray-100 px-4 text-xs uppercase transition">
														{obj.quantity}
													</div>
													<button
														className="flex items-center justify-center rounded-r-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
														onClick={() => handleChangeCartAmount(obj, 1)}
													>
														+
													</button>
												</div>
											</div>
										</div>
									</div>

									<div className="absolute top-0 right-0 flex sm:bottom-0 sm:top-auto">
										<button
											type="button"
											className="flex rounded p-2 text-center text-gray-500 transition-all duration-200 ease-in-out focus:shadow hover:text-gray-900"
											onClick={() => handleDeleteCartItem(obj.id)}
										>
											<svg
												className="h-5 w-5"
												xmlns="http://www.w3.org/2000/svg"
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="2"
													d="M6 18L18 6M6 6l12 12"
													className=""
												></path>
											</svg>
										</button>
									</div>
								</div>
							</li>
						))}
				</ul>

				<p className="flex justify-end pb-2 text-xl">
					{cartTotal > 0 ? `Total: ${cartTotal}` : "A kosár üres"}
				</p>

				<div className="pt-4 pb-4 max-w-50">
					<MyMessage message={message} error={error} setMessage={setMessage} />
				</div>
				<div className="flex flex-col gap-2 min-[420px]:flex-row">
					<button
						className="group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ease-in-out focus:shadow hover:bg-gray-800"
						onClick={() => navigate("/products")}
					>
						Vásárlás tovább
					</button>
					{cartTotal > 0 && (
						<button
							className="group inline-flex w-full items-center justify-center rounded-md bg-gray-900 px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ease-in-out focus:shadow hover:bg-gray-800"
							onClick={() => handlePay()}
						>
							Fizetés
						</button>
					)}
				</div>
			</div>
		</div>
	);
};

export default Cart;
