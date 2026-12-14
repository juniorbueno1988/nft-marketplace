
export interface User {
  id: string
  name: string
  email: string
  password: string
  wallet: string
  bio: string
}

const USERS_STORAGE_KEY = 'nft-marketplace-users'
const CURRENT_USER_KEY = 'nft-marketplace-current-user'

function notifyAuthChange(): void {
  window.dispatchEvent(new Event('auth-change'))
}

function getUsers(): User[] {
  try {
    const storedUsers = localStorage.getItem(USERS_STORAGE_KEY)

    if (!storedUsers) return []

    return JSON.parse(storedUsers) as User[]
  } catch {
    return []
  }
}

function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export function registerUser(
  name: string,
  email: string,
  password: string,
): boolean {
  const users = getUsers()

  const emailExists = users.some(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  )

  if (emailExists) return false

  const newUser: User = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    wallet: '',
    bio: '',
  }

  saveUsers([...users, newUser])
  localStorage.setItem(CURRENT_USER_KEY, newUser.id)

  notifyAuthChange()

  return true
}

export function loginUser(email: string, password: string): boolean {
  const users = getUsers()

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password,
  )

  if (!user) return false

  localStorage.setItem(CURRENT_USER_KEY, user.id)

  notifyAuthChange()

  return true
}

export function getCurrentUser(): User | null {
  const currentUserId = localStorage.getItem(CURRENT_USER_KEY)

  if (!currentUserId) return null

  const users = getUsers()

  return users.find((user) => user.id === currentUserId) ?? null
}

export function updateCurrentUser(
  updatedData: Partial<Pick<User, 'name' | 'email' | 'wallet' | 'bio'>>,
): boolean {
  const currentUser = getCurrentUser()

  if (!currentUser) return false

  const users = getUsers()

  const emailExists = users.some(
    (user) =>
      user.id !== currentUser.id &&
      user.email.toLowerCase() === updatedData.email?.toLowerCase(),
  )

  if (emailExists) return false

  const updatedUser = { ...currentUser, ...updatedData }

  const updatedUsers = users.map((user) =>
    user.id === currentUser.id ? updatedUser : user,
  )

  saveUsers(updatedUsers)

  return true
}

export function logoutUser(): void {
  localStorage.removeItem(CURRENT_USER_KEY)

  notifyAuthChange()
}
