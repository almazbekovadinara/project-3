import React from "react";
import img1 from "./../assets/Rectangle 30.svg";
import img2 from "./../assets/Rectangle 2.svg";
import img3 from "./../assets/Rectangle 3.svg";
const Cards = () => {
	return (
		<section className="container">
			<h3>Featured works</h3>
			<div>
				<div className="box">
					<div className="box__img">
						<img src={img1} alt="" />
					</div>
					<div className="box__text">
						<h2>Designing Dashboards</h2>
						<div>
							<button>2020</button>
							<span style={{ marginLeft: "20px" }}>Dashboard</span>
							<p>
								Amet minim mollit non deserunt ullamco est sit aliqua dolor do
								amet sint. Velit officia consequat duis enim velit mollit.
								Exercitation veniam consequat sunt nostrud amet.
							</p>
						</div>
					</div>
				</div>
				<hr style={{ marginTop: "10px" }} />

				<div className="box">
					<div className="box__img">
						<img src={img2} alt="" />
					</div>
					<div className="box__text">
						<h2>Vibrant Portraits of 2020</h2>
						<div>
							<button>2018</button>
							<span style={{ marginLeft: "20px" }}>Illustration</span>
							<p>
								Amet minim mollit non deserunt ullamco est sit aliqua dolor do
								amet sint. Velit officia consequat duis enim velit mollit.
								Exercitation veniam consequat sunt nostrud amet.
							</p>
						</div>
					</div>
				</div>
				<hr style={{ marginTop: "10px" }} />
				<div className="box">
					<div className="box__img">
						<img src={img3} alt="" />
					</div>
					<div className="box__text">
						<h2>36 Days of Malayalam type</h2>
						<div>
							<button>2018</button>
							<span style={{ marginLeft: "20px" }}>Typography</span>
							<p>
								Amet minim mollit non deserunt ullamco est sit aliqua dolor do
								amet sint. Velit officia consequat duis enim velit mollit.
								Exercitation veniam consequat sunt nostrud amet.
							</p>
						</div>
					</div>
				</div>
				<hr style={{ marginTop: "10px" }} />
			</div>
		</section>
	);
};

export default Cards;
