# TWIST CLUB

موقع نادي TWIST (React + Vite + Tailwind + Framer Motion).

## تشغيل محلي
```bash
npm install
npm run dev        # تطوير
npm run build      # بناء → مجلد dist
```

## الرفع على GitHub
ارفع الملفات دي **بس** (من غير `node_modules` ولا `dist`):
`src/ public/ index.html package.json package-lock.json *.config.* tsconfig*.json .gitignore .github/`

بعد الرفع: Settings → Pages → Source = **GitHub Actions**.
أي push على `main` هيبني الموقع وينشره أوتوماتيك.
