import React from "react";
import John from "../assets/Ellipse 1.svg";

const Profile = () => {
	return (
		<section className="container">
			<div className="profile">
				<div className="profile__left">
					<h1>
						Hi, I am John, <br />
						Creative Technologist
					</h1>
					<p>
						Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
						<br />
						sint. Velit officia consequat duis enim velit mollit. Exercitation
						veniam <br /> consequat sunt nostrud amet.
					</p>
					<div>
						<button>Download Resume</button>
					</div>
				</div>
				<div className="profile__right">
					<img src={John} alt="" />
				</div>
			</div>
		</section>
	);
};

export default Profile;
