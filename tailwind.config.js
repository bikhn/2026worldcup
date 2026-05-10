/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'worldcup': {
                    'gold': '#FFD700',
                    'silver': '#C0C0C0',
                    'bronze': '#CD7F32',
                    'primary': '#1E3A8A',
                    'secondary': '#DC2626',
                }
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                glow: {
                    '0%': { boxShadow: '0 0 5px #FFD700, 0 0 10px #FFD700' },
                    '100%': { boxShadow: '0 0 20px #FFD700, 0 0 30px #FFD700' },
                }
            }
        },
    },
    plugins: [],
}