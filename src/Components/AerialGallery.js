import React from "react";

const COUNT = 45;
const photos = Array.from({ length: COUNT }, (_, i) => {
	const n = String(i + 1).padStart(2, "0");
	return `/images/aerial/aerial-${n}.jpg`;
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
