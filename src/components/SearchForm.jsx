import React from "react";
import { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchForm = ({ initialValue = "", onSearch }) => {
	const [query, setQuery] = useState(initialValue);
	const hasQuery = query.trim().length > 0;

	const handleSubmit = (event) => {
		event.preventDefault();
		onSearch(query.trim());
	};

	const handleClear = () => {
		setQuery("");
		onSearch("");
	};

	return (
		<form
			className="mx-auto mb-5 flex w-full max-w-100 items-center gap-2"
			onSubmit={handleSubmit}
			role="search"
		>
			<div className="relative min-w-0 flex-1">
				<input
					aria-label="Search by name or brand"
					className="input input-bordered w-full bg-white pl-2 pr-8 shadow-sm"
					onChange={(event) => setQuery(event.target.value)}
					placeholder="Search by name or brand"
					type="text"
					value={query}
				/>
				<button
					title="Keresés"
					aria-label="Search"
					className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-black hover:text-fuchsia-600"
					type="submit"
				>
					<FaSearch aria-hidden="true" />
				</button>
			</div>
			{hasQuery && (
				<button
					title="Keresés törlése"
					aria-label="Clear search"
					className="shrink-0 cursor-pointer p-2 text-black hover:text-fuchsia-600"
					onClick={handleClear}
					type="button"
				>
					<FaTimes aria-hidden="true" />
				</button>
			)}
		</form>
	);
};

export default SearchForm;
