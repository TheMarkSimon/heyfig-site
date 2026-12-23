var stores = {"ios": "https://apps.apple.com/il/app/id6832087353", "android": ""};
var ua = navigator.userAgent;
// An iPad says it is a Mac; a real Mac has no touch screen.
var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
location.replace((ios ? stores.ios : /Android/.test(ua) ? stores.android : '') || '/');
