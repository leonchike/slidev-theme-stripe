import { defineConfig } from 'unocss'

export default defineConfig({
  shortcuts: {
    // Override Slidev's default bg-main (bg-white dark:bg-[#121212])
    // so #slide-content uses the Stripe theme's light blue-gray background
    'bg-main': 'bg-[#f6f9fc] dark:bg-[#0a2540]',
  },
})
