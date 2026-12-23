import React, { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 4500;

const Slideshow = ({ slides = [] }) => {
	const trackRef = useRef(null);
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(false);
	const count = slides.length;

	const goTo = useCallback(
		(i) => {
			const track = trackRef.current;
			if (!track || !count) return;
			const next = (i + count) % count;
			track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
			setIndex(next);
		},
		[count]
	);

	const onScroll = () => {
		const track = trackRef.current;
		if (!track) return;
		const i = Math.round(track.scrollLeft / track.clientWidth);
		if (i !== index) setIndex(i);
	};

	useEffect(() => {
		const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (paused || reduceMotion || count < 2) return undefined;
		const id = setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
		return () => clearTimeout(id);
	}, [index, paused, count, goTo]);

	if (!count) return null;

	return (
		<div
			className="hero-carousel"
			role="region"
			aria-roledescription="carousel"
			aria-label="Hackathon wins"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
			onTouchStart={() => setPaused(true)}
			onFocus={() => setPaused(true)}
			onBlur={() => setPaused(false)}
		>
			<div className="hero-carousel-track" ref={trackRef} onScroll={onScroll}>
				{slides.map((s, i) => (
					<figure
						className="hero-carousel-slide"
						key={s.title}
						aria-hidden={i !== index}
						aria-label={`${i + 1} of ${count}`}
					>
						<img src={"/" + s.image.replace(/^\//, "")} alt={s.title} loading={i === 0 ? "eager" : "lazy"} draggable="false" />
					</figure>
				))}
			</div>

			<button type="button" className="hero-carousel-arrow prev" aria-label="Previous slide" onClick={() => goTo(index - 1)}>
				&#8249;
			</button>
			<button type="button" className="hero-carousel-arrow next" aria-label="Next slide" onClick={() => goTo(index + 1)}>
				&#8250;
			</button>

			<div className="hero-carousel-dots">
				{slides.map((s, i) => (
					<button
						type="button"
						key={s.title}
						className={i === index ? "active" : ""}
						aria-label={`Go to slide ${i + 1}`}
						aria-current={i === index}
						onClick={() => goTo(i)}
					/>
				))}
			</div>
		</div>
	);
};

export default Slideshow;
