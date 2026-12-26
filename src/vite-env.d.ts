/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />
declare module 'virtual:content-index' {
  const index: Record<string, string[]>
  export default index
}
