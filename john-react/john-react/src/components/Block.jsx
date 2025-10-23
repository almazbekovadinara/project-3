import React from "react";

const Block = () => {
	return (
		<div className="block__section">
			<div className="container">
				<div className="block">
					<div className="block__header">
						<h2>Recent posts</h2>
						<a href="/">View all</a>
					</div>
					<div className="block__content">
						<div className="block__content-item">
							<h1>Making a design system from scratch</h1>
							<span>12 Feb 2020</span>
							<span style={{ marginLeft: "10px", marginRight: "10px" }}>|</span>
							<span>Design, Pattern</span>
							<p>
								Amet minim mollit non deserunt ullamco est sit aliqua dolor do
								amet sint. Velit officia consequat duis enim velit mollit.
								Exercitation veniam consequat sunt nostrud amet.
							</p>
						</div>
						<div className="block__content-item">
							<h1>Making a design system from scratch</h1>
							<span>12 Feb 2020</span>
							<span style={{ marginLeft: "10px", marginRight: "10px" }}>|</span>
							<span>Design, Pattern</span>
							<p>
								Amet minim mollit non deserunt ullamco est sit aliqua dolor do
								amet sint. Velit officia consequat duis enim velit mollit.
								Exercitation veniam consequat sunt nostrud amet.
							</p>
							{/* </div> */}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Block;
