export type Genre = "country" | "gospel" | "blues" | "fusion" | "afrobeats";

export type Station = {
  id: string;
  name: string;
  genre: Genre;
  // FM MHz, or null for online-only and AM stations: those get a free gap on the dial.
  frequency: number | null;
  city: string;
  timeZone: string;
  streamUrl: string;
  backupStreamUrl?: string;
};

export const GENRES: Genre[] = ["country", "gospel", "blues", "fusion", "afrobeats"];

// Streams come from paradigm-radio. Cities and time zones were checked by hand; where a station
// only says a state or country, that's what the card shows.
export const STATIONS: Station[] = [
  {id: "960d4889-0601-11e8-ae97-52543be04c81", name: "181.FM Highway 181", genre: "country", frequency: null, city: "Virginia Beach", timeZone: "America/New_York", streamUrl: "https://listen.181fm.com/181-highway_128k.mp3"},
  {id: "960d4bdc-0601-11e8-ae97-52543be04c81", name: "181.FM Kickin' Country", genre: "country", frequency: null, city: "Virginia Beach", timeZone: "America/New_York", streamUrl: "https://listen.181fm.com/181-kickincountry_128k.mp3"},
  {id: "9638a3a5-0601-11e8-ae97-52543be04c81", name: "181.FM 90's Country", genre: "country", frequency: null, city: "Virginia Beach", timeZone: "America/New_York", streamUrl: "https://listen.181fm.com/181-90scountry_128k.mp3"},
  {id: "961d9b63-0601-11e8-ae97-52543be04c81", name: ".977 Country", genre: "country", frequency: null, city: "Florida", timeZone: "America/New_York", streamUrl: "http://15113.live.streamtheworld.com:3690/977_COUNTRY_SC"},
  {id: "96389fbf-0601-11e8-ae97-52543be04c81", name: "181.FM 80's Country", genre: "country", frequency: null, city: "Virginia Beach", timeZone: "America/New_York", streamUrl: "https://listen.181fm.com/181-80scountry_128k.mp3"},
  {id: "960e6593-0601-11e8-ae97-52543be04c81", name: "WNCW", genre: "country", frequency: 88.7, city: "Spindale", timeZone: "America/New_York", streamUrl: "https://wncw.streamguys1.com/live"},
  {id: "960b7ef7-0601-11e8-ae97-52543be04c81", name: "Classic Country 102", genre: "country", frequency: null, city: "Texas", timeZone: "America/Chicago", streamUrl: "https://streaming.live365.com/b22108_live1"},
  {id: "0ef85225-d189-4e3b-badd-562459341a87", name: "Urban Radio Gospel", genre: "gospel", frequency: null, city: "the United States", timeZone: "America/New_York", streamUrl: "https://hydra.cdnstream.com/1535_128"},
  {id: "7f59bb69-d524-4b03-a291-118490256253", name: "Gospel Highway 11", genre: "gospel", frequency: null, city: "Norristown", timeZone: "America/New_York", streamUrl: "https://ice23.securenetsystems.net/WNAP"},
  {id: "964fdaf8-b7f7-44d0-afd6-435a17873ee8", name: "Radio Amor 690 AM", genre: "gospel", frequency: null, city: "the United States", timeZone: "America/New_York", streamUrl: "https://stream2.305stream.com:8040/;"},
  {id: "f83f1251-b99d-4546-b301-accc9e7bb837", name: "WKWJ Hope", genre: "gospel", frequency: 91.9, city: "Key West", timeZone: "America/New_York", streamUrl: "https://ice66.securenetsystems.net/WKWJ"},
  {id: "960a21a4-0601-11e8-ae97-52543be04c81", name: "Big R Radio Gospel", genre: "gospel", frequency: null, city: "the United States", timeZone: "America/New_York", streamUrl: "https://bigrradio.cdnstream1.com/5199_128"},
  {id: "960b7aa8-0601-11e8-ae97-52543be04c81", name: "Gospel 108", genre: "gospel", frequency: null, city: "Georgia", timeZone: "America/New_York", streamUrl: "https://streaming.live365.com/b22108_live2"},
  {id: "9618b763-0601-11e8-ae97-52543be04c81", name: "Praise 102.5", genre: "gospel", frequency: 102.5, city: "Atlanta", timeZone: "America/New_York", streamUrl: "https://ice64.securenetsystems.net/WPZE"},
  {id: "961e719c-0601-11e8-ae97-52543be04c81", name: "181.FM True Blues", genre: "blues", frequency: null, city: "Virginia Beach", timeZone: "America/New_York", streamUrl: "https://listen.181fm.com/181-blues_128k.mp3"},
  {id: "960dd7a5-0601-11e8-ae97-52543be04c81", name: "WXPN", genre: "blues", frequency: 88.5, city: "Philadelphia", timeZone: "America/New_York", streamUrl: "https://wxpnhi.xpn.org/xpnhi"},
  {id: "1f86fce6-7892-4dbb-9539-635044f64761", name: "KBRH 1260 AM", genre: "blues", frequency: null, city: "Baton Rouge", timeZone: "America/Chicago", streamUrl: "https://wbrh.streamguys1.com/kbrh-mp3"},
  {id: "a2a1a074-17da-11ea-a620-52543be04c81", name: "Too Much Too Soon", genre: "blues", frequency: null, city: "Pennsylvania", timeZone: "America/New_York", streamUrl: "https://streaming.live365.com/a15209"},
  {id: "96145775-0601-11e8-ae97-52543be04c81", name: "WDCB", genre: "blues", frequency: 90.9, city: "Chicago", timeZone: "America/Chicago", streamUrl: "http://wdcb-ice.streamguys.org/wdcb128"},
  {id: "960a4ad1-0601-11e8-ae97-52543be04c81", name: "WWOZ", genre: "blues", frequency: 90.7, city: "New Orleans", timeZone: "America/Chicago", streamUrl: "http://wwoz-sc.streamguys.com/wwoz-hi.mp3"},
  {id: "a21b8ca9-7410-4d7e-abad-cb8cf4c4e5bb", name: "All Blues Radio", genre: "blues", frequency: null, city: "South Carolina", timeZone: "America/New_York", streamUrl: "http://equinox.shoutca.st:8788/;"},
  {id: "jp-jazz-sakura-asia-dream", name: "Jazz Sakura", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://kathy.torontocast.com:3330/;"},
  {id: "jp-jazz-rock-fusion-lautfm", name: "Jazz Rock Fusion", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://stream.laut.fm/jazzrockfusion"},
  {id: "jp-shonan-beach-fm-789", name: "Shonan Beach FM", genre: "fusion", frequency: null, city: "Kanagawa", timeZone: "Asia/Tokyo", streamUrl: "http://shonanbeachfm.out.airtime.pro:8000/shonanbeachfm_a"},
  {id: "jp-city-pop-one-tokyo", name: "City Pop One", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "http://65.21.61.215:8000/citypopone"},
  {id: "jp-yumi-co-radio", name: "Yumi Co. Radio", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://yumicoradio.net/stream"},
  {id: "jp-jpop-sakura-natsukashii", name: "J-Pop Sakura", genre: "fusion", frequency: null, city: "Tokyo", timeZone: "Asia/Tokyo", streamUrl: "https://quincy.torontocast.com:2070/stream.mp3"},
  {id: "jp-ashiya-radio-hyogo", name: "Ashiya Radio", genre: "fusion", frequency: null, city: "Ashiya", timeZone: "Asia/Tokyo", streamUrl: "http://musicbird.leanstream.co/JCB081-MP3"},
  {id: "wdr-cosmo-afrobeat", name: "COSMO Afrobeat", genre: "afrobeats", frequency: null, city: "Cologne", timeZone: "Europe/Berlin", streamUrl: "https://wdr-cosmo-afrobeat.icecastssl.wdr.de/wdr/cosmo/afrobeat/mp3/128/stream.mp3"},
  {id: "softlife-afrofusion-radio", name: "Softlife Radio", genre: "afrobeats", frequency: null, city: "Lagos", timeZone: "Africa/Lagos", streamUrl: "https://a10.asurahosting.com:7540/radio.mp3"},
  {id: "wazobia-fm-lagos-951", name: "Wazobia FM", genre: "afrobeats", frequency: 95.1, city: "Lagos", timeZone: "Africa/Lagos", streamUrl: "https://wazobiafmlagos951-atunwadigital.streamguys1.com/wazobiafmlagos951"},
  {id: "afrobeat-n1-fm", name: "Afrobeat N1", genre: "afrobeats", frequency: null, city: "Johannesburg", timeZone: "Africa/Johannesburg", streamUrl: "https://streamer.radio.co/s919e54210/listen"},
  {id: "nrj-afrobeats", name: "NRJ Afrobeats", genre: "afrobeats", frequency: null, city: "Paris", timeZone: "Europe/Paris", streamUrl: "https://streaming.nrjaudio.fm/ouju93nxeb5p"},
  {id: "afrobeat-international", name: "Afrobeat International", genre: "afrobeats", frequency: null, city: "Abidjan", timeZone: "Africa/Abidjan", streamUrl: "https://listen.radioking.com/radio/397789/stream/449770"},
];
