export const APP_ROUTES = {
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
  },
  WORKSPACE: '/workspace',
  PROJECT: '/project/:id',
  BOARD: '/board/:id',
} as const;
