import React from 'react'
import './Image.css'

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1579546929662-711aa81148cf?auto=format&fit=crop&w=1350&q=80'

export default function Image({ title = 'Anata Place, Sawai Madhopur', imageUrl = DEFAULT_IMAGE }) {
	return (
		<div className="hero" style={{ backgroundImage: `url(${imageUrl})` }}>
			<div className="hero-overlay">
				<h1>{title}</h1>
				<p>Beautiful spot in Sawai Madhopur — replace imageUrl to customize</p>
			</div>
		</div>
	)
}
