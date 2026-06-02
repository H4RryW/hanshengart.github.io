import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/hanshengart.github.io/', // ⚠️ 注意：这里替换成你新建的 GitHub 仓库名称，前后都要有斜杠！
});
