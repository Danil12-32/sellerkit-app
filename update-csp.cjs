// Run node update-csp.cjs after editing inline scripts or HTML event handlers.
const fs=require("node:fs");
const crypto=require("node:crypto");
const path=require("node:path").join(__dirname,"index.html");
const html=fs.readFileSync(path,"utf8").replace(/\r\n?/g,"\n").replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n?/i,"");
function hashes(matches){
 return [...new Set(Array.from(matches,m=>"'sha256-"+crypto.createHash("sha256").update(m[1]).digest("base64")+"'"))].join(" ");
}
const scripts=hashes(html.matchAll(/<script>([\s\S]*?)<\/script>/gi));
const handlers=hashes(html.matchAll(/\bon[a-z]+="([^"]+)"/gi));
const cdn="https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/";
const policy=[
 "default-src 'self'",
 "script-src 'self' https://telegram.org/js/ "+cdn+" 'wasm-unsafe-eval' "+scripts,
 "script-src-attr 'unsafe-hashes' "+handlers,
 "connect-src 'self' data: blob: https://functions.yandexcloud.net/d4ec2glf456p8vr34fvu "+cdn,
 "img-src 'self' data: blob: https://t.me https://*.telegram.org https://*.telesco.pe",
 "font-src 'self' data:", "style-src 'self' 'unsafe-inline'", "media-src 'self' blob: data:",
 "worker-src 'self' blob:", "object-src 'none'", "base-uri 'none'", "form-action 'none'"
].join("; ");
fs.writeFileSync(path,html.replace('<meta charset="UTF-8">','<meta charset="UTF-8">\n<meta http-equiv="Content-Security-Policy" content="'+policy+'">'));