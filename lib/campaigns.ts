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
  ACEELE: { blurb: `4-Screen Display | 4K Ultra HD Resolution | 4 Smart Functional Buttons | 1-Cable Multi-Connection | Built-in Docking Station & Stand`, stats: { raised: "$405,717", goal: "$2,573", pctFunded: 15765, backers: 1109 } },
  "RING MOUSE": { blurb: `Mice belong on desks. Rings belong on fingers. This one happens to control your entire digital universe.`, stats: { raised: "$242,497", goal: "$2,000", pctFunded: 12124, backers: 2354 } },
  iCreamlab: { blurb: `30-Minute Homemade Ice Cream | 6-10 Servings | 100+ Free Recipes | No Pre-Freezing | Fast Cooling | Industrial-Grade Compressor`, stats: { raised: "$456,684", goal: "$10,000", pctFunded: 4566, backers: 2117 } },
  "ANGLES Disc One": { blurb: `A disc-driven mechanical jump hour wristwatch, built for a Kickstarter launch.`, stats: { raised: "$265,723", goal: "$12,875", pctFunded: 2063, backers: 847 } },
  "ZEEL GYROVANT": { blurb: `A mechanical dance of rotating hours and gliding minutes.`, stats: { raised: "$98,649", goal: "$12,891", pctFunded: 765, backers: 464 } },
  Narwal: { blurb: `Mopping & Vacuuming 2-in-1 | Automatic Mop Cleaning | Deep Cleaning | Smart Mapping & Navigation | Wi-Fi Enabled | iOS & Android App`, stats: { raised: "$1,141,442", goal: "$30,000", pctFunded: 3804, backers: 1905 } },
  ZenBowl: { blurb: `Easy To Use | Adjust Volume | Scheduled Shutdown | Manual Mode | Auto Mode | Compact Size`, stats: { raised: "$88,098", goal: "$10,000", pctFunded: 880, backers: 894 } },
  "HiveCore Watch": { blurb: `Inspired by honeycomb geometry and powered by wandering hour mechanics, with a luminous glow that shines through the night.`, stats: { raised: "$95,037", goal: "$3,822", pctFunded: 2486, backers: 251 } },
  PrintPods: { blurb: `Permanent ink cartridge for long-lasting prints and creations on almost any surface.`, stats: { raised: "$331,795", goal: "$10,000", pctFunded: 3317, backers: 2211 } },
  "Domitree ALT": { blurb: `Smart Lift System | Hidden Pegboard Storage | Height Adjustment | Built-in Charging | Three-Tier Workspace | Lighting & More`, stats: { raised: "$1,668,148", goal: "$10,000", pctFunded: 16681 } },
  "BiirdFlex Lumina": { blurb: `4-Sided Ergonomic Structure | 6 Modes | 16 Intensity Levels | User-Friendly | Detachable Strap | Skin-Friendly | For Everyone`, stats: { raised: "$152,097", goal: "$1,286", pctFunded: 11825 } },
  "Smokpub Pro": { blurb: `New Colored Smoke | Smoke In a Second | 6 Wood Flavors | 110+ Uses per Charge | Built-in Lighter | 10+ Ambient Light | No Butane Needed`, stats: { raised: "$212,667", goal: "$100", pctFunded: 212667, backers: 2027 } },
  "Indoor Hydroponic Tower": { blurb: `Grow fresh, pesticide-free veggies year-round with a smart hydroponic tower that brings green living into your home.`, stats: { raised: "$131,778", goal: "$2,000", pctFunded: 6588, backers: 276 } },
  Welder: { blurb: `84-key mechanical keyboard with a 12.8" smart touchscreen, 180° foldable design, up to 108 RGB lighting modes, and 6 language options.`, stats: { raised: "$113,178", goal: "$5,003", pctFunded: 2262, backers: 318 } },
  "SPLACH Thunder": { blurb: `Lightning speed, superior comfort, agile maneuverability, and lightweight at 61 lbs. Thunder redefines the e-scooter experience.`, stats: { raised: "$88,320", goal: "$5,000", pctFunded: 1766, backers: 73 } },
  "4URPC Gen3": { blurb: `6-in-1 Design | Wireless Video & Audio Transmit | Wireless 1080P 60Hz | Plug-and-Play | 10Gbps Data | Built-in 5G-WiFi | SD/TF Slots | 100W PD 3.0`, stats: { raised: "$165,973", goal: "$2,566", pctFunded: 6469, backers: 1292 } },
  Omibo: { blurb: `Bring your favorite videos & photos to life. Omibo: the wearable digital album that keeps you in the spotlight, anytime, anywhere.`, stats: { raised: "$81,533", goal: "$1,280", pctFunded: 6370 } },
  "NanoFlow i2 Air": { blurb: `Air-light. Nano-small. Flow naturally. Ergonomic comfort meets ultimate portability across Windows, Mac, iOS, and Android.`, stats: { raised: "$39,242", goal: "$2,000", pctFunded: 1962, backers: 433 } },
  "Pocket Solar Charger": { blurb: `Folds like a wallet, weighs 100g. Dual-port 18W power anywhere under the sun.`, stats: { raised: "$29,490", goal: "$1,000", pctFunded: 2949, backers: 369 } },
  TobenONE: { blurb: `A next-gen modular 4-in-1 hub for ultimate efficiency. Customize your setup with six swappable modules and upgrade anytime, your way.`, stats: { raised: "$169,942", goal: "$3,862", pctFunded: 4400, backers: 1346 } },
  "Pawswing Neo": { blurb: `World's First Auto Cat Groomer | Effortless | Non-Electric Bionic Design | 360° Comfort | All Sizes | Trusted By 8000+ Parents`, stats: { raised: "$386,920", goal: "$10,000", pctFunded: 3869, backers: 1487 } },
  BodyPedia: { blurb: `The world's most precise body composition analyzer. For well-being and fitness, monitor your health at home.`, stats: { raised: "$293,106", goal: "$5,096", pctFunded: 5752, backers: 2261 } },
  "DONGYING A3": { blurb: `Integrated 1080P Touchscreen | Android 9.0 System | Auto Flip-over Projecting | 4K Resolution | 3000 ISO Lms | 260° Tilt | 40-450" Size`, stats: { raised: "$227,546", goal: "$3,000", pctFunded: 7584, backers: 989 } },
  "OXS Thunder": { blurb: `True Dolby Atmos® 7.1.2 | First Satellite Neck Speaker | Built-in Subwoofer | PS5, Xbox & PC | Music & Movie`, stats: { raised: "$233,083", goal: "$12,739", pctFunded: 1829, backers: 651 } },
  KeyGo: { blurb: `Three Lighting Modes | 0-180° Foldable Keyboard with Touchpad | USB-C Connect | Secondary Screen Support for Windows, macOS, and Linux`, stats: { raised: "$184,872", goal: "$1,274", pctFunded: 14512, backers: 693 } },
  Miniproca: { blurb: `7" Inbuilt Screen | Touchscreen | AMD Ryzen 9 6900HX CPU | DDR5 8/16/32GB | SSD 512GB/1T/2T | 4K 120Hz | Multiple Ports`, stats: { raised: "$102,228", goal: "$5,000", pctFunded: 2044, backers: 131 } },
  "Yiida Stick": { blurb: `Your paper books and documents, online now. Easily google, translate, or even copy any paper-based content.`, stats: { raised: "$32,689", goal: "$10,739", pctFunded: 304, backers: 296 } },
  Koojack: { blurb: `Semiconductor Cooling Technology | Fast Cool Down in 3s | Intelligent Temperature Control | Comfortable and Lightweight | Durable Usage`, stats: { raised: "$74,181", goal: "$2,500", pctFunded: 2967, backers: 473 } },
  "Chesona H3 Pro": { blurb: `2TB M.2 SSD Power | 4K HDMI | Scissor Keys | Zero-Lag USB Hub | Armor-Grade Protection | Ultimate Mobile Workstation`, stats: { raised: "$116,222", goal: "$5,998", pctFunded: 1937 } },
  "AURALUX K8": { blurb: `Lifetime Free AI + CustomFit Ear Tips (2 Sizes) | DeepSeek-Powered | 100+ Languages | 40H Hybrid | IPX5`, stats: { raised: "$20,928", goal: "$2,549", pctFunded: 820, backers: 268 } },
  "Womier ERA75": { blurb: `Unique Design | 6 Themes | Tri-Mode | VIA Programmable Web Driver | Hot-Swappable | Hot-Swap Knob | Mac & Windows | Full Aluminum`, stats: { raised: "$29,683", goal: "$1,275", pctFunded: 2328, backers: 292 } },
  Kupeeno: { blurb: `46-149°F Temperature Adjustment | Semiconductor Heating/Chilling Tech | Temp Monitor Touchscreen | 350mL Capacity | Quiet Operation`, stats: { raised: "$55,835", goal: "$2,500", pctFunded: 2233, backers: 616 } },
  "Aerial X": { blurb: `Transparent All-Color Display | AI Lyrics | White Noise | Digital Photo Frame | Ambient Light | Perfectly Blending Music With Visuals`, stats: { raised: "$43,698", goal: "$1,285", pctFunded: 3401, backers: 439 } },
  StrucWatches: { blurb: `Mechanical watch with rotating time display | Domed Sapphire | Swiss Super-LumiNova | Miyota 8215 | Titanium Case & Premium Rubber Strap`, stats: { raised: "$99,857", goal: "$1,274", pctFunded: 7838 } },
  Camperig: { blurb: `The early-warning device that helps you stay safe wherever adventure takes you.`, stats: { raised: "$62,264", goal: "$10,000", pctFunded: 622, backers: 292 } },
  "Apexel 20-60X": { blurb: `Shoot stunning wildlife, concerts, and moon photos. No DSLR needed.`, stats: { raised: "$47,142", goal: "$2,997", pctFunded: 1572, backers: 286 } },
  "ENMESI V50": { blurb: `210" AR Display | 75g Lightweight | 3000 nits Ultra Bright | 0-6D Myopic Adjustment | ANC Audio Experience`, stats: { raised: "$63,268", goal: "$2,000", pctFunded: 3163, backers: 172 } },
  Collinsawr: { blurb: `2-in-1 | One-Click Mode Switching | Ultra-Compact | Wireless CarPlay & Android Auto | Plug In Once, Enjoy Forever`, stats: { raised: "$50,895", goal: "$1,000", pctFunded: 5089, backers: 594 } },
  Zenife: { blurb: `S35VN Steel | Ceramic Bearings | Raw, Anodized & Flame-Treated Titanium`, stats: { raised: "$20,138", goal: "$1,283", pctFunded: 1569, backers: 88 } },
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

