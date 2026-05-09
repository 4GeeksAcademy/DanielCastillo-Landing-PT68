import React from "react";

import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import CardList from "./CardList";

const Home = () => {
	return (
		<>
			<Navbar />
			<Jumbotron />	
			<CardList />	
		</>
	);
};

export default Home;