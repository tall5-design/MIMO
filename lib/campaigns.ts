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
