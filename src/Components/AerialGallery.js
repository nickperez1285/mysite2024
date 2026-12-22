import React from "react";

const imageNumbers = [21, 4, 7, 9, 10, 12, 14, 15, 16, 17, 18, 19, 2, 26, 27, 28, 29, 31, 39, 40, 43, 44, 45, 46];
const photos = imageNumbers.map((n) => {
	const padded = String(n).padStart(2, "0");
	return `/images/aerial/aerial-${padded}.jpg`;
});

function AerialGallery() {
	return (
		<section id="aerial" className="aerial-gallery">
			<h1>Aerial Portfolio</h1>
			<div className="aerial-video-container">
				<video width="800" height="450" controls style={{ display: "block", margin: "0 auto 48px" }}>
					<source src="/movies/sunset_with_music.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>
			</div>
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
