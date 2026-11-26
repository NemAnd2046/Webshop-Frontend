import React from "react";
import MyHeader from "./MyHeader";
import { Outlet } from "react-router";

const Layout = () => {
	return (
		<div className="min-h-screen max-w-7xl mx-auto">
			<MyHeader />
			<main>
				<Outlet />
			</main>
		</div>
	);
};

export default Layout;
