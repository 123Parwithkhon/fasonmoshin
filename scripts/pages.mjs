// Сборка статической версии для GitHub Pages. Удаляет серверные файлы, поэтому только в CI.
import { execSync } from "node:child_process";
import { appendFileSync, cpSync, rmSync } from "node:fs";

if (!process.env.CI) throw new Error("Запускается только в GitHub Actions");
const root = "/fasonmoshin";

for (const f of ["app/admin", "app/actions.ts", "app/car/actions.ts", "app/robots.ts",
  "app/sitemap.ts", "app/opengraph-image.tsx", "lib/supabase"]) rmSync(f, { recursive: true, force: true });
cpSync("static", ".", { recursive: true, filter: (src) => !src.endsWith("tsconfig.json") });
rmSync("static", { recursive: true });
appendFileSync("app/product/[slug]/page.tsx",
  "\nexport async function generateStaticParams() {\n  return (await getProducts()).map((p) => ({ slug: p.slug }));\n}\n");

const build = (lang, base) => {
  rmSync(".next", { recursive: true, force: true });
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, SITE_LANG: lang,
    NEXT_PUBLIC_ROOT: root, NEXT_PUBLIC_BASE_PATH: base, NEXT_PUBLIC_SITE_URL: "https://123parwithkhon.github.io" } });
};
build("tg", `${root}/tg`);
cpSync("out", ".tg", { recursive: true });
build("ru", root);
cpSync(".tg", "out/tg", { recursive: true });