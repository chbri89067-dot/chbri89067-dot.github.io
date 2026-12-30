// Keeps this version of Miss Calico on the phone, so she opens without internet.
// A newer version is fetched quietly and takes over when nothing is being written, or the next time the app is opened.
const CACHE = 'miss-calico-b470169b77';
const FILES = [
 "./",
 "assets/assets/calico/blush.888cbe40f6a09db692921f427a9e9f4e.png",
 "assets/assets/calico/blush.888cbe40f6a09db692921f427a9e9f4e@3x.png",
 "assets/assets/calico/cloud.6dcefc504fb730df8fec1068ce8e92f4.png",
 "assets/assets/calico/cloud.6dcefc504fb730df8fec1068ce8e92f4@3x.png",
 "assets/assets/calico/grey.f686c010700bc4130c722084a1c8f035.png",
 "assets/assets/calico/grey.f686c010700bc4130c722084a1c8f035@3x.png",
 "assets/assets/calico/lilac.54d1c92f1ff748763ac2dd1e59e4382c.png",
 "assets/assets/calico/lilac.54d1c92f1ff748763ac2dd1e59e4382c@3x.png",
 "assets/assets/calico/mauve.cf8fdc7037448a7e16ec10f5e6d57663.png",
 "assets/assets/calico/mauve.cf8fdc7037448a7e16ec10f5e6d57663@3x.png",
 "assets/assets/calico/peach.dd0b91386f88f7da660ef9139edd4041.png",
 "assets/assets/calico/peach.dd0b91386f88f7da660ef9139edd4041@3x.png",
 "assets/assets/calico/plum.e234a43ec8c32fff1a58d1366abac06e.png",
 "assets/assets/calico/plum.e234a43ec8c32fff1a58d1366abac06e@3x.png",
 "assets/assets/calico/rose.856076968010fa95adf92b5d432f4a4d.png",
 "assets/assets/calico/rose.856076968010fa95adf92b5d432f4a4d@3x.png",
 "assets/assets/muslin-day.f434e751f698f6b9f3c5390faefb3709.png",
 "assets/assets/muslin-day.f434e751f698f6b9f3c5390faefb3709@3x.png",
 "assets/assets/muslin-night.3c3049c018f90d685cca11867058bca3.png",
 "assets/assets/muslin-night.3c3049c018f90d685cca11867058bca3@3x.png",
 "assets/library/@expo-google-fonts/libre-baskerville/400Regular/LibreBaskerville_400Regular.5ac6fa93843760c22a59d4639c39617b.ttf",
 "assets/library/@expo-google-fonts/libre-baskerville/700Bold/LibreBaskerville_700Bold.9fb45ca132df3f6fa33042db28387ce4.ttf",
 "assets/library/@expo-google-fonts/playwrite-gb-j/400Regular/PlaywriteGBJ_400Regular.c289338bd6e998f732bca243beec3ae6.ttf",
 "assets/library/@react-navigation/elements/lib/module/assets/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png",
 "assets/library/@react-navigation/elements/lib/module/assets/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png",
 "assets/library/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png",
 "assets/library/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png",
 "assets/library/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png",
 "assets/library/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png",
 "assets/library/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png",
 "assets/library/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png",
 "assets/library/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png",
 "assets/library/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png",
 "assets/library/@react-navigation/elements/lib/module/assets/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png",
 "code/static/js/web/index-1fbe5afd79e3c1e11ad99caa349b6867.js",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "manifest.webmanifest"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))));
});
self.addEventListener('message', (event) => {
  if (event.data === 'take over') self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter((n) => n.startsWith('miss-calico-') && n !== CACHE).map((n) => caches.delete(n)))));
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const wanted = request.mode === 'navigate' ? './' : request;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(wanted, { ignoreSearch: true })).then((kept) => kept ?? fetch(request)));
});
