'use client';

import Image from 'next/image';
import Reveal from '@/components/Reveal';

export default function VisionMissionSection() {
	return (
		<section id="vision-mission" className="bg-white py-20">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<h2
					className="text-3xl md:text-4xl font-bold text-center mb-16 drop-shadow-md"
					style={{
						background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
					}}
				>
					Vision & Mission
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
					{/* Vision Card */}
					<Reveal>
						<div
							className="bg-white rounded-2xl p-8 md:p-10 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:bg-green-50"
							style={{
								border: '2px solid rgba(5, 204, 66, 0.1)',
							}}
							onMouseEnter={(e) => {
								e.currentTarget.style.borderColor = 'rgba(5, 204, 66, 0.5)';
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.borderColor = 'rgba(5, 204, 66, 0.1)';
							}}
						>
							<div className="flex items-center gap-4 mb-6">
								<div 
									className="w-16 h-16 rounded-full flex items-center justify-center"
									style={{ backgroundColor: 'rgba(5, 204, 66, 0.1)' }}
								>
									<svg 
										className="w-8 h-8" 
										style={{ color: '#05CC42' }}
										fill="none" 
										stroke="currentColor" 
										viewBox="0 0 24 24"
									>
										<path 
											strokeLinecap="round" 
											strokeLinejoin="round" 
											strokeWidth={2} 
											d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
										/>
										<path 
											strokeLinecap="round" 
											strokeLinejoin="round" 
											strokeWidth={2} 
											d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" 
										/>
									</svg>
								</div>
								<h3 
									className="text-2xl md:text-3xl font-bold"
									style={{ color: '#244853' }}
								>
									Our Vision
								</h3>
							</div>
							<p className="text-gray-700 text-lg leading-relaxed">
								To be the pivotal bridge between people and the digital world, 
	                            fostering innovation and accessibility for a high-quality digital lifestyle.
	
							</p>
						</div>
					</Reveal>

					{/* Mission Card */}
					<Reveal delay={0.4}>
						<div
							className="bg-white rounded-2xl p-8 md:p-10 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:bg-gray-50"
							style={{
								border: '2px solid rgba(36, 72, 83, 0.1)',
							}}
							onMouseEnter={(e) => {
								e.currentTarget.style.borderColor = 'rgba(36, 72, 83, 0.5)';
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.borderColor = 'rgba(36, 72, 83, 0.1)';
							}}
						>
							<div className="flex items-center gap-4 mb-6">
								<div 
									className="w-16 h-16 rounded-full flex items-center justify-center"
									style={{ backgroundColor: 'rgba(36, 72, 83, 0.1)' }}
								>
									<svg 
										className="w-8 h-8" 
										style={{ color: '#244853' }}
										fill="none" 
										stroke="currentColor" 
										viewBox="0 0 24 24"
									>
										<path 
											strokeLinecap="round" 
											strokeLinejoin="round" 
											strokeWidth={2} 
											d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" 
										/>
									</svg>
								</div>
								<h3 
									className="text-2xl md:text-3xl font-bold"
									style={{ color: '#244853' }}
								>
									Our Mission
								</h3>
							</div>
							<p className="text-gray-700 text-lg leading-relaxed">
								To deliver cutting-edge digital solutions and services through freelancing, 
	                            remote teams, and consulting — empowering businesses and individuals worldwide with high-quality, 
	                            innovative, and scalable technology.
	
							</p>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
