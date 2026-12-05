import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://shihonomin.github.io',
  base: '/',
  trailingSlash: 'always',
  // 스타일을 HTML 안에 넣음: 배포 뒤 브라우저가 저장해 둔 옛 HTML이 지워진 옛 CSS 파일을 찾다가 화면이 깨지는 일을 막음
  build: { inlineStylesheets: 'always' },
});
