'use client';

import Image from 'next/image';
import Reveal from '@/components/Reveal';

const goals = [
	{
		title: 'Build a Thriving Freelancing Ecosystem',
		description:
			'Cultivate a global network of top-tier tech professionals.\nFoster a supportive community for freelancers and entrepreneurs.',
	},
	{
		title: 'Expand the Digital Nomad Culture',
		description:
			'Make remote work and freelancing accessible across all income levels.\nEstablish a strong freelancing culture in Sri Lanka and beyond.',
	},
	{
		title: 'Grow Syeta Labs as a Sustainable Workers Cooperative',
		description:
			'Implement a transparent governance model with shared ownership.\nEnsure fair compensation, equitable revenue distribution, and long-term sustainability.',
	},
	{
		title: 'Drive Innovation in Digital Product Engineering',
		description:
			'Develop AI, blockchain, and cloud-driven solutions.\nStrengthen expertise in mobile and web technologies.',
	},
	{
		title: 'Scale Co-Working & Crowdfunding Ecosystems',
		description:
			'Expand co-working spaces across Sri Lanka and internationally.\nBuild a trusted crowdfunding platform to empower startups and innovators.',
	},
];

export default function GoalsSection() {
	return (
		<section id="goals" className="bg-white py-20">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<h2
					className="text-3xl md:text-4xl font-bold text-center mb-16"
					style={{
						background: 'linear-gradient(to right, #000000 20%, #05CC42 80%)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
					}}
				>
					Our Goals
				</h2>

				<div className="flex justify-center">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 w-full max-w-5xl">
						{goals.map((goal, index) => (
							<Reveal key={index} delay={index * 0.1}>
								<div
									className="bg-gray-50 rounded-xl p-6 transition duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer h-full"
									style={{
										boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
										transition: 'all 300ms ease-in-out',
									}}
									onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)'}
									onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)'}
								>
									<h3
										className="text-lg font-semibold mb-3"
										style={{ color: '#244853' }}
									>
										{goal.title}
									</h3>
									<p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
										{goal.description}
									</p>
								</div>
							</Reveal>
						))}
						<Reveal className="hidden lg:flex justify-center lg:col-start-3 lg:row-start-2 motion-safe:animate-[spin_8s_linear_infinite]">
							<Image
								src="/assets/goal.svg"
								alt="Goals"
								width={200}
								height={200}
							/>
						</Reveal>
					</div>
				</div>
			</div>
		</section>
	);
}
