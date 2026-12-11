const CACHE_NAME = "roda-gigante-travada-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./questoes.js",
  "./script.js",
  "./manifest.json"
];

const MEDIA_ASSETS = [
  "./assets/imagens/capa-roda-gigante.webp",
  "./assets/imagens/narrativa-1.webp",
  "./assets/imagens/narrativa-2.webp",
  "./assets/imagens/narrativa-3.webp",
  "./assets/imagens/narrativa-4.webp",
  "./assets/imagens/narrativa-5.webp",
  "./assets/imagens/escolha-nivel.webp",
  "./assets/imagens/carta.jpeg",
  "./assets/imagens/fundo-cartas.webp",
  "./assets/imagens/acerto.webp",
  "./assets/imagens/erro.webp",
  "./assets/imagens/tempo-esgotado.webp",
  "./assets/imagens/pista-bloqueada.webp",
  "./assets/imagens/pista-liberada.webp",
  "./assets/imagens/desafio-final.webp",
  "./assets/imagens/vitoria-final.webp",
  "./assets/imagens/derrota-final.webp",
  "./assets/imagens/icone-roda-gigante.png",
  "./assets/imagens/icone-192.png",
  "./assets/imagens/icone-maskable-512.png",
  "./assets/sons/musica-abertura.mp3",
  "./assets/sons/musica-jogo.mp3",
  "./assets/sons/som-iniciar.mp3",
  "./assets/sons/som-narrativa-1.mp3",
  "./assets/sons/som-narrativa-2.mp3",
  "./assets/sons/som-narrativa-3.mp3",
  "./assets/sons/som-narrativa-4.mp3",
  "./assets/sons/som-narrativa-5.mp3",
  "./assets/sons/som-escolha-nivel.mp3",
  "./assets/sons/som-embaralhar.mp3",
  "./assets/sons/som-virar-carta.mp3",
  "./assets/sons/som-cronometro.mp3",
  "./assets/sons/som-acerto.mp3",
  "./assets/sons/som-erro.mp3",
  "./assets/sons/som-tempo-esgotado.mp3",
  "./assets/sons/som-pista-bloqueada.mp3",
  "./assets/sons/som-pista-liberada.mp3",
  "./assets/sons/som-teclado.mp3",
  "./assets/sons/som-verificar-senha.mp3",
  "./assets/sons/som-destravar-mecanismo.mp3",
  "./assets/sons/som-vitoria-final.mp3",
  "./assets/sons/som-derrota-final.mp3",
  "./assets/sons/som-clique.mp3",
  "./assets/sons/som-transicao.mp3",
  "./assets/sons/som-progresso.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Garante o cache dos arquivos essenciais
      await cache.addAll(CORE_ASSETS);
      // Tenta armazenar imagens e sons sem falhar caso algum arquivo opcional ainda não exista
      await Promise.allSettled(
        MEDIA_ASSETS.map((url) =>
          fetch(url)
            .then((res) => {
              if (res.ok) return cache.put(url, res);
            })
            .catch(() => {})
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
        });
    })
  );
});