export type UserProfile = {
  fullName: string;
  studentId: string;
  className: string;
  email: string;
  phone: string;
  bio: string;
  password: string;
  avatar: string;
  role: "admin" | "user";
};

const USER_KEY = "student-portal-user";
const SESSION_KEY = "student-portal-session";

export function getStoredUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const storedUser = window.localStorage.getItem(USER_KEY);
  return storedUser ? ({ ...JSON.parse(storedUser), role: "admin" } as UserProfile) : null;
}

export function saveUser(user: UserProfile) {
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function isSignedIn() {
  return typeof window !== "undefined" && window.localStorage.getItem(SESSION_KEY) === "true";
}

export function signIn() {
  window.localStorage.setItem(SESSION_KEY, "true");
}

export function signOut() {
  window.localStorage.removeItem(SESSION_KEY);
}