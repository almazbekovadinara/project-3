import "./App.scss";
import Block from "./components/Block";
import Cards from "./components/Cards";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Profile from "./components/Profile";

function App() {
	return (
		<>
			<Header />
			<Profile />
			<Block />
			<Cards />
			<Footer/>
		</>
	);
}

export default App;
