import React from "react";
import image1 from "./../assets/fb.svg";
import image2 from "./../assets/insta.svg";
import image3 from "./../assets/Group.svg";
import image4 from "./../assets/Linkedin.svg";

const Footer = () => {
	return (
		<div className="container footer">
			<div className="footer">
        <div className="footer__img">
				<img src={image1} alt="" />
				<img src={image2} alt="" />
				<img src={image3} alt="" />
				<img src={image4} alt="" />
			</div>
			<p>Copyright ©2020 All rights reserved </p>
      </div>
		</div>
	);
};

export default Footer;
