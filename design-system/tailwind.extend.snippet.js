module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        primary600: 'var(--primary-600)',
        accent: 'var(--accent)',
        muted: 'var(--muted)',
        surface: 'var(--surface)',
        bg: 'var(--bg)',
        text: 'var(--text)',
        outline: 'var(--outline)',
        success: 'var(--success)',
        danger: 'var(--danger)',
        border: 'var(--border)'
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        heading: ['var(--font-heading)']
      },
      backgroundImage: {
        'hair-grad': 'var(--hair-grad-1)',
        'brand-cta': 'var(--brand-cta)',
        'accent-soft': 'var(--accent-soft)'
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '20px'
      },
      boxShadow: {
        DEFAULT: 'var(--shadow)'
      },
      spacing: {
        0: '4px',
        1: '8px',
        2: '12px',
        3: '16px',
        4: '20px',
        5: '24px',
        6: '32px'
      }
    }
  }
};
