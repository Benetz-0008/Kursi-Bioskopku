KR.brands=[
 {
  "id": "xxi",
  "n": "XXI",
  "c": "#e0b84a",
  "ks": [
   {
    "id": "xxi",
    "n": "XXI Infinity Vision",
    "h": "xxi-infinity-vision.html",
    "real": false
   },
   {
    "id": "imx",
    "n": "IMAX Gandaria City",
    "h": "imax-gandaria-city.html",
    "real": true
   }
  ]
 },
 {
  "id": "cgv",
  "n": "CGV",
  "c": "#ff4b55",
  "ks": [
   {
    "id": "cgv",
    "n": "CGV Starium",
    "h": "cgv-starium.html",
    "real": true
   },
   {
    "id": "audi",
    "n": "CGV Audi",
    "h": "cgv-audi.html",
    "real": true
   },
   {
    "id": "scx",
    "n": "CGV ScreenX",
    "h": "cgv-screenx.html",
    "real": false
   }
  ]
 },
 {
  "id": "cin",
  "n": "Cinépolis",
  "c": "#4d8dff",
  "ks": [
   {
    "id": "cin",
    "n": "Cinépolis ULTRA XD",
    "h": "cinepolis-ultra-xd.html",
    "real": false
   },
  {
   "id": "cinpp",
   "n": "Cinépolis Pejaten Park (Reguler)",
   "h": "cinepolis-pejaten-park-reguler.html",
   "real": true
  }
  ]
 }
];
KR.list=KR.brands.flatMap(b=>b.ks);KR.href=k=>(KR.list.find(x=>x.id===k)||{}).h;
