self.__PRECACHE__ = ["./","./.nojekyll","./assets/__vite-browser-external-CHeyyfPW.js","./assets/index-C2SwcByx.css","./assets/index-DuLWqYpm.js","./assets/replicad_single-g5eiaENB.wasm","./icons/apple-touch-icon.png","./icons/favicon-64.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/.gitattributes","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/README.md","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/merges.txt","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/mlc-chat-config.json","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/ndarray-cache.json","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_0.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_1.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_2.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_3.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_4.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_5.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_6.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/params_shard_7.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/tensor-cache.json","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/tokenizer.json","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/tokenizer_config.json","./local-model/Qwen2.5-0.5B-Instruct-q4f16_1-MLC/vocab.json","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/.gitattributes","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/README.md","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/merges.txt","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/mlc-chat-config.json","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/ndarray-cache.json","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_0.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_1.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_2.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_3.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_4.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_5.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_6.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/params_shard_7.bin","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/tensor-cache.json","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/tokenizer.json","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/tokenizer_config.json","./local-model/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/vocab.json","./local-model/README.txt","./local-model/libs/Qwen2-0.5B-Instruct-q4f16_1_cs1k-webgpu.wasm","./local-model/libs/Qwen2-0.5B-Instruct-q4f32_1_cs1k-webgpu.wasm","./manifest.webmanifest"];
self.__BUILD__ = "mxjmabv6";
// GDC GOOD DESIGN CAD オフライン用 Service Worker
// 一度開いたファイル（本体・CADエンジン・フォント）を端末に保存し、電波がなくても起動できるようにする
// PRECACHE はビルド時に全ファイルの一覧へ置き換わる
const PRECACHE = self.__PRECACHE__ || ["./", "./index.html"];
const CACHE = "gdc-" + (self.__BUILD__ || "dev");
// 古い版の保存だけを消す（端末内 AI のモデル "webllm/..." は消さない＝ダウンロードし直しにならない）
// 初めて入るときはすぐ有効に。すでに古い版が動いているときは、画面の「更新する」を押すまで待つ
// （作業中に勝手に切り替わると、古い画面が必要なファイルを読めなくなるため）
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => { if (!self.registration.active) return self.skipWaiting(); }));
});
self.addEventListener("message", (e) => { if (e.data && e.data.type === "skipWaiting") self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("gdc-")).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === "navigate";
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (isPage) {
      // ページはネット優先（更新を反映）、オフライン時は保存版
      try { const r = await fetch(req); cache.put("./index.html", r.clone()); return r; }
      catch { return (await cache.match("./index.html", { ignoreVary: true })) || (await cache.match("./", { ignoreVary: true })); }
    }
    // アセット（ファイル名にハッシュ付き）は保存版を優先
    const hit = await cache.match(req, { ignoreVary: true, ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok) cache.put(req, r.clone());
    return r;
  })());
});
