self.addEventListener('install', evt => {
  console.log('service worker installed');
});

// activate event
self.addEventListener('activate', evt => {
  console.log('service worker activated');
});

// fetch event
self.addEventListener('fetch', function (event) {
  // console.log("event:", event)
  // const newRequest = new Request(event.request, {
  //   headers: { "Authorization": "Bearer 123" },
  //   mode: "cors"
  // });
  // return fetch(newRequest);

});