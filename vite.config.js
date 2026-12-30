import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
	// Relative paths work for any repository name on GitHub Pages
	base: './',
	server: {
		port: 3000,
		strictPort: true,
	},
	build: {
		chunkSizeWarningLimit: 1600,
		rolldownOptions: {
			output: {
				codeSplitting:
					mode === 'analyze'
						? undefined
						: {
								groups: [
									{
										name: 'babylonjs',
										test: /node_modules\/@babylonjs\/core/,
										// Lazily loaded parts such as WebGPU shaders keep their own chunks
										tags: ['$initial'],
									},
									{
										name: 'lit',
										test: /node_modules\/(?:lit|lit-html|lit-element|@lit)\//,
									},
								],
							},
			},
		},
		// Show detailed chunk information in analyze mode
		reportCompressedSize: mode === 'analyze',
	},
}));
