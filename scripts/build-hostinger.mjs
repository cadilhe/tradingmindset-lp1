import fs from "node:fs";
import path from "node:path";
import https from "node:https";
import { execSync } from "node:child_process";

const OUT_DIR = path.resolve("dist-hostinger");

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(data));
      res.on("error", reject);
    });
  });
}

function adaptHtml(html) {
  return html
    .replaceAll('/assets/', '/pv/tradingmindset/assets/')
    .replaceAll('"/favicon.svg"', '"/pv/tradingmindset/favicon.svg"')
    .replaceAll('href="/v1"', 'href="/pv/tradingmindset/v1"')
    .replaceAll('href="/v2"', 'href="/pv/tradingmindset/v2"')
    .replaceAll('href="/privacidade"', 'href="/pv/tradingmindset/privacidade"');
}

async function run() {
  console.log("Iniciando geração do pacote Hostinger para /pv/tradingmindset/...");

  if (fs.existsSync(OUT_DIR)) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, "v1"), { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, "v2"), { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, "privacidade"), { recursive: true });

  // 1. Copiar assets estaticos de .output/public
  const publicDir = path.resolve(".output/public");
  if (fs.existsSync(publicDir)) {
    fs.cpSync(publicDir, OUT_DIR, { recursive: true });
    console.log("✓ Assets copiados com sucesso.");

    // 1.1 Corrigir reset de basepath do TanStack Start no bundle JS do cliente
    const assetsDir = path.join(OUT_DIR, "assets");
    if (fs.existsSync(assetsDir)) {
      for (const file of fs.readdirSync(assetsDir)) {
        if (file.endsWith(".js")) {
          const filePath = path.join(assetsDir, file);
          let content = fs.readFileSync(filePath, "utf8");
          if (content.includes("basepath:``")) {
            content = content.replaceAll(
              "basepath:``",
              'basepath:typeof window<"u"&&window.location.pathname.startsWith("/pv/tradingmindset")?"/pv/tradingmindset":""'
            );
            fs.writeFileSync(filePath, content, "utf8");
            console.log(`✓ Basepath patch aplicado com sucesso em: ${file}`);
          }
        }
      }
    }
  } else {
    throw new Error("Pasta .output/public não encontrada. Execute 'npm run build' primeiro.");
  }

  // 2. Buscar HTML renderizado de cada rota
  console.log("Baixando e adaptando HTML das rotas...");
  const hubHtml = await fetchUrl("https://tradingmindset-lp.vercel.app/");
  const v1Html = await fetchUrl("https://tradingmindset-lp.vercel.app/v1");
  const v2Html = await fetchUrl("https://tradingmindset-lp.vercel.app/v2");

  let privHtml;
  try {
    const fetched = await fetchUrl("https://tradingmindset-lp.vercel.app/privacidade");
    if (fetched && !fetched.includes("404: NOT_FOUND") && !fetched.includes("<title>404")) {
      privHtml = fetched;
    }
  } catch {
    // fallback para arquivo local se a rota ainda não estiver publicada na Vercel
  }
  if (!privHtml) {
    const localPriv = path.resolve("public/privacidade.html");
    if (fs.existsSync(localPriv)) {
      privHtml = fs.readFileSync(localPriv, "utf8");
    }
  }

  fs.writeFileSync(path.join(OUT_DIR, "index.html"), adaptHtml(hubHtml), "utf8");
  fs.writeFileSync(path.join(OUT_DIR, "v1", "index.html"), adaptHtml(v1Html), "utf8");
  fs.writeFileSync(path.join(OUT_DIR, "v2", "index.html"), adaptHtml(v2Html), "utf8");
  if (privHtml) {
    fs.writeFileSync(path.join(OUT_DIR, "privacidade", "index.html"), adaptHtml(privHtml), "utf8");
  }
  console.log("✓ index.html, v1/index.html, v2/index.html e privacidade/index.html gerados.");

  // 3. Criar .htaccess compativel com WordPress
  const htaccess = `# Isolamento contra regras do WordPress da pasta pai (/pv/)
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /pv/tradingmindset/

# Se for arquivo ou pasta real, entrega diretamente
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Normaliza rotas /v1, /v2 e /privacidade para terem barra no final
RewriteRule ^v1$ v1/ [R=301,L]
RewriteRule ^v2$ v2/ [R=301,L]
RewriteRule ^privacidade$ privacidade/ [R=301,L]
RewriteRule ^privacy$ privacidade/ [R=301,L]

# Fallback para o Hub
RewriteRule ^ index.html [L]
</IfModule>

# Garante prioridade ao index.html
DirectoryIndex index.html index.php

AddDefaultCharset UTF-8

# Cache para performance maxima
<IfModule mod_expires.c>
ExpiresActive On
ExpiresDefault "access plus 1 month"
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
`;
  fs.writeFileSync(path.join(OUT_DIR, ".htaccess"), htaccess, "utf8");
  console.log("✓ .htaccess gerado.");

  // 4. Gerar ZIP para upload no FileZilla ou hPanel
  const zipPath = path.resolve("tradingmindset-hostinger.zip");
  if (fs.existsSync(zipPath)) {
    fs.rmSync(zipPath);
  }

  try {
    execSync(`powershell -Command "Compress-Archive -Path '${OUT_DIR}\\*' -DestinationPath '${zipPath}' -Force"`);
    console.log(`✓ Pacote ZIP gerado em: ${zipPath}`);
  } catch (err) {
    console.warn("Aviso ao compactar ZIP:", err.message);
  }

  console.log("\nProcesso concluído! Os arquivos estão prontos para envio.");
}

run().catch((err) => {
  console.error("Erro:", err);
  process.exit(1);
});
