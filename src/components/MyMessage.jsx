import { useEffect } from "react";

export const MyMessage = ({ message, error, setMessage }) => {
	useEffect(() => {
		if (!message) return;

		const timer = setTimeout(() => {
			setMessage("");
		}, 3000);

		return () => clearTimeout(timer);
	}, [message]);

	if (!message) return null;

	return (
		<div className={`alert ${error ? "alert-error" : "alert-success"}`}>
			<span>{message}</span>
		</div>
	);
};
