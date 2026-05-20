export function ingestSsoFromUrl(): void {
  try {
    const params = new URLSearchParams(window.location.search)
    const token = params.get('token')
    if (token) {
      localStorage.setItem('auth_token', token)
      window.dispatchEvent(new Event('auth:changed'))
      const url = new URL(window.location.href)
      url.search = ''
      window.history.replaceState({}, document.title, url.toString())
    }
  } catch {
    /* no-op */
  }
}
