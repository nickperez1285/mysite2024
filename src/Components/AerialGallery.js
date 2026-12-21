import React from "react";

const imageNumbers = [4, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 26, 27, 28, 29, 31, 39, 40, 43, 44];
const photos = imageNumbers.map((n) => {
	const padded = String(n).padStart(2, "0");
	return `/images/aerial/aerial-${padded}.jpg`;
});

function AerialGallery() {
	return (
		<section id="aerial" className="aerial-gallery">
			<h1>Aerial Photography</h1>
			<div className="aerial-grid">
				{photos.map(function (src, i) {
					return (
						<a key={src} href={src} target="_blank" rel="noopener noreferrer">
							<img src={src} alt={"Aerial photo " + (i + 1)} loading="lazy" />
						</a>
					);
				})}
			</div>
		</section>
	);
}

export default AerialGallery;