// Category-level launch guidance — what tends to matter most when building
// Kickstarter content for each product type. Kept general (no project-specific
// claims) so each detail page reads a little differently without inventing
// facts about an individual campaign.
const CATEGORY_ANGLE: Record<Category, { en: string; zh: string }> = {
  Tech: {
    en: "Tech backers want the spec story made tangible. We lead with the one job it does better than anything on their desk, then prove it in motion.",
    zh: "科技类支持者想看到参数变成可感知的体验。我们先讲清它比桌上任何设备都做得更好的那一件事，再用动态画面证明。",
  },
  Home: {
    en: "Home products win on the before-and-after. We show the daily friction it removes and let the room, not the feature list, carry the pitch.",
    zh: "家居产品靠前后对比取胜。我们呈现它消除的日常麻烦，让真实场景而非功能清单来打动人。",
  },
  EDC: {
    en: "Everyday-carry backers buy into materials, weight, and feel. We shoot it in the hand and in real use so the craft reads in seconds.",
    zh: "EDC 类支持者看重材质、重量与手感。我们拍摄上手与真实使用画面，让做工在几秒内被看懂。",
  },
  Wearable: {
    en: "Wearables live on the body and the data. We balance lifestyle shots with clear UI and metrics so backers trust both the look and the readout.",
    zh: "穿戴设备既贴身又靠数据。我们让生活方式镜头与清晰的界面、指标并重，让支持者既信任外观也信任读数。",
  },
  Photo: {
    en: "Imaging products are judged by their output. We let sample footage and side-by-sides do the talking, with specs as proof rather than the headline.",
    zh: "影像产品由成像质量来评判。我们用样片与对比画面说话，参数只作佐证，而非主角。",
  },
  Audio: {
    en: "Audio is hard to show, so we build the experience visually — the setup, the room, the moment — and pair it with crisp spec callouts.",
    zh: "声音难以直接展示，因此我们用画面构建体验：布置、空间、瞬间，再配上简洁的参数标注。",
  },
  Mobility: {
    en: "Mobility products earn trust through real-world range, speed, and safety. We film them moving in context and keep the numbers honest.",
    zh: "出行类产品靠真实的续航、速度与安全建立信任。我们在真实场景中拍摄其运动状态，并如实呈现数据。",
  },
};

