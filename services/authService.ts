
// Mock user database
const mockUser = {
  username: 'admin',
  password: 'password',
};

export const authService = {
  login: async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    return new Promise(resolve => {
      setTimeout(() => {
        if (username === mockUser.username && password === mockUser.password) {
          localStorage.setItem('trendloom_user', JSON.stringify({ username }));
          resolve({ success: true, message: 'Login successful!' });
        } else {
          resolve({ success: false, message: 'Invalid username or password.' });
        }
      }, 500);
    });
  },

  logout: (): void => {
    localStorage.removeItem('trendloom_user');
  },

  getCurrentUser: (): { username: string } | null => {
    const userStr = localStorage.getItem('trendloom_user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (e) {
        return null;
      }
    }
    return null;
  },
};
