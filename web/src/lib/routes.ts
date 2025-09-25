export const ROLE_HOME: Record<string, string> = {
  ADMIN: '/admin',
  TEACHER: '/teacher',
  STUDENT: '/',
} as const;

export const getPostLoginRoute = (role?: string) =>
  ROLE_HOME[role as keyof typeof ROLE_HOME] ?? '/';