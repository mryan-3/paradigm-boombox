export type Genre = "smooth" | "gospel" | "blues" | "fusion" | "afrobeats";

export type Station = {
  id: string;
  name: string;
  genre: Genre;
  // FM MHz, or null for online-only and AM stations: those get a free gap on the dial.
  frequency: number | null;
  city: string;
  timeZone: string;
  streamUrl: string;
  // The station the needle lands on when you pick this genre.
  home?: true;
};

export const GENRES: Genre[] = ["smooth", "gospel", "blues", "fusion", "afrobeats"];

// Streams come from paradigm-radio. Cities and time zones were checked by hand; where a station
// only says a state or country, that's what the card shows.
export const STATIONS: Station[] = [
  {id: "b77cb4ce-ea79-4fa9-a887-c91166386e48", name: "Exclusively Sade", genre: "smooth", frequency: null, city: "Dubai", timeZone: "Asia/Dubai", streamUrl: "https://streaming.exclusive.radio/er/sade/icecast.audio", home: true},
  {id: "f391ef87-3f61-41ea-8782-a1bad5684021", name: "Sade Radio", genre: "smooth", frequency: null, city: "Moscow", timeZone: "Europe/Moscow", streamUrl: "https://stream.pcradio.ru/Sade-hi"},
  {id: "d88c0d24-adb2-11e9-88f4-52543be04c81", name: "Radio Paradise Mellow", genre: "smooth", frequency: null, city: "Paradise", timeZone: "America/Los_Angeles", streamUrl: "https://stream.radioparadise.com/mellow-192"},
  {id: "a87aa28a-f00a-4d7e-97a6-54fc48c2f2f7", name: "The Peak", genre: "smooth", frequency: 107.1, city: "White Plains", timeZone: "America/New_York", streamUrl: "http://ais-sa1.streamon.fm/7836_128k.aac"},
  {id: "a2608ec7-a25e-4a6f-bc32-d95ba92096b0", name: "WLGE The Lodge", genre: "smooth", frequency: 106.9, city: "Door County", timeZone: "America/Chicago", streamUrl: "https://ice26.securenetsystems.net/WLGE"},
  {id: "96465ea1-0601-11e8-ae97-52543be04c81", name: "WHUR", genre: "smooth", frequency: 96.3, city: "Washington", timeZone: "America/New_York", streamUrl: "http://whur.streamon.fm:8000/WHUR-48k.aac"},
  {id: "7ab80435-0cf6-4fd6-8165-2f34e5dacf15", name: "Jazz Crusader", genre: "smooth", frequency: null, city: "Mallorca", timeZone: "Europe/Madrid", streamUrl: "https://jazzcrusader.stream.laut.fm/jazzcrusader"},
  {id: "0ef85225-d189-4e3b-badd-562459341a87", name: "Urban Radio Gospel", genre: "gospel", frequency: null, city: "the United States", timeZone: "America/New_York", streamUrl: "https://hydra.cdnstream.com/1535_128"},
  {id: "7f59bb69-d524-4b03-a291-118490256253", name: "Gospel Highway 11", genre: "gospel", frequency: null, city: "Norristown", timeZone: "America/New_York", streamUrl: "https://ice23.securenetsystems.net/WNAP"},
  {id: "964fdaf8-b7f7-44d0-afd6-435a17873ee8", name: "Radio Amor 690 AM", genre: "gospel", frequency: null, city: "the United States", timeZone: "America/New_York", streamUrl: "https://stream2.305stream.com:8040/;"},
  {id: "f83f1251-b99d-4546-b301-accc9e7bb837", name: "WKWJ Hope", genre: "gospel", frequency: 91.9, city: "Key West", timeZone: "America/New_York", streamUrl: "https://ice66.securenetsystems.net/WKWJ"},
  {id: "960a21a4-0601-11e8-ae97-52543be04c81", name: "Big R Radio Gospel", genre: "gospel", frequency: null, city: "the United States", timeZone: "America/New_York", streamUrl: "https://bigrradio.cdnstream1.com/5199_128"},
  {id: "ff52b698-4ad9-482e-ab82-c09c6e75cc23", name: "Gospel 108", genre: "gospel", frequency: null, city: "Pennsylvania", timeZone: "America/New_York", streamUrl: "https://hoth.alonhosting.com:2775/stream"},
  {id: "141dfe72-ca0d-410c-8d06-4c26ba4d00f6", name: "WFCA", genre: "gospel", frequency: 107.9, city: "French Camp", timeZone: "America/Chicago", streamUrl: "https://ice41.securenetsystems.net/WFCA"},
  {id: "961e719c-0601-11e8-ae97-52543be04c81", name: "181.FM True Blues", genre: "blues", frequency: null, city: "Virginia Beach", timeZone: "America/New_York", streamUrl: "https://listen.181fm.com/181-blues_128k.mp3"},
  {id: "960dd7a5-0601-11e8-ae97-52543be04c81", name: "WXPN", genre: "blues", frequency: 88.5, city: "Philadelphia", timeZone: "America/New_York", streamUrl: "https://wxpnhi.xpn.org/xpnhi"},
  {id: "1f86fce6-7892-4dbb-9539-635044f64761", name: "KBRH 1260 AM", genre: "blues", frequency: null, city: "Baton Rouge", timeZone: "America/Chicago", streamUrl: "https://wbrh.streamguys1.com/kbrh-mp3"},
  {id: "a2a1a074-17da-11ea-a620-52543be04c81", name: "Too Much Too Soon", genre: "blues", frequency: null, city: "Pennsylvania", timeZone: "America/New_York", streamUrl: "https://streaming.live365.com/a15209"},
  {id: "96145775-0601-11e8-ae97-52543be04c81", name: "WDCB", genre: "blues", frequency: 90.9, city: "Chicago", timeZone: "America/Chicago", streamUrl: "http://wdcb-ice.streamguys.org/wdcb128"},
  {id: "960a4ad1-0601-11e8-ae97-52543be04c81", name: "WWOZ", home: true, genre: "blues", frequency: 90.7, city: "New Orleans", timeZone: "America/Chicago", streamUrl: "http://wwoz-sc.streamguys.com/wwoz-hi.mp3"},
  {id: "46945ed3-8866-4736-9083-eb6e9ecf418d", name: "KSLO", genre: "blues", frequency: 105.3, city: "Opelousas", timeZone: "America/Chicago", streamUrl: "https://ice6.securenetsystems.net/KSLO"},
  {id: "jp-jazz-sakura-asia-dream", name: "Jazz Sakura", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://kathy.torontocast.com:3330/;"},
  {id: "jp-jazz-rock-fusion-lautfm", name: "Jazz Rock Fusion", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://stream.laut.fm/jazzrockfusion"},
  {id: "jp-shonan-beach-fm-789", name: "Shonan Beach FM", genre: "fusion", frequency: null, city: "Kanagawa", timeZone: "Asia/Tokyo", streamUrl: "http://shonanbeachfm.out.airtime.pro:8000/shonanbeachfm_a"},
  {id: "jp-city-pop-one-tokyo", name: "City Pop One", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "http://65.21.61.215:8000/citypopone"},
  {id: "jp-yumi-co-radio", name: "Yumi Co. Radio", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://yumicoradio.net/stream"},
  {id: "jp-jpop-sakura-natsukashii", name: "J-Pop Sakura", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://quincy.torontocast.com:2070/stream.mp3"},
  {id: "ee614813-177f-4b83-ae6a-5e5b22d440d1", name: "Ashiya Radio", genre: "fusion", frequency: null, city: "Ashiya", timeZone: "Asia/Tokyo", streamUrl: "https://s3.radio.co/sc8d895604/listen"},
  {id: "wdr-cosmo-afrobeat", name: "COSMO Afrobeat", genre: "afrobeats", frequency: null, city: "Cologne", timeZone: "Europe/Berlin", streamUrl: "https://wdr-cosmo-afrobeat.icecastssl.wdr.de/wdr/cosmo/afrobeat/mp3/128/stream.mp3"},
  {id: "softlife-afrofusion-radio", name: "Softlife Radio", genre: "afrobeats", frequency: null, city: "Lagos", timeZone: "Africa/Lagos", streamUrl: "https://a10.asurahosting.com:7540/radio.mp3"},
  {id: "wazobia-fm-lagos-951", name: "Wazobia FM", genre: "afrobeats", frequency: 95.1, city: "Lagos", timeZone: "Africa/Lagos", streamUrl: "https://wazobiafmlagos951-atunwadigital.streamguys1.com/wazobiafmlagos951"},
  {id: "afrobeat-n1-fm", name: "Afrobeat N1", genre: "afrobeats", frequency: null, city: "Johannesburg", timeZone: "Africa/Johannesburg", streamUrl: "https://streamer.radio.co/s919e54210/listen"},
  {id: "nrj-afrobeats", name: "NRJ Afrobeats", genre: "afrobeats", frequency: null, city: "Paris", timeZone: "Europe/Paris", streamUrl: "https://streaming.nrjaudio.fm/ouju93nxeb5p"},
  {id: "afrobeat-international", name: "Afrobeat International", genre: "afrobeats", frequency: null, city: "Abidjan", timeZone: "Africa/Abidjan", streamUrl: "https://listen.radioking.com/radio/397789/stream/449770"},
];
