/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: '.5rem',
                sm: '2rem',
                lg: '5rem',
                xl: '8rem',
                '2xl': '12rem',
            },
        },
        extend: {
            colors: {},
            animation: {
                'floating': 'floating 3s ease-in-out infinite',
                'heartbeat': 'heartbeat 1.5s ease-in-out',
            },
            keyframes: {
                'floating': {
                    '0%': {transform: 'translateY(0)'},
                    '50%': {transform: 'translateY(-10px)'},
                    '100%': {transform: 'translateY(0)'},
                },
                'heartbeat': {
                    '0%, 100%': {transform: 'scale(1)'},
                    '25%': {transform: 'scale(1.1)'},
                    '50%': {transform: 'scale(0.9)'},
                    '75%': {transform: 'scale(1.1)'},
                },
            },
            backgroundImage: {
                'bg1': 'url("/images/motor-mechanical.jpg")'
            }
        },
    },
    plugins: [],
}
