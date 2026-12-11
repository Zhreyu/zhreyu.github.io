declare const __BUILD__: { hash: string; date: string };

declare module '*.md' {
  const html: string;
  export default html;
}
