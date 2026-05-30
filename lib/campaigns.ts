import type { Locale } from "@/lib/i18n/config";

export type Category =
  | "Tech"
  | "Home"
  | "EDC"
  | "Wearable"
  | "Photo"
  | "Audio"
  | "Mobility";

export type Campaign = {
  name: string;
  tagline: string;
  url: string;
  image: string;
  category: Category;
};

export const CAMPAIGNS: Campaign[] = [
  { name: "CZUR ET Max", tagline: "The unprecedented professional book scanner", url: "https://www.kickstarter.com/projects/czur-notebook/czur-et-max-the-unprecedented-professional-book-scanner", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.34.44.png/:/cr=t:5.12%25,l:0%25,w:100%25,h:89.77%25/rs=w:776,h:388,cg:true", category: "Photo" },
  { name: "AIVELA Ring Pro", tagline: "All-in-one smart ring to master your day", url: "https://www.kickstarter.com/projects/ldh/aivela-ring-pro-all-in-one-smart-ring-to-master-your-day", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-09-21%2018.52.00.png/:/cr=t:5.23%25,l:0%25,w:100%25,h:89.53%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "FuriHome", tagline: "Auto litter box furniture · smarter, safer, cleaner", url: "https://www.kickstarter.com/projects/furihome/furihome/", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.04.33.png/:/cr=t:5.39%25,l:0%25,w:100%25,h:89.23%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "ACEELE", tagline: "4K smart portable quad monitor", url: "https://www.kickstarter.com/projects/1012563810/aceele-4k-portable-quad-monitor", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2014.48.19.png/:/cr=t:5.33%25,l:0%25,w:100%25,h:89.35%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "RING MOUSE", tagline: "Fingertip control device", url: "https://www.kickstarter.com/projects/1503234201/ring-mouse-experience-the-future-of-fingertip-control/", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.26.25.png/:/cr=t:5.41%25,l:0%25,w:100%25,h:89.18%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "iCreamlab", tagline: "Smart compressor ice cream maker", url: "https://www.kickstarter.com/projects/icreamlab/the-most-affordable-smart-compressor-ice-cream-maker/", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.23.56.png/:/cr=t:5.46%25,l:0%25,w:100%25,h:89.07%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "ANGLES Disc One", tagline: "Disc-driven mechanical jump hour wristwatch", url: "https://www.kickstarter.com/projects/angles/angles-disc-one-mechanical-jump-hour-wristwatch?ref=3gyhjk", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/wechat_2025-11-02_154345_421.png/:/cr=t:5.18%25,l:0%25,w:100%25,h:89.65%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "ZEEL GYROVANT", tagline: "Mechanical watch with orbital minute display", url: "https://www.kickstarter.com/projects/zeelwatches/zeel-torrent-primitive-titanium-damascus-dive-watch/", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.33.07.png/:/cr=t:5.41%25,l:0%25,w:100%25,h:89.18%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "Narwal", tagline: "Self-cleaning robot mop and vacuum", url: "https://www.kickstarter.com/projects/narwal/narwal-worlds-first-self-cleaning-robot-mop-and-va", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2003.59.44.png/:/cr=t:5.66%25,l:0%25,w:100%25,h:88.69%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "ZenBowl", tagline: "Meditation bowl", url: "https://www.kickstarter.com/projects/560769202/zenbowl-the-ultimate-meditation-bowl", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.36.19.png/:/cr=t:5.34%25,l:0%25,w:100%25,h:89.32%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "HiveCore Watch", tagline: "Time reimagined by motion & structure", url: "https://www.kickstarter.com/projects/powerpanda/aeroblade-a-revolutionary-threerotating-hour-hand-timepiece/", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.37.33.png/:/cr=t:5.41%25,l:0%25,w:100%25,h:89.18%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "PrintPods", tagline: "Handheld printer for multiple surfaces", url: "https://www.kickstarter.com/projects/printpods/printpods-the-most-advanced-handheld-printer-on-all-surface", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.00.42.png/:/rs=w:776,h:388,cg:true,m/cr=w:776,h:388", category: "Tech" },
  { name: "Domitree ALT", tagline: "10-in-1 electric standing desk + hidden storage", url: "https://www.kickstarter.com/projects/domitree/domitre-the-transformable-lift-desk-and-pegboard-storage", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_123701_937.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "BiirdFlex Lumina", tagline: "Wearable neck massager", url: "https://www.kickstarter.com/projects/biirdflex/biirdflex-the-only-neck-massager-youll-ever-need", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_124251_208.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "Smokpub Pro", tagline: "Electric whiskey smoker and food infuser", url: "https://www.kickstarter.com/projects/smokpub/smokpub-pro-electric-cocktail-and-whiskey-colored-smoker?ref=2ahklb", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_124051_139.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "Indoor Hydroponic Tower", tagline: "Grow 48 plants at once", url: "https://www.kickstarter.com/projects/94692295/indoor-hydroponic-tower-grow-48-plants-at-once", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_124958_074.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "Welder", tagline: "RGB mechanical keyboard with smart touch display", url: "https://www.kickstarter.com/projects/welderks/welder-new-rgb-mechanical-keyboard-with-smart-touch-display", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_125332_959.png/:/cr=t:0%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "SPLACH Thunder", tagline: "Silky smooth dual-motor smart e-scooter", url: "https://www.kickstarter.com/projects/splach/splach-thunder-silky-smooth-dual-motor-smart-e-scooter", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.05.26.png/:/cr=t:5.59%25,l:0%25,w:100%25,h:88.82%25/rs=w:776,h:388,cg:true", category: "Mobility" },
  { name: "4URPC Gen3", tagline: "Plug-and-play 6-in-1 wireless transmitter & receiver", url: "https://www.kickstarter.com/projects/1469979441/4urpc-gen3-6-in-1-wireless-transmitter-and-hdmi-receiver", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20260312123330_1037_8.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Omibo", tagline: "Smart video pin that brings your badge to life", url: "https://www.kickstarter.com/projects/omibo/omibo-a-wearable-digital-album-photos-videos-on-your-badge", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/blob.png/:/cr=t:5.4%25,l:0%25,w:100%25,h:89.21%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "NanoFlow i2 Air", tagline: "The smallest horizontal mouse", url: "https://www.kickstarter.com/projects/livaro/nanoflow-i2-air-the-smallest-horizontal-mouse", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20260312123955_1040_8.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Pocket Solar Charger", tagline: "Folds like a wallet · 18W dual-port anywhere", url: "https://www.kickstarter.com/projects/1347556656/18w-solar-power-that-folds-like-a-wallet", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_125848_056.png/:/cr=t:0%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "EDC" },
  { name: "TobenONE", tagline: "Ultra-slim magnetic hub with modular design", url: "https://www.kickstarter.com/projects/1451952642/tobenone-modular-multi-diy-ports-magnetic-charging-hub", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_124807_631.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Pawswing Neo", tagline: "Self-grooming cat house, no more vacuuming fur", url: "https://www.kickstarter.com/projects/pawswing/pawswing-neo-self-grooming-cat-house", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_2025-12-26_124546_661.png/:/cr=t:0%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "BodyPedia", tagline: "Portable body composition scale", url: "https://www.kickstarter.com/projects/bodypedia/bodypedia-most-powerful-and-portable-body-composition-scale", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.04.02.png/:/cr=t:5.55%25,l:0%25,w:100%25,h:88.9%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "DONGYING A3", tagline: "All-in-1 projector with smart touchscreen", url: "https://www.kickstarter.com/projects/823237370/dongying-a3-versatile-projector-with-a-smart-touchscreen", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.15.33.png/:/cr=t:5.54%25,l:0%25,w:100%25,h:88.92%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "OXS Thunder", tagline: "7.1.2 gaming sound system with neck speaker", url: "https://www.kickstarter.com/projects/oxs/oxs-thunder-712-gaming-soundbar-with-neck-speaker", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.03.36.png/:/cr=t:5.5%25,l:0%25,w:100%25,h:89%25/rs=w:776,h:388,cg:true", category: "Audio" },
  { name: "KeyGo", tagline: "Ultra-slim folding keyboard with smart touch screen", url: "https://www.kickstarter.com/projects/1794064432/keygo-ultra-slim-folding-keyboard-with-smart-touch-screen", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.49.20.png/:/cr=t:5.48%25,l:0%25,w:100%25,h:89.03%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Miniproca", tagline: "Powerful all-in-1 mini PC with built-in display", url: "https://www.kickstarter.com/projects/91388361/miniproca-all-in-1-mini-pc-with-intergarted-display", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.06.32.png/:/cr=t:5.67%25,l:0%25,w:100%25,h:88.67%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Yiida Stick", tagline: "A whole new way of reading", url: "https://www.kickstarter.com/projects/googstick/yiida-stick-a-whole-new-way-of-reading", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.01.23.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.87%25/rs=w:776,h:388,cg:true", category: "EDC" },
  { name: "Koojack", tagline: "Semiconductor fast cooling vest", url: "https://www.kickstarter.com/projects/1930875210/koojack-semiconductor-fast-cooling-vest-for-chill-comfort", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.05.53.png/:/cr=t:5.46%25,l:0%25,w:100%25,h:89.09%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "Chesona H3 Pro", tagline: "6-in-1 SSD docking keyboard case for iPad", url: "https://www.kickstarter.com/projects/67503016/chesona-h3-pro-ipad-keyboard-case", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20260312124352_1041_8.png/:/cr=t:5.56%25,l:0%25,w:100%25,h:88.89%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "AURALUX K8", tagline: "AI translation and generation device", url: "https://www.kickstarter.com/projects/864563518/auralux-k8-translate-generate-and-conquer-with-deepseek-ai", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.54.54.png/:/cr=t:5.34%25,l:0%25,w:100%25,h:89.32%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Womier ERA75", tagline: "Keyboard with DIY sticker design", url: "https://www.kickstarter.com/projects/womier/womier-era75-a-truly-stand-out-keyboard-with-diy-stickers", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.55.52.png/:/cr=t:5.4%25,l:0%25,w:100%25,h:89.21%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Kupeeno", tagline: "2-in-1 travel mug for easy cooling & heating", url: "https://www.kickstarter.com/projects/1888292502/kupeeno-2-in-1-travel-mug-for-easy-cooling-and-heating", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2015.57.00.png/:/cr=t:5.62%25,l:0%25,w:100%25,h:88.75%25/rs=w:776,h:388,cg:true", category: "EDC" },
  { name: "Aerial X", tagline: "Wireless photo frame & AI sound speaker", url: "https://www.kickstarter.com/projects/1524065105/aerial-x-wireless-photo-frame-and-ai-sound-speaker-in-1", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-04-09%2004.13.22-d5bfdb4.png/:/cr=t:5.54%25,l:0%25,w:100%25,h:88.91%25/rs=w:776,h:388,cg:true", category: "Audio" },
  { name: "StrucWatches", tagline: "Time shuttle mechanical watch that redefines time", url: "https://www.kickstarter.com/projects/888struc/struc-time-shuttle-a-new-way-to-read-time", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.01.33.png/:/cr=t:5.26%25,l:0%25,w:100%25,h:89.47%25/rs=w:776,h:388,cg:true", category: "Wearable" },
  { name: "Camperig", tagline: "Self-contained portable motion sensors for outdoor security", url: "https://www.kickstarter.com/projects/camperig/outdoor-guardians", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2017.13.05.png/:/cr=t:5.46%25,l:0%25,w:100%25,h:89.07%25/rs=w:776,h:388,cg:true", category: "EDC" },
  { name: "Apexel 20-60X", tagline: "Turn your phone into a professional camera", url: "https://www.kickstarter.com/projects/apexel/apexel-20-60x-unveil-the-new-horizon-of-photography", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2017.53.56.png/:/cr=t:5.34%25,l:0%25,w:100%25,h:89.32%25/rs=w:776,h:388,cg:true", category: "Photo" },
  { name: "ENMESI V50", tagline: "Immersive vision device", url: "https://www.kickstarter.com/projects/enmesitech/enmesi-v50-step-into-the-future-of-immersive-reality", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2017.55.11.png/:/cr=t:5.46%25,l:0%25,w:100%25,h:89.07%25/rs=w:776,h:388,cg:true", category: "Tech" },
  { name: "Collinsawr", tagline: "Compact car connectivity adapter", url: "https://www.kickstarter.com/projects/collinsawr/collinsawr-the-adapter-with-one-click-mode-switching", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2017.56.53.png/:/cr=t:5.59%25,l:0%25,w:100%25,h:88.83%25/rs=w:776,h:388,cg:true", category: "Mobility" },
  { name: "Zenife", tagline: "EDC knife", url: "https://www.kickstarter.com/projects/178683690/zenife-the-zenith-of-everyday-carry", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2017.59.44.png/:/cr=t:5.46%25,l:0%25,w:100%25,h:89.07%25/rs=w:776,h:388,cg:true", category: "EDC" },
  { name: "Vistrak", tagline: "Smallest 4-channel dash cam with night vision", url: "https://www.kickstarter.com/projects/1736736202/vistrak-the-smallest-4-channel-dash-cam-with-night-vision", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.03.31.png/:/cr=t:5.22%25,l:0%25,w:100%25,h:89.55%25/rs=w:776,h:388,cg:true", category: "Mobility" },
  { name: "MEMOBUS", tagline: "Home photo hub to end smartphone storage woes", url: "https://www.kickstarter.com/projects/1538625804/memobus-your-home-photo-hub-to-end-smartphone-storage-woes", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.05.19.png/:/cr=t:5.41%25,l:0%25,w:100%25,h:89.18%25/rs=w:776,h:388,cg:true", category: "Home" },
  { name: "VoltBlade", tagline: "Ultra-thin power station for outdoor adventures", url: "https://www.kickstarter.com/projects/90462622/voltblade-ultra-thin-power-station-for-outdoor-adventures", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.07.08.png/:/cr=t:5.52%25,l:0%25,w:100%25,h:88.96%25/rs=w:776,h:388,cg:true", category: "EDC" },
  { name: "Driflyco Zero", tagline: "All-in-1 smart panoramic camera system", url: "https://www.kickstarter.com/projects/2911827/driflyco-zero-all-in-1-smart-panoramic-camera-system", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.11.55.png/:/cr=t:5.52%25,l:0%25,w:100%25,h:88.96%25/rs=w:776,h:388,cg:true", category: "Photo" },
  { name: "SEEPPO AwalkHS", tagline: "Next-gen 3-in-1 transformable exoskeleton", url: "https://www.kickstarter.com/projects/seeppo/seeppo-awalkhs-next-gen-3-in-1-transformable-exoskeleton", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.13.46.png/:/rs=w:776,h:388,cg:true,m/cr=w:776,h:388", category: "Wearable" },
  { name: "LEFU", tagline: "Smart body scale", url: "https://www.kickstarter.com/projects/lefu/lefu-the-smart-scale-that-knows-your-body-better", image: "https://img1.wsimg.com/isteam/ip/dd0af5c2-6199-44bc-97b9-6062e8f17d81/%E6%88%AA%E5%B1%8F2025-08-23%2018.15.26.png/:/cr=t:5.52%25,l:0%25,w:100%25,h:88.96%25/rs=w:776,h:388,cg:true", category: "Home" },
];

export const CATEGORY_FILTERS: ("All" | Category)[] = [
  "All",
  "Tech",
  "Wearable",
  "Home",
  "EDC",
  "Photo",
  "Audio",
  "Mobility",
];

export const CAMPAIGN_NAMES = CAMPAIGNS.map((c) => c.name);

export function slugFor(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function findCampaign(slug: string) {
  return CAMPAIGNS.find((c) => slugFor(c.name) === slug);
}

const CAMPAIGN_TAGLINES_ZH: Record<string, string> = {
  "CZUR ET Max": "前所未有的专业书籍扫描仪",
  "AIVELA Ring Pro": "掌控日常的一体化智能戒指",
  FuriHome: "更聪明、更安全、更干净的自动猫砂家具",
  ACEELE: "4K 智能便携四屏显示器",
  "RING MOUSE": "指尖控制设备",
  iCreamlab: "智能压缩机冰淇淋机",
  "ANGLES Disc One": "圆盘驱动机械跳时腕表",
  "ZEEL GYROVANT": "轨道分钟显示机械腕表",
  Narwal: "自清洁扫拖机器人",
  ZenBowl: "冥想钵",
  "HiveCore Watch": "用运动与结构重新想象时间",
  PrintPods: "可在多种表面打印的手持打印机",
  "Domitree ALT": "10 合 1 电动升降桌与隐藏收纳",
  "BiirdFlex Lumina": "一台就够用的颈部按摩器",
  "Smokpub Pro": "电动威士忌烟熏与食物风味注入器",
  "Indoor Hydroponic Tower": "一次种植 48 株植物",
  Welder: "带智能触控屏的 RGB 机械键盘",
  "SPLACH Thunder": "双电机智能电动滑板车",
  "4URPC Gen3": "即插即用 6 合 1 无线发射与接收器",
  Omibo: "让徽章播放照片与视频的智能视频胸牌",
  "NanoFlow i2 Air": "小型横向人体工学鼠标",
  "Pocket Solar Charger": "像钱包一样折叠的 18W 双口太阳能充电器",
  TobenONE: "超薄磁吸模块化多接口扩展坞",
  "Pawswing Neo": "自清洁猫屋,减少毛发清理",
  BodyPedia: "便携身体成分秤",
  "DONGYING A3": "带智能触摸屏的一体化投影仪",
  "OXS Thunder": "带颈部音箱的 7.1.2 游戏音响系统",
  KeyGo: "带智能触控屏的超薄折叠键盘",
  Miniproca: "内置显示屏的一体化迷你电脑",
  "Yiida Stick": "全新的阅读方式",
  Koojack: "半导体快速制冷背心",
  "Chesona H3 Pro": "适用于 iPad 的 6 合 1 SSD 扩展键盘保护套",
  "AURALUX K8": "搭载 DeepSeek AI 的翻译、生成与效率工具",
  "Womier ERA75": "带 DIY 贴纸的个性机械键盘",
  Kupeeno: "便于制冷与加热的二合一旅行杯",
  "Aerial X": "无线相框与 AI 音箱二合一",
  StrucWatches: "重新定义读时方式的机械腕表",
  Camperig: "户外安防自供电便携运动传感器",
  "Apexel 20-60X": "把手机变成专业相机",
  "ENMESI V50": "进入沉浸式视觉的新入口",
  Collinsawr: "紧凑型车载连接适配器",
  Zenife: "EDC 小刀",
  Vistrak: "小型四路夜视行车记录仪",
  MEMOBUS: "解决手机存储焦虑的家庭照片中心",
  VoltBlade: "适合户外冒险的超薄移动电源站",
  "Driflyco Zero": "一体化智能全景相机系统",
  "SEEPPO AwalkHS": "新一代三合一可变形外骨骼",
  LEFU: "智能体脂秤",
};

export function campaignTagline(c: Campaign, locale: Locale) {
  return locale === "zh" ? CAMPAIGN_TAGLINES_ZH[c.name] ?? c.tagline : c.tagline;
}

export type CampaignStats = {
  raised: string;
  goal: string;
  pctFunded: number;
  backers?: number;
};

export type CampaignDetail = {
  blurb: string;
  stats: CampaignStats;
};

// Public figures pulled from each project's live Kickstarter page (raised,
// goal, percent funded, backers). The blurb is the project's own one-line
// pitch; pipe-separated blurbs are rendered as a feature list.
const CAMPAIGN_DETAILS: Record<string, CampaignDetail> = {
  "CZUR ET Max": { blurb: `38 Megapixels | 410 DPI | Sidelight | Laser Curve-Flatten Tech | OCR | HDMI Port | Windows, Mac & Linux Supported | Scan A Book In Mins`, stats: { raised: "$1,129,386", goal: "$1,000", pctFunded: 112938, backers: 2042 } },
  "AIVELA Ring Pro": { blurb: `Advanced Sleep, Health & Fitness Tracking | Touch & Gesture Control | AI Podcast Insights | 7-day Battery | IP68 | No Subscription Fee`, stats: { raised: "$865,198", goal: "$50,000", pctFunded: 1730, backers: 5349 } },
  FuriHome: { blurb: `Auto-Cleaning, Multi-Cat Friendly, App Control, Odor-Free, and Smart Safety for a Human & Cat Co-Living Experience.`, stats: { raised: "$908,916", goal: "$20,000", pctFunded: 4544, backers: 1959 } },
  ACEELE: { blurb: `4-Screen Display | 4K Ultra HD Resolution | 4 Smart Functional Buttons | 1-Cable Multi-Connection | Built-in Docking Station & Stand`, stats: { raised: "HK$3,153,183", goal: "HK$20,000", pctFunded: 15765, backers: 1109 } },
  "RING MOUSE": { blurb: `Mice belong on desks. Rings belong on fingers. This one happens to control your entire digital universe.`, stats: { raised: "$242,497", goal: "$2,000", pctFunded: 12124, backers: 2354 } },
  iCreamlab: { blurb: `30-Minute Homemade Ice Cream | 6-10 Servings | 100+ Free Recipes | No Pre-Freezing | Fast Cooling | Industrial-Grade Compressor`, stats: { raised: "$456,684", goal: "$10,000", pctFunded: 4566, backers: 2117 } },
  "ANGLES Disc One": { blurb: `A disc-driven mechanical jump hour wristwatch, built for a Kickstarter launch.`, stats: { raised: "HK$2,063,830", goal: "HK$100,000", pctFunded: 2063, backers: 847 } },
  "ZEEL GYROVANT": { blurb: `A mechanical dance of rotating hours and gliding minutes.`, stats: { raised: "HK$765,236", goal: "HK$100,000", pctFunded: 765, backers: 464 } },
  Narwal: { blurb: `Mopping & Vacuuming 2-in-1 | Automatic Mop Cleaning | Deep Cleaning | Smart Mapping & Navigation | Wi-Fi Enabled | iOS & Android App`, stats: { raised: "$1,141,442", goal: "$30,000", pctFunded: 3804, backers: 1905 } },
  ZenBowl: { blurb: `Easy To Use | Adjust Volume | Scheduled Shutdown | Manual Mode | Auto Mode | Compact Size`, stats: { raised: "$88,098", goal: "$10,000", pctFunded: 880, backers: 894 } },
  "HiveCore Watch": { blurb: `Inspired by honeycomb geometry and powered by wandering hour mechanics, with a luminous glow that shines through the night.`, stats: { raised: "HK$746,028", goal: "HK$30,000", pctFunded: 2486, backers: 251 } },
  PrintPods: { blurb: `Permanent ink cartridge for long-lasting prints and creations on almost any surface.`, stats: { raised: "$331,795", goal: "$10,000", pctFunded: 3317, backers: 2211 } },
  "Domitree ALT": { blurb: `Smart Lift System | Hidden Pegboard Storage | Height Adjustment | Built-in Charging | Three-Tier Workspace | Lighting & More`, stats: { raised: "$1,668,148", goal: "$10,000", pctFunded: 16681 } },
  "BiirdFlex Lumina": { blurb: `4-Sided Ergonomic Structure | 6 Modes | 16 Intensity Levels | User-Friendly | Detachable Strap | Skin-Friendly | For Everyone`, stats: { raised: "HK$1,182,506", goal: "HK$10,000", pctFunded: 11825 } },
  "Smokpub Pro": { blurb: `New Colored Smoke | Smoke In a Second | 6 Wood Flavors | 110+ Uses per Charge | Built-in Lighter | 10+ Ambient Light | No Butane Needed`, stats: { raised: "$212,667", goal: "$100", pctFunded: 212667, backers: 2027 } },
  "Indoor Hydroponic Tower": { blurb: `Grow fresh, pesticide-free veggies year-round with a smart hydroponic tower that brings green living into your home.`, stats: { raised: "$131,778", goal: "$2,000", pctFunded: 6588, backers: 276 } },
  Welder: { blurb: `84-key mechanical keyboard with a 12.8" smart touchscreen, 180° foldable design, up to 108 RGB lighting modes, and 6 language options.`, stats: { raised: "HK$879,976", goal: "HK$38,894", pctFunded: 2262, backers: 318 } },
  "SPLACH Thunder": { blurb: `Lightning speed, superior comfort, agile maneuverability, and lightweight at 61 lbs. Thunder redefines the e-scooter experience.`, stats: { raised: "$88,320", goal: "$5,000", pctFunded: 1766, backers: 73 } },
  "4URPC Gen3": { blurb: `6-in-1 Design | Wireless Video & Audio Transmit | Wireless 1080P 60Hz | Plug-and-Play | 10Gbps Data | Built-in 5G-WiFi | SD/TF Slots | 100W PD 3.0`, stats: { raised: "HK$1,293,919", goal: "HK$20,000", pctFunded: 6469, backers: 1292 } },
  Omibo: { blurb: `Bring your favorite videos & photos to life. Omibo: the wearable digital album that keeps you in the spotlight, anytime, anywhere.`, stats: { raised: "HK$637,081", goal: "HK$10,000", pctFunded: 6370 } },
  "NanoFlow i2 Air": { blurb: `Air-light. Nano-small. Flow naturally. Ergonomic comfort meets ultimate portability across Windows, Mac, iOS, and Android.`, stats: { raised: "$39,242", goal: "$2,000", pctFunded: 1962, backers: 433 } },
  "Pocket Solar Charger": { blurb: `Folds like a wallet, weighs 100g. Dual-port 18W power anywhere under the sun.`, stats: { raised: "$29,490", goal: "$1,000", pctFunded: 2949, backers: 369 } },
  TobenONE: { blurb: `A next-gen modular 4-in-1 hub for ultimate efficiency. Customize your setup with six swappable modules and upgrade anytime, your way.`, stats: { raised: "HK$1,320,103", goal: "HK$30,000", pctFunded: 4400, backers: 1346 } },
  "Pawswing Neo": { blurb: `World's First Auto Cat Groomer | Effortless | Non-Electric Bionic Design | 360° Comfort | All Sizes | Trusted By 8000+ Parents`, stats: { raised: "$386,920", goal: "$10,000", pctFunded: 3869, backers: 1487 } },
  BodyPedia: { blurb: `The world's most precise body composition analyzer. For well-being and fitness, monitor your health at home.`, stats: { raised: "HK$2,300,834", goal: "HK$40,000", pctFunded: 5752, backers: 2261 } },
  "DONGYING A3": { blurb: `Integrated 1080P Touchscreen | Android 9.0 System | Auto Flip-over Projecting | 4K Resolution | 3000 ISO Lms | 260° Tilt | 40-450" Size`, stats: { raised: "$227,546", goal: "$3,000", pctFunded: 7584, backers: 989 } },
  "OXS Thunder": { blurb: `True Dolby Atmos® 7.1.2 | First Satellite Neck Speaker | Built-in Subwoofer | PS5, Xbox & PC | Music & Movie`, stats: { raised: "HK$1,829,714", goal: "HK$100,000", pctFunded: 1829, backers: 651 } },
  KeyGo: { blurb: `Three Lighting Modes | 0-180° Foldable Keyboard with Touchpad | USB-C Connect | Secondary Screen Support for Windows, macOS, and Linux`, stats: { raised: "HK$1,451,237", goal: "HK$10,000", pctFunded: 14512, backers: 693 } },
  Miniproca: { blurb: `7" Inbuilt Screen | Touchscreen | AMD Ryzen 9 6900HX CPU | DDR5 8/16/32GB | SSD 512GB/1T/2T | 4K 120Hz | Multiple Ports`, stats: { raised: "$102,228", goal: "$5,000", pctFunded: 2044, backers: 131 } },
  "Yiida Stick": { blurb: `Your paper books and documents, online now. Easily google, translate, or even copy any paper-based content.`, stats: { raised: "AU$45,660", goal: "AU$15,000", pctFunded: 304, backers: 296 } },
  Koojack: { blurb: `Semiconductor Cooling Technology | Fast Cool Down in 3s | Intelligent Temperature Control | Comfortable and Lightweight | Durable Usage`, stats: { raised: "$74,181", goal: "$2,500", pctFunded: 2967, backers: 473 } },
  "Chesona H3 Pro": { blurb: `2TB M.2 SSD Power | 4K HDMI | Scissor Keys | Zero-Lag USB Hub | Armor-Grade Protection | Ultimate Mobile Workstation`, stats: { raised: "HK$904,367", goal: "HK$46,680", pctFunded: 1937 } },
  "AURALUX K8": { blurb: `Lifetime Free AI + CustomFit Ear Tips (2 Sizes) | DeepSeek-Powered | 100+ Languages | 40H Hybrid | IPX5`, stats: { raised: "HK$164,194", goal: "HK$20,000", pctFunded: 820, backers: 268 } },
  "Womier ERA75": { blurb: `Unique Design | 6 Themes | Tri-Mode | VIA Programmable Web Driver | Hot-Swappable | Hot-Swap Knob | Mac & Windows | Full Aluminum`, stats: { raised: "HK$232,885", goal: "HK$10,000", pctFunded: 2328, backers: 292 } },
  Kupeeno: { blurb: `46-149°F Temperature Adjustment | Semiconductor Heating/Chilling Tech | Temp Monitor Touchscreen | 350mL Capacity | Quiet Operation`, stats: { raised: "$55,835", goal: "$2,500", pctFunded: 2233, backers: 616 } },
  "Aerial X": { blurb: `Transparent All-Color Display | AI Lyrics | White Noise | Digital Photo Frame | Ambient Light | Perfectly Blending Music With Visuals`, stats: { raised: "HK$340,177", goal: "HK$10,000", pctFunded: 3401, backers: 439 } },
  StrucWatches: { blurb: `Mechanical watch with rotating time display | Domed Sapphire | Swiss Super-LumiNova | Miyota 8215 | Titanium Case & Premium Rubber Strap`, stats: { raised: "HK$783,870", goal: "HK$10,000", pctFunded: 7838 } },
  Camperig: { blurb: `The early-warning device that helps you stay safe wherever adventure takes you.`, stats: { raised: "$62,264", goal: "$10,000", pctFunded: 622, backers: 292 } },
  "Apexel 20-60X": { blurb: `Shoot stunning wildlife, concerts, and moon photos. No DSLR needed.`, stats: { raised: "HK$367,209", goal: "HK$23,350", pctFunded: 1572, backers: 286 } },
  "ENMESI V50": { blurb: `210" AR Display | 75g Lightweight | 3000 nits Ultra Bright | 0-6D Myopic Adjustment | ANC Audio Experience`, stats: { raised: "$63,268", goal: "$2,000", pctFunded: 3163, backers: 172 } },
  Collinsawr: { blurb: `2-in-1 | One-Click Mode Switching | Ultra-Compact | Wireless CarPlay & Android Auto | Plug In Once, Enjoy Forever`, stats: { raised: "$50,895", goal: "$1,000", pctFunded: 5089, backers: 594 } },
  Zenife: { blurb: `S35VN Steel | Ceramic Bearings | Raw, Anodized & Flame-Treated Titanium`, stats: { raised: "HK$156,948", goal: "HK$10,000", pctFunded: 1569, backers: 88 } },
  Vistrak: { blurb: `2K front + 1080P side/rear | 180° rotating side cameras | Infrared night vision | Wi-Fi control | Compact design | 3.5" screen`, stats: { raised: "$58,349", goal: "$1,000", pctFunded: 5834, backers: 594 } },
  MEMOBUS: { blurb: `Free your phone's memory: the smart home photo hub.`, stats: { raised: "$16,356", goal: "$1,000", pctFunded: 1635, backers: 105 } },
  VoltBlade: { blurb: `400W Max Output | 24mm Ultra-Thin | PD140W Fast Charging | 48,000mAh Capacity | Multiple Device Charging | Solar Compatible`, stats: { raised: "$28,242", goal: "$2,000", pctFunded: 1412, backers: 177 } },
  "Driflyco Zero": { blurb: `4-lens Panoramic View | AI-Powered Auto Tracking | Magnetic Battery Pack | Audio & Video Integration | Bluetooth Speaker Mode`, stats: { raised: "$36,200", goal: "$3,000", pctFunded: 1206, backers: 113 } },
  "SEEPPO AwalkHS": { blurb: `3 Adaptive Modes | 70KG Load Offset | 26Nm Assist | AI Motion Engine | 99.99% Intent Accuracy | 3D Ergofit Design`, stats: { raised: "$30,894", goal: "$5,000", pctFunded: 617, backers: 22 } },
  LEFU: { blurb: `8-Electrode Smart Scale | Track 58 Different Body Data | Easy Data Management | Voice Guidance`, stats: { raised: "$34,709", goal: "$1,500", pctFunded: 2313, backers: 509 } },
};

export function campaignDetail(name: string): CampaignDetail | undefined {
  return CAMPAIGN_DETAILS[name];
}

export function campaignFeatures(blurb?: string): string[] {
  if (!blurb) return [];
  const parts = blurb
    .split(/[|丨｜]/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts : [];
}

export function formatBackers(n: number): string {
  return n.toLocaleString("en-US");
}

export function formatPct(n: number): string {
  return `${n.toLocaleString("en-US")}%`;
}

// "HK$1,829,714" -> "HK$1.8M", "$865,198" -> "$865K" for compact card badges.
export function shortRaised(raised: string): string {
  const m = raised.match(/^(\D*)([\d,]+)/);
  if (!m) return raised;
  const prefix = m[1].trim();
  const n = Number(m[2].replace(/,/g, ""));
  if (!Number.isFinite(n)) return raised;
  let v: string;
  if (n >= 1_000_000) v = (n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1).replace(/\.0$/, "") + "M";
  else if (n >= 1_000) v = Math.round(n / 1_000) + "K";
  else v = String(n);
  return `${prefix}${v}`;
}
