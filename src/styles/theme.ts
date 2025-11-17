export const theme = {
    colors: {
      // Paleta Principal
      primary: '#4A90E2', // Soft Blue
      primaryDark: '#1F3A93', // Dark Blue
      background: '#F2F4F7', // Light Gray
      success: '#6EE7B7', // Mint Green
      warning: '#FDE047', // Soft Yellow
      
      // Complementares
      white: '#FFFFFF',
      text: '#1F3A93',
      textSecondary: '#64748B',
      card: '#FFFFFF',
      border: '#E2E8F0',
      
      // Moods
      moodHappy: '#FDE047',
      moodCalm: '#4A90E2',
      moodSad: '#94A3B8',
      moodAnxious: '#F59E0B',
      moodTired: '#6B7280',
      moodEnergetic: '#6EE7B7',
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 24,
      xl: 32,
      xxl: 48,
    },
    borderRadius: {
      sm: 8,
      md: 12,
      lg: 16,
      xl: 24,
      full: 9999,
    },
    typography: {
      h1: {
        fontSize: 32,
        fontWeight: '700' as const,
        color: '#1F3A93',
      },
      h2: {
        fontSize: 24,
        fontWeight: '600' as const,
        color: '#1F3A93',
      },
      h3: {
        fontSize: 18,
        fontWeight: '600' as const,
        color: '#1F3A93',
      },
      body: {
        fontSize: 16,
        fontWeight: '400' as const,
        color: '#1F3A93',
      },
      caption: {
        fontSize: 14,
        fontWeight: '400' as const,
        color: '#64748B',
      },
      small: {
        fontSize: 12,
        fontWeight: '400' as const,
        color: '#64748B',
      },
    },
    shadows: {
      sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      },
      md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      },
    },
  };