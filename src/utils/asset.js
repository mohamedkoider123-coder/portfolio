// Resolves a public/ asset against Vite's base path, so the build works
// both at a domain root and under a sub-path such as /portfolio/.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
