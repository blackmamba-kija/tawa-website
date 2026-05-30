import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            colors: {
                'tawa-green': '#2e4a30',
                'tawa-green-light': '#3d6140',
                'tawa-gold': '#d4af37',
                'tawa-gold-light': '#e5c05e',
                'tawa-earth': '#594436',
                'tawa-cream': '#f4f4f0',
                'tawa-slate': '#4a5568',
            },
            fontFamily: {
                'sans': ['Inter', 'sans-serif', ...defaultTheme.fontFamily.sans],
                'display': ['Outfit', 'sans-serif'],
            },
        },
    },

    plugins: [forms],
};
