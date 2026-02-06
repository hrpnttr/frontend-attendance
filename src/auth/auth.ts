export type UserRole = 'EMPLOYEE' | 'HRD';

export type AuthUser = {
  id: number;
  email: string;
  role: UserRole;
};

export function saveAuth(token: string, user: AuthUser) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

export function getUser(): AuthUser | null {
  const raw = localStorage.getItem('user');
  return raw ? (JSON.parse(raw) as AuthUser) : null;
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}
