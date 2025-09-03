const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isValidEmail = (email: string) => {
  return EMAIL_REGEX.test(email)
}

export const isValidPassword = (password: string) => {
  return password.length >= 8
}

export const isValidProfileUrl = (url: string) => {
  try {
    const newUrl = new URL(url)

    return newUrl.protocol === 'http:' || newUrl.protocol === 'https:'
  } catch {
    return false
  }
}