export function categoryAngle(category: Category, locale: Locale): string {
  const angle = CATEGORY_ANGLE[category];
  return locale === "zh" ? angle.zh : angle.en;
}

export type RankedCampaign = { campaign: Campaign; detail: CampaignDetail };

// Campaigns ordered by USD raised (highest first) — for "biggest results"
// showcases like the pitch deck.
export function topRaisedCampaigns(n: number): RankedCampaign[] {
  return CAMPAIGNS.map((campaign) => ({
    campaign,
    detail: CAMPAIGN_DETAILS[campaign.name],
  }))
    .filter((x): x is RankedCampaign => Boolean(x.detail))
    .sort(
      (a, b) =>
        Number(b.detail.stats.raised.replace(/[^0-9.]/g, "")) -
        Number(a.detail.stats.raised.replace(/[^0-9.]/g, "")),
    )
    .slice(0, n);
}

// Chinese blurbs. Descriptive phrases are localized; universal spec tokens
// (IP68, 4K, USB-C, PD140W, DDR5, model numbers) are kept as-is, matching how
// Chinese product pages present them. Pipe separators mirror the EN blurbs.
const CAMPAIGN_BLURBS_ZH: Record<string, string> = {
  "CZUR ET Max": `3800 万像素 | 410 DPI | 侧光补光 | 激光曲面展平技术 | OCR 文字识别 | HDMI 接口 | 支持 Windows、Mac 与 Linux | 数分钟扫描整本书`,
  "AIVELA Ring Pro": `深度睡眠、健康与运动监测 | 触控与手势操作 | AI 播客洞察 | 7 天续航 | IP68 防护 | 无订阅费`,
  FuriHome: `自动清洁、适合多猫、App 控制、无异味，并具备智能安全防护，打造人与猫共居的舒适体验。`,
  ACEELE: `四屏显示 | 4K 超高清分辨率 | 4 个智能功能按键 | 单线多设备连接 | 内置扩展坞与支架`,
  "RING MOUSE": `鼠标属于桌面，戒指属于指尖。而这一枚，恰好能掌控你的整个数字世界。`,
  iCreamlab: `30 分钟自制冰淇淋 | 6-10 份 | 100+ 免费配方 | 无需预冷冻 | 快速制冷 | 工业级压缩机`,
  "ANGLES Disc One": `圆盘驱动的机械跳时腕表，为 Kickstarter 上线打造。`,
  "ZEEL GYROVANT": `旋转的小时与滑行的分钟，演绎机械之舞。`,
  Narwal: `拖地扫地二合一 | 自动洗拖布 | 深度清洁 | 智能建图与导航 | 支持 Wi-Fi | iOS 与 Android App`,
  ZenBowl: `操作简单 | 音量可调 | 定时关机 | 手动模式 | 自动模式 | 小巧机身`,
  "HiveCore Watch": `灵感源自蜂巢几何，搭载游走式小时机芯，并带有穿透黑夜的夜光。`,
  PrintPods: `持久墨盒，几乎可在任意表面长久打印与创作。`,
  "Domitree ALT": `智能升降系统 | 隐藏式洞洞板收纳 | 高度调节 | 内置充电 | 三层工作区 | 灯光等更多功能`,
  "BiirdFlex Lumina": `四面人体工学结构 | 6 种模式 | 16 档力度 | 易于使用 | 可拆卸绑带 | 亲肤材质 | 人人适用`,
  "Smokpub Pro": `全新彩色烟雾 | 一秒出烟 | 6 种木质风味 | 单次充电 110+ 次使用 | 内置点火器 | 10+ 氛围灯 | 无需丁烷`,
  "Indoor Hydroponic Tower": `用智能水培塔全年种植新鲜无农药蔬菜，把绿色生活带进家中。`,
  Welder: `84 键机械键盘，配备 12.8 英寸智能触摸屏、180° 可折叠设计、多达 108 种 RGB 灯效与 6 种语言选项。`,
  "SPLACH Thunder": `极速、卓越舒适、灵活操控，仅 61 磅轻量。Thunder 重新定义电动滑板车体验。`,
  "4URPC Gen3": `6 合 1 设计 | 无线音视频传输 | 无线 1080P 60Hz | 即插即用 | 10Gbps 数据 | 内置 5G-WiFi | SD/TF 卡槽 | 100W PD 3.0`,
  Omibo: `让你喜爱的视频与照片活起来。Omibo：随时随地让你成为焦点的可穿戴数字相册。`,
  "NanoFlow i2 Air": `轻若空气，纳米小巧，自然顺滑。人体工学舒适与极致便携兼得，支持 Windows、Mac、iOS 与 Android。`,
  "Pocket Solar Charger": `像钱包一样折叠，仅重 100g。双口 18W，阳光下随处取电。`,
  TobenONE: `新一代模块化 4 合 1 扩展坞，效率拉满。六个可换模块自由搭配，随时按需升级。`,
  "Pawswing Neo": `全球首款自动猫咪梳毛器 | 毫不费力 | 非电动仿生设计 | 360° 舒适 | 适合各种体型 | 8000+ 铲屎官信赖`,
  BodyPedia: `全球最精准的身体成分分析仪。为健康与健身，在家监测你的身体数据。`,
  "DONGYING A3": `内置 1080P 触摸屏 | Android 9.0 系统 | 自动翻转投影 | 4K 分辨率 | 3000 ISO 流明 | 260° 倾角 | 40-450 英寸画面`,
  "OXS Thunder": `真正杜比全景声® 7.1.2 | 首款卫星颈部音箱 | 内置低音炮 | PS5、Xbox 与 PC | 音乐与影音`,
  KeyGo: `三种灯光模式 | 0-180° 可折叠键盘带触控板 | USB-C 连接 | 支持 Windows、macOS 与 Linux 的副屏`,
  Miniproca: `7 英寸内置屏 | 触摸屏 | AMD Ryzen 9 6900HX 处理器 | DDR5 8/16/32GB | SSD 512GB/1T/2T | 4K 120Hz | 多接口`,
  "Yiida Stick": `让纸质书籍与文档即刻上线。轻松搜索、翻译，甚至复制任何纸面内容。`,
  Koojack: `半导体制冷技术 | 3 秒快速降温 | 智能温控 | 舒适轻量 | 耐用持久`,
  "Chesona H3 Pro": `2TB M.2 SSD 扩展 | 4K HDMI | 剪刀脚按键 | 零延迟 USB 集线 | 装甲级防护 | 极致移动工作站`,
  "AURALUX K8": `终身免费 AI + 贴合耳塞（2 种尺寸）| DeepSeek 驱动 | 100+ 语言 | 40 小时混合续航 | IPX5`,
  "Womier ERA75": `独特设计 | 6 种主题 | 三模连接 | VIA 网页可编程驱动 | 热插拔 | 热插拔旋钮 | Mac 与 Windows | 全铝机身`,
  Kupeeno: `46-149°F 温度调节 | 半导体加热/制冷技术 | 温度监测触摸屏 | 350mL 容量 | 静音运行`,
  "Aerial X": `透明全彩显示屏 | AI 歌词 | 白噪音 | 数字相框 | 氛围灯 | 完美融合音乐与画面`,
  StrucWatches: `旋转时间显示机械腕表 | 弧面蓝宝石 | 瑞士 Super-LumiNova 夜光 | 西铁城 Miyota 8215 机芯 | 钛合金表壳与优质橡胶表带`,
  Camperig: `无论冒险将你带向何方，这款预警设备都让你保持安全。`,
  "Apexel 20-60X": `拍摄震撼的野生动物、演唱会与月亮照片，无需单反。`,
  "ENMESI V50": `210 英寸 AR 显示 | 75g 轻量 | 3000 尼特超亮 | 0-6D 近视调节 | ANC 音频体验`,
  Collinsawr: `2 合 1 | 一键切换模式 | 超紧凑 | 无线 CarPlay 与 Android Auto | 一次插入，长久使用`,
  Zenife: `S35VN 钢材 | 陶瓷轴承 | 原色、阳极氧化与烧蓝处理钛金属`,
  Vistrak: `2K 前录 + 1080P 侧/后录 | 180° 旋转侧摄像头 | 红外夜视 | Wi-Fi 控制 | 紧凑设计 | 3.5 英寸屏幕`,
  MEMOBUS: `释放手机存储：智能家庭照片中心。`,
  VoltBlade: `400W 最大输出 | 24mm 超薄 | PD140W 快充 | 48,000mAh 容量 | 多设备充电 | 支持太阳能`,
  "Driflyco Zero": `四镜头全景视角 | AI 自动追踪 | 磁吸电池组 | 音视频一体 | 蓝牙音箱模式`,
  "SEEPPO AwalkHS": `3 种自适应模式 | 70KG 负载抵消 | 26Nm 助力 | AI 运动引擎 | 99.99% 意图识别准确率 | 3D 贴合设计`,
  LEFU: `8 电极智能体脂秤 | 追踪 58 项身体数据 | 轻松数据管理 | 语音引导`,
};

