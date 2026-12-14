export interface User {
  id: string;
  email: string;
}

export async function login(email: string): Promise<User> {
  // Placeholder for your auth API call
  return { id: "1", email };
}

export async function logout(): Promise<void> {
  // Placeholder for your logout logic
}
