export const resolveRoute = (pathname) => {
  const routes = [
    { pattern: /^\/$/, screen: 'home' },
    { pattern: /^\/login\/?$/, screen: 'login' },
    { pattern: /^\/character\/create\/?$/, screen: 'character' },
    { pattern: /^\/home\/?$/, screen: 'home' },
    { pattern: /^\/world-map\/?$/, screen: 'map' },
    { pattern: /^\/story\/([^/]+)\/([^/]+)\/?$/, screen: 'story' },
    { pattern: /^\/battle\/([^/]+)\/?$/, screen: 'battle' },
    { pattern: /^\/arena\/?$/, screen: 'arena' },
    { pattern: /^\/shop\/?$/, screen: 'shop' },
    { pattern: /^\/profile\/?$/, screen: 'profile' },
  ]

  for (const route of routes) {
    const match = pathname.match(route.pattern)
    if (match) return { screen: route.screen, params: match.slice(1) }
  }
  return { screen: 'not-found', params: [] }
}