export function campaignBlurb(name: string, locale: Locale): string | undefined {
  const detail = CAMPAIGN_DETAILS[name];
  if (!detail) return undefined;
  return locale === "zh" ? CAMPAIGN_BLURBS_ZH[name] ?? detail.blurb : detail.blurb;
}

export function totalRaisedUsd(): number {
  return Object.values(CAMPAIGN_DETAILS).reduce(
    (sum, d) => sum + Number(d.stats.raised.replace(/[^0-9.]/g, "")),
    0,
  );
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

// Percent funded. Below 1000% reads as a normal percentage ("765%"); at or
// above 1000% the number is absurd as a percentage, so we render it as a
// funding multiple instead ("18×", "1,129×"). Used by detail cards and pitch.
export function formatPct(n: number): string {
  if (n >= 1000) {
    return `${Math.round(n / 100).toLocaleString("en-US")}×`;
  }
  return `${n.toLocaleString("en-US")}%`;
}

// Funding figures are stored in USD (Kickstarter's usd_pledged). For the
// Chinese locale we convert to CNY at a fixed reference rate, so amounts read
// in the visitor's currency. The rate is approximate and disclosed in the UI.
const CNY_PER_USD = 7.2;

function usdAmount(usd: string): number {
  return Number(usd.replace(/[^0-9.]/g, "")) || 0;
}

// Full amount for stat cards: "$233,083" (en) / "¥1,678,198" (zh).
export function formatMoney(usd: string, locale: Locale): string {
  const n = usdAmount(usd);
  if (locale === "zh") {
    return `¥${Math.round(n * CNY_PER_USD).toLocaleString("en-US")}`;
  }
  return `$${n.toLocaleString("en-US")}`;
}

// Compact amount for card badges: "$233K" / "$1.8M" (en), "¥168万" / "¥1.2亿" (zh).
export function shortMoney(usd: string, locale: Locale): string {
  const n = usdAmount(usd);
  if (locale === "zh") {
    const cny = n * CNY_PER_USD;
    if (cny >= 1e8) return `¥${(cny / 1e8).toFixed(2).replace(/\.?0+$/, "")}亿`;
    if (cny >= 1e4) return `¥${(cny / 1e4).toFixed(cny >= 1e6 ? 0 : 1).replace(/\.0$/, "")}万`;
    return `¥${Math.round(cny).toLocaleString("en-US")}`;
  }
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `$${Math.round(n / 1_000)}K`;
  return `$${n}`;
}
