import React from "react"
import { Button } from "@/components/ui/button"

const CTASection = () => {
	return (
		<section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-blue-600 relative overflow-hidden">
			{/* Background Elements */}
			<div className="absolute inset-0">
				{/* Animated Mesh Pattern */}
				<div className="absolute top-0 left-0 w-full h-full opacity-10">
					<svg className="w-full h-full" viewBox="0 0 1200 800">
						<defs>
							<linearGradient
								id="meshGradient"
								x1="0%"
								y1="0%"
								x2="100%"
								y2="100%">
								<stop
									offset="0%"
									stopColor="#60a5fa"
									stopOpacity="0.4"
								/>
								<stop
									offset="50%"
									stopColor="#a855f7"
									stopOpacity="0.3"
								/>
								<stop
									offset="100%"
									stopColor="#ffffff"
									stopOpacity="0.2"
								/>
							</linearGradient>
						</defs>
						{/* Mesh Network Lines */}
						<g
							stroke="url(#meshGradient)"
							strokeWidth="1"
							fill="none">
							<line
								x1="100"
								y1="100"
								x2="300"
								y2="200"
								className="animate-pulse"
							/>
							<line
								x1="300"
								y1="200"
								x2="500"
								y2="150"
								className="animate-pulse delay-300"
							/>
							<line
								x1="500"
								y1="150"
								x2="700"
								y2="250"
								className="animate-pulse delay-600"
							/>
							<line
								x1="700"
								y1="250"
								x2="900"
								y2="200"
								className="animate-pulse delay-900"
							/>
							<line
								x1="200"
								y1="400"
								x2="400"
								y2="350"
								className="animate-pulse delay-1200"
							/>
							<line
								x1="400"
								y1="350"
								x2="600"
								y2="400"
								className="animate-pulse delay-1500"
							/>
							<line
								x1="600"
								y1="400"
								x2="800"
								y2="350"
								className="animate-pulse delay-1800"
							/>
							<line
								x1="100"
								y1="600"
								x2="300"
								y2="550"
								className="animate-pulse delay-2100"
							/>
							<line
								x1="300"
								y1="550"
								x2="500"
								y2="600"
								className="animate-pulse delay-2400"
							/>
							<line
								x1="500"
								y1="600"
								x2="700"
								y2="550"
								className="animate-pulse delay-2700"
							/>
						</g>
						{/* Network Nodes */}
						<g fill="url(#meshGradient)">
							<circle
								cx="100"
								cy="100"
								r="4"
								className="animate-pulse"
							/>
							<circle
								cx="300"
								cy="200"
								r="4"
								className="animate-pulse delay-300"
							/>
							<circle
								cx="500"
								cy="150"
								r="4"
								className="animate-pulse delay-600"
							/>
							<circle
								cx="700"
								cy="250"
								r="4"
								className="animate-pulse delay-900"
							/>
							<circle
								cx="900"
								cy="200"
								r="4"
								className="animate-pulse delay-1200"
							/>
							<circle
								cx="200"
								cy="400"
								r="4"
								className="animate-pulse delay-1500"
							/>
							<circle
								cx="400"
								cy="350"
								r="4"
								className="animate-pulse delay-1800"
							/>
							<circle
								cx="600"
								cy="400"
								r="4"
								className="animate-pulse delay-2100"
							/>
							<circle
								cx="800"
								cy="350"
								r="4"
								className="animate-pulse delay-2400"
							/>
						</g>
					</svg>
				</div>

				{/* Gradient Overlays */}
				<div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
				<div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl"></div>
			</div>

			<div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
				{/* Content */}
				<div className="space-y-8">
					{/* Badge */}
					<div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-400/30 shadow-lg">
						<div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
						<span className="text-sm font-medium text-white">
							Join the Revolution
						</span>
					</div>

					{/* Headline */}
					<div className="space-y-6">
						<h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
							Ready to Connect
							<br />
							<span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
								Beyond Limits?
							</span>
						</h2>

						<p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
							Join thousands who've already discovered the freedom
							of truly private, resilient communication. Download
							HopLink today.
						</p>
					</div>

					{/* CTA Buttons */}
					<div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
						<Button
							size="lg"
							className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 min-w-[200px]">
							<svg
								className="mr-3 w-6 h-6"
								fill="currentColor"
								viewBox="0 0 24 24">
								<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
							</svg>
							Download for Android
						</Button>
						<Button
							size="lg"
							className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 min-w-[200px]">
							<svg
								className="mr-3 w-6 h-6"
								fill="currentColor"
								viewBox="0 0 24 24">
								<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
							</svg>
							Download for iOS
						</Button>
					</div>

					{/* Stats */}
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-16 border-t border-blue-400/20">
						<div className="text-center">
							<div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent mb-2">
								50K+
							</div>
							<div className="text-gray-400">Active Users</div>
						</div>
						<div className="text-center">
							<div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent mb-2">
								99.9%
							</div>
							<div className="text-gray-400">Uptime</div>
						</div>
						<div className="text-center">
							<div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-2">
								4.9★
							</div>
							<div className="text-gray-400">
								App Store Rating
							</div>
						</div>
					</div>

					{/* Footer Note */}
					<div className="pt-8">
						<p className="text-sm text-gray-400">
							Available on iOS 14+ and Android 8+. Free to
							download and use.
						</p>
					</div>
				</div>
			</div>
		</section>
	)
}

export default CTASection
