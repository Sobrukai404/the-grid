/* The Grid | v1.0.0 | Unofficial TRON-inspired Spicetify theme */
(() => {
    "use strict";
    window.__tronGridCleanup?.();
    const defaultScheme = "Flynn";
    const CONFIG = {
        preset: "balanced",
        boot: true,
        city: true,
        cycleGrid: 48,
        hud: true,
        hidePlayerBar: true,
        topbarSchemes: [
            defaultScheme,
            "CLU",
            "Rinzler",
            "Quorra",
            "Ares",
            "Sierra",
            "Thorne",
            "Abraxas",
            "Yori"
        ],
        toast: "auto",
        ambientAfterSec: 90,
        pauseWhenUnfocusedSec: 3,
        adaptiveQuality: true
    };
    const t = {
        low: {
            pulse: false,
            canvasArea: "main",
            canvas: false,
            particles: 0,
            lightCycles: 0,
            visualizer: false,
            fps: 30,
            idleFps: 10,
            renderScale: 0.5,
            particleLinks: false,
            scanlines: false,
            cursorGlow: false,
            cardTilt: false,
            wipeOnNavigate: false,
            clickBursts: false
        },
        balanced: {
            pulse: true,
            canvasArea: "main",
            canvas: true,
            particles: 36,
            lightCycles: 3,
            visualizer: true,
            fps: 30,
            idleFps: 12,
            renderScale: 0.75,
            particleLinks: true,
            scanlines: false,
            cursorGlow: true,
            cardTilt: true,
            wipeOnNavigate: true,
            clickBursts: true
        },
        high: {
            pulse: true,
            canvasArea: "screen",
            canvas: true,
            particles: 80,
            lightCycles: 4,
            visualizer: true,
            fps: 60,
            idleFps: 20,
            renderScale: 1,
            particleLinks: true,
            scanlines: true,
            cursorGlow: true,
            cardTilt: true,
            wipeOnNavigate: true,
            clickBursts: true
        }
    };
    const e = Object.keys(t);
    const o = {
        Flynn: {
            text: "DCF9FF",
            subtext: "91ADB8",
            main: "080E14",
            "main-elevated": "0E1922",
            highlight: "14232E",
            "highlight-elevated": "1B3140",
            sidebar: "0A131B",
            player: "101D26",
            card: "13232D",
            shadow: "000000",
            "selected-row": "244653",
            button: "70E8FF",
            "button-active": "B5F6FF",
            "button-disabled": "344954",
            "tab-active": "173542",
            notification: "164553",
            "notification-error": "FF7040",
            misc: "294652",
            "play-button": "70E8FF",
            "play-button-active": "B5F6FF",
            "progress-fg": "70E8FF",
            "progress-bg": "1C323D",
            heart: "FFB34D",
            "pill-bg": "13232D",
            "radio-btn-active": "70E8FF"
        },
        CLU: {
            text: "FFF1DC",
            subtext: "BCA78E",
            main: "100D09",
            "main-elevated": "191410",
            highlight: "2A1F14",
            "highlight-elevated": "3A2B1B",
            sidebar: "17110C",
            player: "21180F",
            card: "2B2015",
            shadow: "000000",
            "selected-row": "51391D",
            button: "FFB34D",
            "button-active": "FFD99B",
            "button-disabled": "514333",
            "tab-active": "382716",
            notification: "533916",
            "notification-error": "FF6040",
            misc: "493522",
            "play-button": "FFB34D",
            "play-button-active": "FFD99B",
            "progress-fg": "FFB34D",
            "progress-bg": "3A2B1B",
            heart: "70E8FF",
            "pill-bg": "2B2015",
            "radio-btn-active": "FFB34D"
        },
        Rinzler: {
            text: "FFE8DF",
            subtext: "998882",
            main: "0D0402",
            "main-elevated": "130703",
            highlight: "1F0B05",
            "highlight-elevated": "290E07",
            sidebar: "110603",
            player: "1A0904",
            card: "1B0905",
            shadow: "000000",
            "selected-row": "42170B",
            button: "FF5A2C",
            "button-active": "FF9D78",
            "button-disabled": "4C1B0D",
            "tab-active": "240D06",
            notification: "40160B",
            "notification-error": "FFD23F",
            misc: "38140A",
            "play-button": "FF5A2C",
            "play-button-active": "FF9D78",
            "progress-fg": "FF5A2C",
            "progress-bg": "2E1008",
            heart: "FFD23F",
            "pill-bg": "1B0905",
            "radio-btn-active": "FF5A2C"
        },
        Quorra: {
            text: "FFFFFF",
            subtext: "999999",
            main: "0C0D0D",
            "main-elevated": "111313",
            highlight: "1C1E1F",
            "highlight-elevated": "252829",
            sidebar: "0F1011",
            player: "17191A",
            card: "181A1B",
            shadow: "000000",
            "selected-row": "3C4142",
            button: "E8FBFF",
            "button-active": "FFFFFF",
            "button-disabled": "464B4C",
            "tab-active": "202324",
            notification: "3A3F40",
            "notification-error": "FF6B6B",
            misc: "333738",
            "play-button": "E8FBFF",
            "play-button-active": "FFFFFF",
            "progress-fg": "E8FBFF",
            "progress-bg": "2A2D2E",
            heart: "FFE08A",
            "pill-bg": "181A1B",
            "radio-btn-active": "E8FBFF"
        },
        Ares: {
            text: "FFE6E8",
            subtext: "998788",
            main: "0D0304",
            "main-elevated": "130405",
            highlight: "1F0609",
            "highlight-elevated": "29080B",
            sidebar: "110305",
            player: "1A0507",
            card: "1B0507",
            shadow: "000000",
            "selected-row": "420D12",
            button: "FF3347",
            "button-active": "FF8794",
            "button-disabled": "4C0F15",
            "tab-active": "24070A",
            notification: "400D12",
            "notification-error": "FFB020",
            misc: "380B10",
            "play-button": "FF3347",
            "play-button-active": "FF8794",
            "progress-fg": "FF3347",
            "progress-bg": "2E090D",
            heart: "FF8A3D",
            "pill-bg": "1B0507",
            "radio-btn-active": "FF3347"
        },
        Sierra: {
            text: "F1E6FF",
            subtext: "908899",
            main: "09050D",
            "main-elevated": "0D0813",
            highlight: "150D1F",
            "highlight-elevated": "1C1129",
            sidebar: "0C0711",
            player: "120B1A",
            card: "130B1B",
            shadow: "000000",
            "selected-row": "2E1C42",
            button: "B26BFF",
            "button-active": "D7B0FF",
            "button-disabled": "35204C",
            "tab-active": "190F24",
            notification: "2C1B40",
            "notification-error": "FF7040",
            misc: "271838",
            "play-button": "B26BFF",
            "play-button-active": "D7B0FF",
            "progress-fg": "B26BFF",
            "progress-bg": "20132E",
            heart: "70E8FF",
            "pill-bg": "130B1B",
            "radio-btn-active": "B26BFF"
        },
        Thorne: {
            text: "EAF8E5",
            subtext: "A6B8A4",
            main: "080E0A",
            "main-elevated": "101915",
            highlight: "18271D",
            "highlight-elevated": "22372A",
            sidebar: "0B130E",
            player: "101B14",
            card: "142119",
            shadow: "000000",
            "selected-row": "354820",
            button: "B8FF37",
            "button-active": "D8FF8D",
            "button-disabled": "435434",
            "tab-active": "23311B",
            notification: "344524",
            "notification-error": "FF8A56",
            misc: "34473B",
            "play-button": "B8FF37",
            "play-button-active": "D8FF8D",
            "progress-fg": "B8FF37",
            "progress-bg": "2D4232",
            heart: "57E894",
            "pill-bg": "18271D",
            "radio-btn-active": "B8FF37"
        },
        Abraxas: {
            text: "FFF9D8",
            subtext: "BDB58C",
            main: "0F0D06",
            "main-elevated": "171409",
            highlight: "211C0D",
            "highlight-elevated": "302910",
            sidebar: "131006",
            player: "1A1609",
            card: "211B0D",
            shadow: "000000",
            "selected-row": "473B12",
            button: "F9EC27",
            "button-active": "FFF787",
            "button-disabled": "554C25",
            "tab-active": "2C250D",
            notification: "4A3F15",
            "notification-error": "FF7452",
            misc: "524624",
            "play-button": "F9EC27",
            "play-button-active": "FFF787",
            "progress-fg": "F9EC27",
            "progress-bg": "3C331B",
            heart: "FFAB35",
            "pill-bg": "211B0D",
            "radio-btn-active": "F9EC27"
        },
        Yori: {
            text: "FCEAF5",
            subtext: "C2A6B8",
            main: "100910",
            "main-elevated": "190F1C",
            highlight: "28172B",
            "highlight-elevated": "382039",
            sidebar: "140C17",
            player: "1D1120",
            card: "231427",
            shadow: "000000",
            "selected-row": "4D2550",
            button: "FF79C7",
            "button-active": "FFB8E5",
            "button-disabled": "56344C",
            "tab-active": "301932",
            notification: "492449",
            "notification-error": "FF866D",
            misc: "4C2B48",
            "play-button": "FF79C7",
            "play-button-active": "FFB8E5",
            "progress-fg": "FF79C7",
            "progress-bg": "372039",
            heart: "D9A9FF",
            "pill-bg": "231427",
            "radio-btn-active": "FF79C7"
        }
    };
    const cityBackdropSvg = `<svg id="tron-window-backdrop" class="tron-backdrop" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="tron-city-sky" x2="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#03060d"/>
      <stop offset=".59" stop-color="#080e1a"/>
      <stop offset="1" stop-color="#02050a"/>
    </linearGradient>
    <radialGradient id="tron-city-haze" cx=".51" cy=".64" r=".51" gradientTransform="translate(0 .31) scale(1 .52)">
      <stop stop-color="currentColor" stop-opacity=".35"/>
      <stop offset=".48" stop-color="currentColor" stop-opacity=".12"/>
      <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tron-city-metal" x2="1" y2=".25">
      <stop stop-color="#050910"/>
      <stop offset=".55" stop-color="#101c29"/>
      <stop offset=".57" stop-color="#070d16"/>
      <stop offset="1" stop-color="#03060c"/>
    </linearGradient>
    <linearGradient id="tron-city-road" x2="0" y2="1">
      <stop stop-color="#111a28"/>
      <stop offset=".45" stop-color="#060b14"/>
      <stop offset="1" stop-color="#020409"/>
    </linearGradient>
    <linearGradient id="tron-city-horizon" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1920" y2="0">
      <stop stop-color="currentColor" stop-opacity="0"/>
      <stop offset=".48" stop-color="currentColor"/>
      <stop offset=".53" stop-color="#effcff"/>
      <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </linearGradient>
    <pattern id="tron-city-windows" width="22" height="18" patternUnits="userSpaceOnUse">
      <path d="M2 5h7m4 0h3M2 11h4m7 0h6" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2"/>
    </pattern>
    <filter id="tron-city-glow" filterUnits="userSpaceOnUse" x="-36" y="654" width="1992" height="72">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <g id="tron-city-spire">
      <path d="M0 0V-183l16-18v-153l16-20v-91l32-34 32 34v91l18 20v150l20 17V0Z"
            fill="url(#tron-city-metal)" stroke="currentColor" stroke-opacity=".42"/>
      <path d="M27-354h28v153H27zm49 0h28v153H76zM18-175h96v151H18z" fill="url(#tron-city-windows)"/>
      <path d="M64-498v-54M64-464v267M16-200h98M1-173h132M8-29h121M33-371h63"
            fill="none" stroke="currentColor" stroke-opacity=".72"/>
      <path d="M63-505h2v-35h-2zM20-180h94v3H20z" fill="currentColor"/>
      <circle cx="64" cy="-553" r="2" fill="#eaffff"/>
    </g>
    <g id="tron-city-block">
      <path d="M0 0v-166l24-16v-62l19-18h110l19 18v62l21 18V0Z"
            fill="url(#tron-city-metal)" stroke="currentColor" stroke-opacity=".38"/>
      <path d="M34-240h128v45H34zM15-153h163v128H15z" fill="url(#tron-city-windows)"/>
      <path d="M24-181h149M10-163h174M0-48h193M53-262v-28h98v28M52-288h99"
            fill="none" stroke="currentColor" stroke-opacity=".58"/>
      <path d="M43-253h110m-139 214h160" fill="none" stroke="currentColor" stroke-width="2"/>
    </g>
    <g id="tron-city-needle">
      <path d="M0 0v-112l12-25v-217l19-17 16 17v217l13 25V0Z"
            fill="url(#tron-city-metal)" stroke="currentColor" stroke-opacity=".48"/>
      <path d="M18-337h23v189H18zM11-110h38v90H11z" fill="url(#tron-city-windows)"/>
      <path d="M31-371v-36M12-137h35M5-103h49M32-350v202" fill="none" stroke="currentColor" stroke-opacity=".8"/>
      <circle cx="31" cy="-408" r="2" fill="currentColor"/>
    </g>
  </defs>
  <path d="M0 0h1920v1080H0z" fill="url(#tron-city-sky)"/>
  <path class="tron-city-haze" d="M0 0h1920v1080H0z" fill="url(#tron-city-haze)"/>
  <g fill="currentColor">
    <path d="M0 170h234l52 52h157m1434-35h-226l-65 65h-113M0 203h174l72 72h147m1527-44h-196l-74 74h-114"
          fill="none" stroke="currentColor" stroke-opacity=".11"/>
    <path d="M181 112h8v2h-8zM492 161h6v2h-6zM732 221h4v2h-4zM1084 116h4v2h-4zM1387 167h6v2h-6zM1641 123h8v2h-8z" opacity=".42"/>
  </g>
  <path d="M0 688V503h54v-34h34v43h42v-61h34v-52h26v94h32v-35h54v93h49v-122h34v36h49v70h48v-37h55v58h42v-93h34v-31h26v27h26v81h36v-68h32v39h37v-70h44v99h33v-64h30v-26h22v42h34v64h34v-71h34v19h25v-45h42v95h47v-61h43v-36h26v24h42v-23h39v66h47v-102h32v-49h21v57h50v63h37v-34h44v-56h27v-41h28v69h42v31h41v-65h36v-39h23v56h48v-64h30v115h52v-35h40v23h47v-45h36V690H0Z"
        fill="#0b1521" stroke="currentColor" stroke-opacity=".25" stroke-width="1.5"/>
  <g opacity=".47">
    <use href="#tron-city-block" transform="translate(212 679) scale(.87 .78)"/>
    <use href="#tron-city-needle" transform="translate(450 678) scale(.88 .76)"/>
    <use href="#tron-city-block" transform="translate(559 679) scale(.72 .53)"/>
    <use href="#tron-city-spire" transform="translate(731 680) scale(.57 .48)"/>
    <use href="#tron-city-block" transform="translate(856 680) scale(.6 .38)"/>
    <use href="#tron-city-needle" transform="translate(1012 680) scale(.7 .45)"/>
    <use href="#tron-city-block" transform="translate(1082 680) scale(.66 .54)"/>
    <use href="#tron-city-needle" transform="translate(1266 677) scale(.74 .7)"/>
    <use href="#tron-city-block" transform="translate(1410 679) scale(.9 .76)"/>
  </g>
  <g>
    <use href="#tron-city-block" transform="translate(-65 697) scale(1.48 1.05)"/>
    <use href="#tron-city-spire" transform="translate(82 693) scale(1.1 1.07)"/>
    <use href="#tron-city-needle" transform="translate(269 692) scale(1.05 .93)"/>
    <use href="#tron-city-block" transform="translate(347 689) scale(.88 .52)"/>
    <use href="#tron-city-block" transform="translate(1387 689) scale(.84 .56)"/>
    <use href="#tron-city-spire" transform="translate(1543 693) scale(1.22 1.02)"/>
    <use href="#tron-city-needle" transform="translate(1714 692) scale(1.26 .91)"/>
    <use href="#tron-city-block" transform="translate(1794 697) scale(1.21 1.14)"/>
  </g>
  <path d="M0 689h1920v391H0z" fill="url(#tron-city-road)"/>
  <g fill="none" stroke="currentColor" opacity=".24">
    <path d="M960 681-520 1080m1480-399L-43 1080m1003-399L289 1080m671-399L556 1080m404-399-205 399m205-399v399m0-399 205 399m-205-399 404 399m-404-399 671 399m-671-399 1003 399m-1003-399 1480 399"/>
    <path d="M0 700h1920M0 714h1920M0 729h1920M0 750h1920M0 776h1920M0 809h1920M0 850h1920M0 905h1920M0 973h1920M0 1061h1920"/>
  </g>
  <g class="tron-city-lights" fill="none">
    <path d="M0 690h1920" stroke="url(#tron-city-horizon)" stroke-width="9" filter="url(#tron-city-glow)"/>
    <path d="M0 690h1920" stroke="url(#tron-city-horizon)" stroke-width="1.5"/>
    <path d="m-44 1038 567-219h165l179-97m1100 300-504-207h-189l-214-93"
          stroke="currentColor" stroke-width="2" opacity=".43"/>
    <path d="m27 1038 502-201h173l112-59m1030 235-405-177h-172l-121-52"
          stroke="var(--tron-scene-secondary)" stroke-width="1.4" opacity=".48"/>
  </g>
</svg>`;

    const arenaBackdropSvg = `<svg class="tron-backdrop" viewBox="0 0 1920 1080" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="tron-arena-sky" x2="1" y2=".65">
      <stop stop-color="#0a1421"/>
      <stop offset=".56" stop-color="#050913"/>
      <stop offset="1" stop-color="#02060a"/>
    </linearGradient>
    <linearGradient id="tron-arena-light" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1920" y2="0">
      <stop stop-color="currentColor" stop-opacity="0"/>
      <stop offset=".32" stop-color="currentColor"/>
      <stop offset=".55" stop-color="#effcff"/>
      <stop offset=".82" stop-color="currentColor"/>
      <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="tron-arena-floor" x2="0" y2="1">
      <stop stop-color="#101a28"/>
      <stop offset="1" stop-color="#02050c"/>
    </linearGradient>
    <linearGradient id="tron-arena-shade">
      <stop offset=".38" stop-color="#02050a" stop-opacity="0"/>
      <stop offset="1" stop-color="#02050a" stop-opacity=".78"/>
    </linearGradient>
    <filter id="tron-arena-bloom" x="-22%" y="-30%" width="144%" height="160%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="tron-arena-horizon-glow" filterUnits="userSpaceOnUse" x="-42" y="711" width="2004" height="84">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <path id="tron-arena-trails" d="M-102 1040 384 924h312l231-106 60-65m1016 304-535-128h-225l-186-112-70-64"/>
  </defs>
  <path d="M0 0h1920v1080H0z" fill="url(#tron-arena-sky)"/>
  <g fill="none" stroke="currentColor">
    <path d="m-85 260 237-235h1091l230 188h529M-55 296 179 60h1043l227 188h553M-60 332 198 95h1009l228 188h568"
          stroke-opacity=".17"/>
    <path d="m0 285 203-204h329m612-29h88l123 102m160 119h396M0 603l177 141h143m960 0h304l337-248"
          stroke-opacity=".4" stroke-width="1.7"/>
    <path d="M0 369h106l79-78h79m-264 115h123l78-76m1080-2h277l245-178h117m-472 237h195l173-115h104"
          stroke-opacity=".2"/>
    <path d="M30 187h134m364-72h343m446 0h186m199 205h182M42 687h146m1438 5h265"
          stroke-opacity=".35" stroke-width="2" stroke-dasharray="21 8 3 8"/>
  </g>
  <path d="M0 753h1920v327H0z" fill="url(#tron-arena-floor)"/>
  <g fill="none" stroke="currentColor" opacity=".24">
    <path d="M987 753-920 1080m1907-327L-437 1080m1424-327L-32 1080m1019-327-669 327m669-327-393 327m393-327-184 327m184-327v327m0-327 183 327m-183-327 400 327m-400-327 669 327m-669-327 995 327"/>
    <path d="M0 761h1920M0 773h1920M0 788h1920M0 807h1920M0 832h1920M0 866h1920M0 912h1920M0 974h1920M0 1059h1920"/>
  </g>
  <g fill="none" opacity=".67">
    <path d="M0 753h1920" stroke="url(#tron-arena-light)" stroke-width="13" filter="url(#tron-arena-horizon-glow)"/>
    <path d="M0 753h1920" stroke="url(#tron-arena-light)" stroke-width="1.7"/>
    <use href="#tron-arena-trails" stroke="currentColor" stroke-width="9" filter="url(#tron-arena-bloom)"/>
    <use href="#tron-arena-trails" stroke="currentColor" stroke-width="2.3"/>
    <path d="m-115 1016 476-112h317l205-86m1072 198-466-109h-238l-155-86"
          stroke="var(--tron-scene-secondary)" stroke-width="1.5"/>
  </g>
  <path d="M0 0h1920v1080H0z" fill="url(#tron-arena-shade)"/>
</svg>`;

    const backdropStyles = `
.tron-backdrop {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--grid-light, #70e8ff);
  --tron-scene-secondary: rgb(var(--grid-rgb2, 100, 158, 255));
  pointer-events: none;
  user-select: none;
}
#tron-window-backdrop {
  position: fixed;
  z-index: 0;
}
body.tron-has-backdrop .Root__top-container {
  background: transparent !important;
}
body.tron-has-backdrop .Root__main-view {
  background-color: transparent !important;
}
.tron-pip-player > .tron-backdrop {
  z-index: -1;
}
.tron-pip-player:not(.tron-fullscreen) > .tron-backdrop {
  opacity: .66;
}
.tron-fullscreen > .tron-backdrop {
  position: fixed;
}
`;

    function renderArenaBackdrop(surface) {
        return arenaBackdropSvg.replaceAll("tron-arena-", "tron-arena-" + surface + "-");
    }

    const n = [];
    let i = false;
    const a = (t, e) => (e || document).querySelector(t);
    const s = Math.PI * 2;
    const l = (t, e) => t + Math.random() * (e - t);
    const c = (t, e) => Math.floor(l(t, e + 1));
    const d = (t, e, o) => Math.max(e, Math.min(o, t));
    const u = (t, e, o) => t + (e - t) * o;
    const M = (t) => new Promise((e) => setTimeout(e, t));
    const h = (t, e, o, r) => {
        t.addEventListener(e, o, r);
        n.push(() => t.removeEventListener(e, o, r));
    };
    const f = (t, e) => {
        const o = setInterval(t, e);
        n.push(() => clearInterval(o));
        return o;
    };
    const pendingTimeouts = new Set();
    function scheduleTimeout(callback, delay) {
        const timeout = setTimeout(() => {
            pendingTimeouts.delete(timeout);
            callback();
        }, delay);
        pendingTimeouts.add(timeout);
    }
    const H = matchMedia("(prefers-reduced-motion: reduce)");
    const y = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
    const g = (t) => {
        try {
            Spicetify.showNotification(t);
        } catch (t) { }
    };
    const m = {
        get(t, e) {
            try {
                const o = localStorage.getItem("tron5:" + t);
                return o === null ? e : JSON.parse(o);
            } catch (t) {
                return e;
            }
        },
        set(t, e) {
            try {
                localStorage.setItem("tron5:" + t, JSON.stringify(e));
            } catch (t) { }
        }
    };
    const v = new Map();
    const b = (t, e, o) => {
        if (v.get(t) !== o) {
            e(o);
            v.set(t, o);
        }
    };
    const x = (t, e) => {
        if (!t) return;
        const o = Math.round(e * 20);
        if (t._o !== o) {
            t._o = o;
            t.style.opacity = (o / 20).toFixed(2);
        }
    };
    const V = { c: [112, 232, 255], c2: [255, 179, 77], w: [220, 249, 255] };
    const w = (t, e) => `rgba(${t[0]},${t[1]},${t[2]},${e})`;
    function F() {
        const t = getComputedStyle(document.documentElement);
        const e = (e) =>
            t
                .getPropertyValue(e)
                .split(",")
                .map((t) => parseInt(t, 10));
        const o = (t) => t.length === 3 && t.every((t) => !isNaN(t));
        const r = e("--spice-rgb-button"),
            n = e("--spice-rgb-heart"),
            i = e("--spice-rgb-text");
        if (o(r)) V.c = r;
        if (o(n)) V.c2 = n;
        if (o(i)) V.w = i;
    }
    const S = {
        enabled: m.get("fx", true) !== false,
        playing: false,
        focused: true,
        mouse: { x: -9999, y: -9999 },
        beat: 0,
        bar: 0,
        level: 0.15,
        quality: 1,
        lastMove: performance.now()
    };
    let C = m.get("preset", CONFIG.preset);
    if (!t[C]) C = "balanced";
    let A = () => { };
    function k(e, o) {
        C = e;
        Object.assign(CONFIG, t[e]);
        m.set("preset", e);
        const r = document.body;
        r.classList.toggle("tron-low", e === "low");
        r.classList.toggle("tron-no-scan", !CONFIG.scanlines);
        r.classList.toggle("tron-no-cursor", !CONFIG.cursorGlow);
        r.classList.toggle("tron-no-canvas", !CONFIG.canvas);
        S.quality = 1;
        A();
        if (!o) g("DESEMPENHO: " + e.toUpperCase());
    }
    const L = () => S.enabled && CONFIG.canvas && !H.matches;
    const B = () => S.enabled && !H.matches;
    const E = Object.keys(o[defaultScheme]);
    const T = ["AUTO", ...Object.keys(o)];
    let P = m.get("scheme", "AUTO");
    if (P === "Grid") P = defaultScheme;
    if (P === "Sark") P = "Sierra";
    if (!T.includes(P)) P = "AUTO";
    let R = null,
        D = null;
    function O(t) {
        const e = document.documentElement;
        if (t === "AUTO" || !o[t]) {
            E.forEach((t) => {
                e.style.removeProperty("--spice-" + t);
                e.style.removeProperty("--spice-rgb-" + t);
            });
            t = "AUTO";
        } else {
            for (const [r, n] of Object.entries(o[t])) {
                e.style.setProperty("--spice-" + r, "#" + n);
                e.style.setProperty(
                    "--spice-rgb-" + r,
                    `${parseInt(n.slice(0, 2), 16)},${parseInt(n.slice(2, 4), 16)},${parseInt(n.slice(4, 6), 16)}`
                );
            }
        }
        P = t;
        m.set("scheme", t);
        document.documentElement.dataset.tronDiscScheme = (
            N() === "AUTO" ? defaultScheme : N()
        ).toLowerCase();
        F();
        q();
    }
    function N() {
        if (P !== "AUTO") return P;
        const t = getComputedStyle(document.documentElement)
            .getPropertyValue("--spice-button")
            .trim()
            .replace("#", "")
            .toUpperCase();
        return (
            Object.keys(o).find((e) => o[e].button.toUpperCase() === t) ||
            "AUTO"
        );
    }
    function q() {
        const scheme = N();
        if (D) D.value = scheme === "AUTO" ? defaultScheme : scheme;
        try {
            if (R) R.label = "Esquema: " + scheme;
        } catch (t) { }
    }
    let I;
    function _(t) {
        const e = document.documentElement;
        const o = () => {
            O(t);
            g("ESQUEMA: " + t.toUpperCase());
        };
        if (I) return;
        if (!B() || !document.startViewTransition || document.hidden)
            return o();
        e.classList.add("tron-shift");
        try {
            I = document.startViewTransition(o);
            I.ready.catch(() => { });
            I.finished.then(r, r);
        } catch {
            r();
            o();
        }
        function r() {
            e.classList.remove("tron-shift");
            I = null;
        }
    }
    function z() {
        _(T[(T.indexOf(P) + 1) % T.length]);
    }
    function G() {
        const t = CONFIG.topbarSchemes.filter((t) => o[t]);
        if (!t.length) return;
        _(t[(t.indexOf(N()) + 1) % t.length]);
    }
    O(P);
    window.__tronSetScheme = (name) => {
        const requested = String(name).toLowerCase();
        const scheme =
            requested === "grid"
                ? defaultScheme
                : Object.keys(o).find((key) => key.toLowerCase() === requested);
        if (scheme) O(scheme);
    };
    async function U() {
        try {
            const t = await Promise.race([
                Spicetify.CosmosAsync.get("https://api.spotify.com/v1/me"),
                new Promise((t, e) => setTimeout(e, 1400))
            ]);
            return String(t.display_name || "USER").toUpperCase();
        } catch (t) {
            return "USER";
        }
    }
    async function W() {
        if (!CONFIG.boot || H.matches) return;
        try {
            if (sessionStorage.getItem("tron5:booted")) return;
            sessionStorage.setItem("tron5:booted", "1");
        } catch (t) { }
        const t = document.createElement("div");
        t.id = "tron-boot";
        t.setAttribute("aria-hidden", "true");
        t.innerHTML =
            '<div class="logo">THE GRID<small>V1.0.0</small></div><pre></pre><div class="meter"><i></i></div><div class="skip">CLIQUE PARA PULAR</div>';
        document.body.appendChild(t);
        n.push(() => t.remove());
        let e = false;
        t.addEventListener("click", () => {
            e = true;
        });
        const o = (t) => (e ? Promise.resolve() : M(t));
        const r = a("pre", t),
            s = a(".meter i", t);
        const l = await U();
        const c = [
            "> ENCOM OS 12.0.4  //  SECTOR 7",
            "> MOUNTING THE GRID .................. OK",
            "> LOADING IDENTITY DISC .............. OK",
            "> SYNCING LIGHT CYCLES ............... OK",
            "> AUDIO TELEMETRY .................... ONLINE",
            "> USER " + l + "  //  ACCESS GRANTED",
            "> GRID LINK ESTABLISHED"
        ];
        for (let t = 0; t < c.length && !e && !i; t++) {
            for (const o of c[t]) {
                if (e || i) break;
                r.textContent += o;
                await M(6);
            }
            r.textContent += "\n";
            s.style.width = Math.round(((t + 1) / c.length) * 100) + "%";
            await o(100);
        }
        if (e) {
            r.textContent = c.join("\n");
            s.style.width = "100%";
        }
        await o(420);
        t.classList.add("out");
        await M(650);
        t.remove();
    }
    const $ = document.createElement("div");
    $.id = "tron-fx";
    $.setAttribute("aria-hidden", "true");
    $.innerHTML =
        '<canvas id="tron-canvas"></canvas><div id="tron-cursor"></div><div id="tron-scanlines"></div>' +
        '<i class="tron-corner tl"></i><i class="tron-corner tr"></i><i class="tron-corner bl"></i><i class="tron-corner br"></i>' +
        '<div id="tron-wipe"></div><div id="tron-toast"><span class="tron-toast-label"></span><b class="tron-toast-title"></b><span class="tron-toast-sub"></span></div>';
    const Y = $.querySelector("#tron-canvas");
    const j = Y.getContext("2d");
    const X = $.querySelector("#tron-cursor"),
        K = $.querySelector("#tron-wipe"),
        Q = $.querySelector("#tron-toast");
    const J = { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight };
    let Z = J.w,
        tt = J.h,
        et = 1;
    function ot() {
        Z = Math.max(1, Math.round(J.w));
        tt = Math.max(1, Math.round(J.h));
        et =
            CONFIG.renderScale *
            Math.min(window.devicePixelRatio || 1, 1) *
            (S.quality < 0.5 ? 0.8 : 1);
        Y.width = Math.max(1, Math.floor(Z * et));
        Y.height = Math.max(1, Math.floor(tt * et));
        Y.style.left = Math.round(J.x) + "px";
        Y.style.top = Math.round(J.y) + "px";
        Y.style.width = Z + "px";
        Y.style.height = tt + "px";
        j.setTransform(et, 0, 0, et, 0, 0);
    }
    function rt(t) {
        const e =
            CONFIG.canvasArea === "main" ? canvasMainView || a(".Root__main-view") : null;
        let o = 0,
            r = 0,
            n = window.innerWidth,
            i = window.innerHeight;
        if (e) {
            const t = e.getBoundingClientRect();
            o = t.left;
            r = t.top;
            n = t.width;
            i = t.height;
        }
        const s =
            Math.abs(o - J.x) > 1 ||
            Math.abs(r - J.y) > 1 ||
            Math.abs(n - J.w) > 1 ||
            Math.abs(i - J.h) > 1;
        J.x = o;
        J.y = r;
        J.w = n;
        J.h = i;
        if (s || t) ot();
    }
    A = () => rt(true);
    h(window, "resize", () => rt(true));
    let cityBackdrop = null;
    let canvasMainView = null;
    let canvasViewObserver = null;
    let cityLights = null;
    let cityHaze = null;

    function mountWindowBackdrop() {
        if (!CONFIG.city) return;
        const mainView = a(".Root__main-view");
        if (mainView !== canvasMainView) {
            canvasViewObserver?.disconnect();
            canvasMainView = mainView;
            if (mainView && window.ResizeObserver) {
                canvasViewObserver = new ResizeObserver(() => rt());
                canvasViewObserver.observe(mainView);
            }
            rt();
        }
        if (cityBackdrop?.isConnected) return;
        document.body.insertAdjacentHTML("afterbegin", cityBackdropSvg);
        cityBackdrop = document.getElementById("tron-window-backdrop");
        cityLights = cityBackdrop.querySelector(".tron-city-lights");
        cityHaze = cityBackdrop.querySelector(".tron-city-haze");
        document.body.classList.add("tron-has-backdrop");
    }
    const ut = [
        [".Root__main-view", "h edge-t"],
        [".Root__nav-bar", "v edge-r"],
        [".Root__right-sidebar", "v edge-l rev"],
        [".Root__now-playing-bar", "h edge-t rev"]
    ];
    function Mt() {
        for (const [t, e] of ut) {
            const o = a(t);
            if (o && !o.querySelector(":scope > .tron-runner")) {
                const t = document.createElement("i");
                t.className = "tron-runner " + e;
                t.setAttribute("aria-hidden", "true");
                t.innerHTML = "<b></b>";
                o.appendChild(t);
            }
        }
    }
    const ht = 80,
        ft = 4;
    const pt = [],
        Ht = [];
    function yt(t, e) {
        t.x = l(0, Z);
        t.y = e ? l(0, tt) : tt + 12;
        t.vx = l(-0.12, 0.12);
        t.vy = -l(0.18, 0.75);
        t.r = l(0.7, 2.3);
        t.tw = l(0, s);
        t.ts = l(0.015, 0.05);
        const o = Math.random();
        t.kind = o < 0.16 ? "bit" : o < 0.24 ? "ring" : "dot";
        t.alt = Math.random() < 0.22;
        return t;
    }
    for (let t = 0; t < ht; t++) pt.push(yt({}, true));
    const gt = () => Math.floor(Math.min(CONFIG.particles, ht) * S.quality);
    function mt(t) {
        const e = 1 + S.level * 1.8 + S.beat * 1.2,
            o = S.mouse.x - J.x,
            r = S.mouse.y - J.y,
            n = gt();
        for (let i = 0; i < n; i++) {
            const n = pt[i];
            n.x += (n.vx + Math.sin(n.tw) * 0.08) * t;
            n.y += n.vy * e * t;
            n.tw += n.ts * t;
            const a = n.x - o,
                s = n.y - r,
                l = a * a + s * s;
            if (l < 19600) {
                const e = Math.sqrt(l) || 1,
                    o = (1 - e / 140) * 2.2;
                n.x += (a / e) * o * t;
                n.y += (s / e) * o * t;
            }
            if (n.y < -14 || n.x < -14 || n.x > Z + 14) yt(n, false);
        }
        for (let e = Ht.length - 1; e >= 0; e--) {
            const o = Ht[e];
            o.x += o.vx * t;
            o.y += o.vy * t;
            o.vx *= 0.96;
            o.vy = o.vy * 0.96 + 0.05 * t;
            o.life -= 0.022 * t;
            if (o.life <= 0) {
                Ht[e] = Ht[Ht.length - 1];
                Ht.pop();
            }
        }
    }
    function vt() {
        const t = V.c,
            e = V.c2,
            o = gt();
        j.globalCompositeOperation = "lighter";
        if (CONFIG.particleLinks && S.quality >= 0.7 && o > 1) {
            j.lineWidth = 1;
            for (let e = 0; e < o; e++) {
                const r = pt[e];
                for (let n = e + 1; n < o; n++) {
                    const e = pt[n],
                        o = r.x - e.x,
                        i = r.y - e.y,
                        a = o * o + i * i;
                    if (a < 6400) {
                        j.strokeStyle = w(t, (1 - Math.sqrt(a) / 80) * 0.22);
                        j.beginPath();
                        j.moveTo(r.x, r.y);
                        j.lineTo(e.x, e.y);
                        j.stroke();
                    }
                }
            }
        }
        for (let r = 0; r < o; r++) {
            const o = pt[r],
                n = o.alt ? e : t,
                i = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(o.tw));
            if (o.kind === "dot") {
                j.fillStyle = w(n, i);
                j.beginPath();
                j.arc(o.x, o.y, o.r, 0, s);
                j.fill();
                j.fillStyle = w(n, i * 0.18);
                j.beginPath();
                j.arc(o.x, o.y, o.r * 4, 0, s);
                j.fill();
            } else if (o.kind === "bit") {
                j.strokeStyle = w(n, i);
                j.lineWidth = 1.2;
                j.beginPath();
                j.moveTo(o.x, o.y);
                j.lineTo(o.x, o.y + o.r * 7);
                j.stroke();
                j.fillStyle = w(V.w, i);
                j.fillRect(o.x - 1, o.y - 1, 2, 2);
            } else {
                j.strokeStyle = w(n, i * 0.8);
                j.lineWidth = 1;
                j.beginPath();
                j.arc(o.x, o.y, o.r * 3 + S.beat * 3, 0, s);
                j.stroke();
            }
        }
        if (Ht.length) {
            j.lineWidth = 1.6;
            for (const o of Ht) {
                j.strokeStyle = w(o.alt ? e : t, o.life);
                j.beginPath();
                j.moveTo(o.x, o.y);
                j.lineTo(o.x - o.vx * 2.4, o.y - o.vy * 2.4);
                j.stroke();
            }
        }
        j.globalCompositeOperation = "source-over";
    }
    function bt(t, e, o) {
        if (Ht.length > 160) return;
        for (let r = 0; r < (o || 22); r++) {
            const o = l(0, s),
                r = l(1.2, 5.5);
            Ht.push({
                x: t,
                y: e,
                vx: Math.cos(o) * r,
                vy: Math.sin(o) * r,
                life: 1,
                alt: Math.random() < 0.3
            });
        }
    }
    function xt(t, e) {
        const o = document.createElement("div");
        o.className = "tron-ripple";
        o.style.left = t + "px";
        o.style.top = e + "px";
        document.body.appendChild(o);
        setTimeout(() => o.remove(), 800);
    }
    class Vt {
        constructor(t) {
            this.alt = t % 2 === 1;
            this.spawn();
        }
        spawn() {
            const t = CONFIG.cycleGrid,
                e = Math.max(3, Math.ceil(Z / t)),
                o = Math.max(3, Math.ceil(tt / t));
            const r = c(0, 3);
            if (r === 0) {
                this.gx = -1;
                this.gy = c(1, o - 1);
                this.dx = 1;
                this.dy = 0;
            } else if (r === 1) {
                this.gx = e + 1;
                this.gy = c(1, o - 1);
                this.dx = -1;
                this.dy = 0;
            } else if (r === 2) {
                this.gx = c(1, e - 1);
                this.gy = -1;
                this.dx = 0;
                this.dy = 1;
            } else {
                this.gx = c(1, e - 1);
                this.gy = o + 1;
                this.dx = 0;
                this.dy = -1;
            }
            this.p = 0;
            this.speed = l(0.045, 0.095);
            this.maxLen = l(220, 520);
            this.turnIn = c(2, 9);
            this.pts = [{ x: this.gx * t, y: this.gy * t }];
            this.head = { x: this.gx * t, y: this.gy * t };
            this.dead = false;
            this.trail = null;
        }
        step(t) {
            const e = CONFIG.cycleGrid;
            if (this.dead) {
                this.maxLen -= 9 * t;
                if (this.maxLen <= 0) this.spawn();
            } else {
                this.p += this.speed * (1 + S.beat * 0.9 + S.level * 0.6) * t;
                while (this.p >= 1) {
                    this.p -= 1;
                    this.gx += this.dx;
                    this.gy += this.dy;
                    if (--this.turnIn <= 0) {
                        this.pts.push({ x: this.gx * e, y: this.gy * e });
                        if (Math.random() < 0.5) {
                            const t = this.dx;
                            this.dx = -this.dy;
                            this.dy = t;
                        } else {
                            const t = this.dx;
                            this.dx = this.dy;
                            this.dy = -t;
                        }
                        this.turnIn = c(2, 10);
                    }
                }
                this.head.x = (this.gx + this.dx * this.p) * e;
                this.head.y = (this.gy + this.dy * this.p) * e;
                if (
                    this.head.x < -e * 3 ||
                    this.head.x > Z + e * 3 ||
                    this.head.y < -e * 3 ||
                    this.head.y > tt + e * 3
                ) {
                    if (this.pts.length > 1) this.dead = true;
                }
            }
            this.trim();
        }
        trim() {
            const t = this.pts.concat([this.head]);
            let e = Math.max(0, this.maxLen);
            const o = [t[t.length - 1]];
            for (let r = t.length - 1; r > 0; r--) {
                const n = t[r],
                    i = t[r - 1],
                    a = Math.hypot(n.x - i.x, n.y - i.y);
                if (a >= e) {
                    const t = a ? e / a : 0;
                    o.push({
                        x: n.x + (i.x - n.x) * t,
                        y: n.y + (i.y - n.y) * t
                    });
                    break;
                }
                e -= a;
                o.push(i);
            }
            this.trail = o;
            this.pts = o.slice(1).reverse();
        }
        draw(t, e) {
            const o = this.alt ? V.c2 : V.c,
                r = this.trail;
            if (!r || r.length < 2) return;
            let n = 0;
            for (let i = 0; i < r.length - 1; i++) {
                const a = r[i],
                    s = r[i + 1],
                    l = Math.hypot(a.x - s.x, a.y - s.y);
                const c = 1 - d((n + l / 2) / (this.maxLen || 1), 0, 1);
                if (e) {
                    t.strokeStyle = w(o, 0.16 * c);
                    t.lineWidth = 7;
                    t.beginPath();
                    t.moveTo(a.x, a.y);
                    t.lineTo(s.x, s.y);
                    t.stroke();
                }
                t.strokeStyle = w(o, 0.95 * c);
                t.lineWidth = 2;
                t.beginPath();
                t.moveTo(a.x, a.y);
                t.lineTo(s.x, s.y);
                t.stroke();
                n += l;
            }
            if (!this.dead) {
                t.fillStyle = "rgba(255,255,255,.95)";
                t.fillRect(this.head.x - 2.5, this.head.y - 2.5, 5, 5);
            }
        }
    }
    const wt = [];
    for (let t = 0; t < ft; t++) wt.push(new Vt(t));
    function Ft(t) {
        const e = Math.min(ft, Math.ceil(CONFIG.lightCycles * S.quality));
        if (!e) return;
        j.save();
        j.globalCompositeOperation = "lighter";
        j.globalAlpha = 0.6;
        j.lineCap = "round";
        j.lineJoin = "round";
        for (let o = 0; o < e; o++) {
            wt[o].step(t);
            wt[o].draw(j, S.quality >= 0.7);
        }
        j.restore();
    }
    const St = 64;
    const Ct = new Float32Array(St),
        At = new Float32Array(St),
        kt = new Float32Array(St);
    const Lt = {
        seg: [],
        beats: [],
        bars: [],
        si: 0,
        bi: 0,
        ri: 0,
        lastBeat: -1,
        lastBar: -1,
        token: 0,
        tempo: 0,
        key: -1,
        mode: 1,
        analyzed: false,
        sim: 0
    };
    async function Bt(t) {
        const e = ++Lt.token;
        Lt.seg = [];
        Lt.beats = [];
        Lt.bars = [];
        Lt.si = Lt.bi = Lt.ri = 0;
        Lt.lastBeat = Lt.lastBar = -1;
        Lt.tempo = 0;
        Lt.key = -1;
        Lt.analyzed = false;
        if (!t || !Spicetify.getAudioData) return;
        try {
            const o = await Spicetify.getAudioData(t);
            if (i || e !== Lt.token) return;
            if (Array.isArray(o?.segments) && o.segments.length) {
                Lt.seg = o.segments;
                Lt.beats = o.beats || [];
                Lt.bars = o.bars || [];
                Lt.tempo = o.track?.tempo || 0;
                Lt.key = o.track?.key ?? -1;
                Lt.mode = o.track?.mode ?? 1;
                Lt.analyzed = true;
            }
        } catch (t) { }
    }
    function audioSegmentIndex(segments, currentIndex, progress) {
        const current = segments[currentIndex];
        const next = segments[currentIndex + 1];
        if (current?.start <= progress && (!next || next.start > progress)) {
            return currentIndex;
        }
        return Math.max(0, lastStartedIndex(segments, progress));
    }
    function Tt(t, e, o) {
        let r = false,
            n = false,
            i = 0.1;
        if (S.playing && Lt.analyzed) {
            const t = o / 1e3;
            Lt.si = audioSegmentIndex(Lt.seg, Lt.si, t);
            const a = Lt.seg[Lt.si],
                s = Lt.seg[Lt.si + 1];
            const l = t - a.start,
                c = a.loudness_max_time || 0.01,
                M = a.duration || 0.2;
            const h = s ? s.loudness_start : -60;
            const f =
                l < c
                    ? u(a.loudness_start, a.loudness_max, d(l / c, 0, 1))
                    : u(
                        a.loudness_max,
                        h,
                        d((l - c) / Math.max(0.01, M - c), 0, 1)
                    );
            i = Math.pow(d((f + 48) / 48, 0, 1), 1.5);
            const p = a.pitches || [];
            for (let t = 0; t < St; t++) {
                const o = t / (St - 1),
                    r = o * 11,
                    n = Math.floor(r),
                    a = Math.min(11, n + 1);
                kt[t] =
                    i *
                    (0.16 + 0.84 * u(p[n] || 0, p[a] || 0, r - n)) *
                    (1 - o * 0.3) *
                    (0.9 + 0.1 * Math.sin(e * 0.012 + t * 1.7));
            }
            Lt.bi = audioSegmentIndex(Lt.beats, Lt.bi, t);
            if (Lt.beats.length && Lt.bi !== Lt.lastBeat) {
                Lt.lastBeat = Lt.bi;
                r = true;
            }
            Lt.ri = audioSegmentIndex(Lt.bars, Lt.ri, t);
            if (Lt.bars.length && Lt.ri !== Lt.lastBar) {
                Lt.lastBar = Lt.ri;
                n = true;
            }
        } else if (S.playing) {
            const t = (e / 1e3) * (118 / 60);
            const o = t % 1;
            if (o < Lt.sim) {
                r = true;
                if ((t | 0) % 4 === 0) n = true;
            }
            Lt.sim = o;
            const a = Math.pow(1 - o, 3);
            i = 0.45 + 0.3 * a;
            for (let t = 0; t < St; t++)
                kt[t] =
                    (0.14 +
                        0.5 *
                        (0.5 +
                            0.5 *
                            Math.sin(
                                e * 0.004 * (1 + (t % 7) * 0.21) +
                                t * 0.9
                            ))) *
                    (0.6 + 0.4 * a);
        } else {
            for (let t = 0; t < St; t++)
                kt[t] = 0.035 + 0.025 * Math.sin(e * 0.002 + t * 0.5);
        }
        S.level += (i - S.level) * 0.2;
        const a = Math.min(t, 2);
        for (let e = 0; e < St; e++) {
            const o = Ct[e];
            Ct[e] = o + (kt[e] - o) * (kt[e] > o ? 0.5 : 0.14) * a;
            At[e] = Math.max(Ct[e], At[e] - 0.006 * t);
        }
        S.beat = r ? 1 : S.beat * Math.pow(0.88, t);
        S.bar = n ? 1 : S.bar * Math.pow(0.94, t);
        if (n && L() && CONFIG.clickBursts) bt(l(0, Z), tt - 20, 6);
    }
    function Pt() {
        if (!CONFIG.visualizer) return;
        const t = 48,
            e = Z / t,
            o = 44,
            r = V.c;
        const n = j.createLinearGradient(0, tt, 0, tt - o);
        n.addColorStop(0, w(r, 0.8));
        n.addColorStop(1, w(r, 0.06));
        j.globalCompositeOperation = "lighter";
        j.fillStyle = n;
        for (let r = 0; r < t; r++) {
            const n = Ct[Math.floor((r * St) / t)],
                i = Math.max(1, n * o);
            j.fillRect(r * e + e * 0.2, tt - i, e * 0.6, i);
        }
        j.fillStyle = w(V.w, 0.85);
        for (let r = 0; r < t; r++)
            j.fillRect(
                r * e + e * 0.2,
                tt - At[Math.floor((r * St) / t)] * o - 3,
                e * 0.6,
                2
            );
        j.fillStyle = w(r, 0.55);
        j.fillRect(0, tt - 1, Z, 1);
        j.globalCompositeOperation = "source-over";
    }
    const Rt = {
        heart: '<svg viewBox="0 0 16 16"><path d="M8 13.6S1.8 10 1.8 5.9A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 6.2 1.3C14.2 10 8 13.6 8 13.6z"/></svg>',
        heartOn:
            '<svg viewBox="0 0 16 16"><path class="f" d="M8 13.6S1.8 10 1.8 5.9A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 6.2 1.3C14.2 10 8 13.6 8 13.6z"/></svg>',
        shuffle:
            '<svg viewBox="0 0 16 16"><path d="M1.5 4h2.5c3 0 4 8 7 8h3M1.5 12h2.5c1.2 0 2.1-1.1 2.9-2.6M9.2 6.2C9.9 4.9 10.7 4 12 4h2.5M12.5 2l2 2-2 2M12.5 10l2 2-2 2"/></svg>',
        smartShuffle:
            '<svg viewBox="0 0 16 16"><path class="f" d="M4 0.5 5 3l2.5 1L5 5 4 7.5 3 5 .5 4 3 3z"/><path d="M1.5 8h3c2.6 0 4 5 6.8 5H14M1.5 13h3c1 0 1.8-.7 2.5-1.6M9 9.5c.7-1 1.4-1.5 2.5-1.5H14M12.5 6.5 14 8l-1.5 1.5M12.5 11.5 14 13l-1.5 1.5"/></svg>',
        prev: '<svg viewBox="0 0 16 16"><path class="f" d="M3 3h1.6v10H3zM13 3v10L6 8z"/></svg>',
        next: '<svg viewBox="0 0 16 16"><path class="f" d="M11.4 3H13v10h-1.6zM3 3v10l7-5z"/></svg>',
        play: '<svg viewBox="0 0 16 16"><path class="f" d="M4 2.5v11l9-5.5z"/></svg>',
        pause: '<svg viewBox="0 0 16 16"><path class="f" d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>',
        repeat: '<svg viewBox="0 0 16 16"><path d="M3 7V6a2 2 0 0 1 2-2h8M11 1.5 13.5 4 11 6.5M13 9v1a2 2 0 0 1-2 2H3M5 9.5 2.5 12 5 14.5"/></svg>',
        lyrics: '<svg viewBox="0 0 16 16"><rect x="5.8" y="1.5" width="4.4" height="7.5" rx="2.2"/><path d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5M5.5 14.5h5"/></svg>',
        npv: '<svg viewBox="0 0 16 16"><rect x="1.8" y="2.8" width="12.4" height="10.4" rx="1"/><path d="M10 2.8v10.4"/></svg>',
        queue: '<svg viewBox="0 0 16 16"><path d="M2 3.5h12M2 7.5h12M2 11.5h5.5M10.5 10v4l3.5-2z"/></svg>',
        connect:
            '<svg viewBox="0 0 16 16"><rect x="1.8" y="1.8" width="7.4" height="12.4" rx="1"/><circle cx="5.5" cy="10" r="1.9"/><circle cx="5.5" cy="4.6" r=".5"/><rect x="10.8" y="6" width="3.4" height="8.2" rx=".8"/></svg>',
        pip: '<svg viewBox="0 0 16 16"><rect x="1.5" y="3" width="13" height="10" rx="1"/><rect class="f" x="8" y="8" width="5" height="3.5" rx=".5"/></svg>',
        full: '<svg viewBox="0 0 16 16"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg>',
        vol: '<svg viewBox="0 0 16 16"><path d="M2 6h2.5L8 3v10L4.5 10H2zM10.5 5.5a3.5 3.5 0 0 1 0 5"/></svg>',
        mute: '<svg viewBox="0 0 16 16"><path d="M2 6h2.5L8 3v10L4.5 10H2zM10.5 6l4 4M14.5 6l-4 4"/></svg>',
        bolt: '<svg viewBox="0 0 16 16"><path class="f" d="M9 1.5 3.5 9H8l-1 5.5L12.5 7H8z"/></svg>',
        power: '<svg viewBox="0 0 16 16"><path d="M8 1.5v6M4.2 4a5.5 5.5 0 1 0 7.6 0"/></svg>',
        bar: '<svg viewBox="0 0 16 16"><rect x="1.5" y="9.5" width="13" height="4.5" rx="1"/><path d="M4 6V3.5M8 6V2M12 6V4.5"/></svg>'
    };
    const thorneDiscSvg = `<g class="disc-thorne">
  <g id="tron-body-thorne-__DISC_SURFACE__">
  <defs>
    <clipPath id="tron-rm-thorne-c-base-__DISC_SURFACE__"><path d="M100 3 133 9 164 23 186 49 196 83 194 119 176 153 151 178 119 194 85 197 53 184 26 161 9 131 3 96 12 62 30 34 64 12Z
           M100 49 126 55 146 76 151 103 139 131 117 147 91 151 66 140 51 115 50 89 61 67 79 54Z" clip-rule="evenodd"/></clipPath>
    <clipPath id="tron-rm-thorne-c-plates-__DISC_SURFACE__"><path d="M14 65 33 37 67 14 79 36 65 54 43 62 35 85 13 96Z
           M104 6 132 12 163 27 178 46 159 49 147 61 130 48 112 43Z
           M183 55 193 84 190 118 178 142 162 128 165 110 153 96 154 75Z
           M169 151 150 174 117 191 93 193 105 179 110 156 132 146 147 134Z
           M82 192 55 180 29 158 16 136 35 129 50 141 57 157 78 164Z
           M10 101 27 96 42 102 43 117 28 123 15 130Z"/></clipPath>
    <clipPath id="tron-rm-thorne-c-emit-__DISC_SURFACE__"><path d="M39 59 49 57 67 51 79 37 82 15 95 9 96 35 88 52 67 57 58 68 44 71 30 94 23 92Z
           M164 49 180 49 185 57 161 68 156 82 149 82 153 66Z
           M153 95 167 110 162 128 176 142 171 151 149 136 153 117 146 107Z
           M112 157 114 170 102 188 88 194 89 176 103 168 104 151Z
           M38 129 49 131 58 147 63 156 83 161 87 173 79 173 73 167 57 166 48 153Z"/></clipPath>
  </defs>
  <path d="M100 3 133 9 164 23 186 49 196 83 194 119 176 153 151 178 119 194 85 197 53 184 26 161 9 131 3 96 12 62 30 34 64 12Z
           M100 49 126 55 146 76 151 103 139 131 117 147 91 151 66 140 51 115 50 89 61 67 79 54Z"
    fill="url(#tron-detail-alloy-__DISC_SURFACE__)" fill-rule="evenodd" stroke="#526454" stroke-width="1.5"/>
  <path d="M100 3 133 9 164 23 186 49 196 83 194 119 176 153 151 178 119 194 85 197 53 184 26 161 9 131 3 96 12 62 30 34 64 12Z
           M100 49 126 55 146 76 151 103 139 131 117 147 91 151 66 140 51 115 50 89 61 67 79 54Z" fill="url(#tron-rm-hatch-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <path d="M100 3 133 9 164 23 186 49 196 83 194 119 176 153 151 178 119 194 85 197 53 184 26 161 9 131 3 96 12 62 30 34 64 12Z
           M100 49 126 55 146 76 151 103 139 131 117 147 91 151 66 140 51 115 50 89 61 67 79 54Z" fill="url(#tron-rm-shade-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <path d="M100 3 133 9 164 23 186 49 196 83 194 119 176 153 151 178 119 194 85 197 53 184 26 161 9 131 3 96 12 62 30 34 64 12Z
           M100 49 126 55 146 76 151 103 139 131 117 147 91 151 66 140 51 115 50 89 61 67 79 54Z" fill="none" fill-rule="evenodd" clip-path="url(#tron-rm-thorne-c-base-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.8"/>
    <path d="M14 65 33 37 67 14 79 36 65 54 43 62 35 85 13 96Z
           M104 6 132 12 163 27 178 46 159 49 147 61 130 48 112 43Z
           M183 55 193 84 190 118 178 142 162 128 165 110 153 96 154 75Z
           M169 151 150 174 117 191 93 193 105 179 110 156 132 146 147 134Z
           M82 192 55 180 29 158 16 136 35 129 50 141 57 157 78 164Z
           M10 101 27 96 42 102 43 117 28 123 15 130Z" fill="#000" fill-opacity=".34" stroke="#000" stroke-opacity=".2" stroke-width="2.6" transform="translate(.7 1.2)"/>
<path d="M14 65 33 37 67 14 79 36 65 54 43 62 35 85 13 96Z
           M104 6 132 12 163 27 178 46 159 49 147 61 130 48 112 43Z
           M183 55 193 84 190 118 178 142 162 128 165 110 153 96 154 75Z
           M169 151 150 174 117 191 93 193 105 179 110 156 132 146 147 134Z
           M82 192 55 180 29 158 16 136 35 129 50 141 57 157 78 164Z
           M10 101 27 96 42 102 43 117 28 123 15 130Z"
    fill="#253730" fill-opacity=".91" stroke="#0b110e" stroke-width="2"/>
  <path d="M14 65 33 37 67 14 79 36 65 54 43 62 35 85 13 96Z
           M104 6 132 12 163 27 178 46 159 49 147 61 130 48 112 43Z
           M183 55 193 84 190 118 178 142 162 128 165 110 153 96 154 75Z
           M169 151 150 174 117 191 93 193 105 179 110 156 132 146 147 134Z
           M82 192 55 180 29 158 16 136 35 129 50 141 57 157 78 164Z
           M10 101 27 96 42 102 43 117 28 123 15 130Z" fill="url(#tron-rm-hatch-__DISC_SURFACE__)" stroke="none"/>
  <path d="M14 65 33 37 67 14 79 36 65 54 43 62 35 85 13 96Z
           M104 6 132 12 163 27 178 46 159 49 147 61 130 48 112 43Z
           M183 55 193 84 190 118 178 142 162 128 165 110 153 96 154 75Z
           M169 151 150 174 117 191 93 193 105 179 110 156 132 146 147 134Z
           M82 192 55 180 29 158 16 136 35 129 50 141 57 157 78 164Z
           M10 101 27 96 42 102 43 117 28 123 15 130Z" fill="none" clip-path="url(#tron-rm-thorne-c-plates-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.8"/>
  <path d="M33 38 66 15 58 38 43 47Z M133 13 163 28 165 38 146 33Z
           M188 76 190 117 180 130 176 110 181 91Z M153 172 120 188 115 175 127 161Z
           M54 178 31 157 47 155 60 170Z M10 102 29 100 21 112 13 116Z"
    fill="#596b60" stroke="none"/>
  <path d="M33 38 66 15 58 38 43 47Z M133 13 163 28 165 38 146 33Z
           M188 76 190 117 180 130 176 110 181 91Z M153 172 120 188 115 175 127 161Z
           M54 178 31 157 47 155 60 170Z M10 102 29 100 21 112 13 116Z" fill="url(#tron-rm-gloss-__DISC_SURFACE__)" stroke="none"/>
  <path d="M39 59 49 57 67 51 79 37 82 15 95 9 96 35 88 52 67 57 58 68 44 71 30 94 23 92Z
           M164 49 180 49 185 57 161 68 156 82 149 82 153 66Z
           M153 95 167 110 162 128 176 142 171 151 149 136 153 117 146 107Z
           M112 157 114 170 102 188 88 194 89 176 103 168 104 151Z
           M38 129 49 131 58 147 63 156 83 161 87 173 79 173 73 167 57 166 48 153Z"
    fill="currentColor" stroke="none"/>
  <path d="M39 59 49 57 67 51 79 37 82 15 95 9 96 35 88 52 67 57 58 68 44 71 30 94 23 92Z
           M164 49 180 49 185 57 161 68 156 82 149 82 153 66Z
           M153 95 167 110 162 128 176 142 171 151 149 136 153 117 146 107Z
           M112 157 114 170 102 188 88 194 89 176 103 168 104 151Z
           M38 129 49 131 58 147 63 156 83 161 87 173 79 173 73 167 57 166 48 153Z" fill="url(#tron-rm-gloss-__DISC_SURFACE__)" stroke="none"/>
  <path d="M39 59 49 57 67 51 79 37 82 15 95 9 96 35 88 52 67 57 58 68 44 71 30 94 23 92Z
           M164 49 180 49 185 57 161 68 156 82 149 82 153 66Z
           M153 95 167 110 162 128 176 142 171 151 149 136 153 117 146 107Z
           M112 157 114 170 102 188 88 194 89 176 103 168 104 151Z
           M38 129 49 131 58 147 63 156 83 161 87 173 79 173 73 167 57 166 48 153Z" fill="none" clip-path="url(#tron-rm-thorne-c-emit-__DISC_SURFACE__)" stroke="#fff" stroke-opacity=".30" stroke-width="1.1"/>
  <path d="M39 59 49 57 67 51 79 37 82 15 95 9 96 35 88 52 67 57 58 68 44 71 30 94 23 92Z
           M164 49 180 49 185 57 161 68 156 82 149 82 153 66Z
           M153 95 167 110 162 128 176 142 171 151 149 136 153 117 146 107Z
           M112 157 114 170 102 188 88 194 89 176 103 168 104 151Z
           M38 129 49 131 58 147 63 156 83 161 87 173 79 173 73 167 57 166 48 153Z" fill="none" clip-path="url(#tron-rm-thorne-c-emit-__DISC_SURFACE__)" stroke="#000" stroke-opacity=".16" stroke-width="2.2" transform="translate(.5 .8)"/>
  <path d="M32 38 51 37 58 28 66 28 M47 63 43 59 30 64 22 80
           M102 24 116 30 126 27 140 36 153 37
           M177 67 174 82 181 89 176 104 185 114
           M153 143 158 151 139 164 135 173 123 181
           M34 140 24 141 28 152 40 163 M75 173 70 180 75 188"
    stroke-width="1.7" stroke-opacity=".73"/>
  <path d="M61 65 80 53 99 48 123 54 145 75 M151 103 138 130 115 147 91 152
           M73 146 61 136 49 113 51 91"
    stroke-width="2.8" stroke-linecap="round"/>
  <path d="M54 86 60 75 70 68 M143 82 147 93 M84 150 90 152 M50 106 50 113"
    stroke="#edf9e5" stroke-width="1.4" stroke-opacity=".8"/>
  <path d="M16 94 24 89 30 76 41 72 46 62 61 55 M66 17 70 24 62 40 48 45
           M147 30 151 39 164 41 169 48 M167 78 172 83 166 94 173 105
           M181 120 175 124 172 132 166 133 M115 182 127 178 141 167
           M51 171 53 163 49 158 39 152 M28 117 35 115 40 107"
    stroke="#a4c3ad" stroke-opacity=".58" stroke-width=".8"/>
  <path d="M43 64 50 62 59 54 M156 67 164 60 176 55 M155 117 151 129 158 138
           M109 161 111 170 102 182 M45 136 53 145 56 152 63 159"
    stroke="#eeffd7" stroke-opacity=".72" stroke-width="1.15" stroke-linecap="round"/>
  <path d="M19 81 22 74 M86 13 92 11 M189 88l1 8 M145 170l6-6 M63 178l7 4 M14 112l2 6"
    stroke="currentColor" stroke-opacity=".66" stroke-width="1.1"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(119 31) scale(.78)"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(28 111) scale(.73)"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(134 164) scale(.72)"/>
</g>
  <use href="#tron-body-thorne-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>`;
    const abraxasDiscSvg = `<g class="disc-abraxas">
  <g id="tron-body-abraxas-__DISC_SURFACE__">
  <defs>
    <clipPath id="tron-rm-abraxas-c-base-__DISC_SURFACE__"><path d="M100 5 143 15 171 36 190 69 197 107 187 145 160 177 121 193 83 195 47 180 20 154 5 115 8 73 25 42 56 17Z
           M100 49 121 53 143 71 151 97 147 117 134 136 113 149 90 151 67 139 52 118 49 92 60 69 79 54Z" clip-rule="evenodd"/></clipPath>
    <clipPath id="tron-rm-abraxas-c-plates-__DISC_SURFACE__"><path d="M13 76 30 44 53 22 78 15 69 32 58 36 51 57 35 71 40 89 24 102 11 98Z
           M96 11 135 18 159 30 170 41 151 47 136 39 128 47 107 40 96 32Z
           M177 49 188 71 190 90 179 99 183 120 168 141 152 128 157 117 172 117 170 97 158 87 151 66Z
           M185 141 163 171 125 188 102 190 95 174 112 158 129 160 144 140 162 151 171 143Z
           M89 190 52 176 28 156 17 134 30 129 45 135 48 149 63 151 70 165 90 168Z"/></clipPath>
    <clipPath id="tron-rm-abraxas-c-emit-__DISC_SURFACE__"><path d="M31 83 45 83 50 73 61 75 M57 91 61 83 77 73 M100 24 115 27 114 34 127 34
           M137 55 144 53 151 60 160 58 M169 104 176 108 176 115
           M111 149 115 143 128 141 137 128 M117 162 105 161 106 154
           M75 145 67 142 63 130 55 126 M37 148 43 157 53 161"/></clipPath>
  </defs>
  <path d="M100 5 143 15 171 36 190 69 197 107 187 145 160 177 121 193 83 195 47 180 20 154 5 115 8 73 25 42 56 17Z
           M100 49 121 53 143 71 151 97 147 117 134 136 113 149 90 151 67 139 52 118 49 92 60 69 79 54Z"
    fill="url(#tron-detail-alloy-__DISC_SURFACE__)" fill-rule="evenodd" stroke="#645728" stroke-width="1.3"/>
  <path d="M100 5 143 15 171 36 190 69 197 107 187 145 160 177 121 193 83 195 47 180 20 154 5 115 8 73 25 42 56 17Z
           M100 49 121 53 143 71 151 97 147 117 134 136 113 149 90 151 67 139 52 118 49 92 60 69 79 54Z" fill="url(#tron-rm-hatch-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <path d="M100 5 143 15 171 36 190 69 197 107 187 145 160 177 121 193 83 195 47 180 20 154 5 115 8 73 25 42 56 17Z
           M100 49 121 53 143 71 151 97 147 117 134 136 113 149 90 151 67 139 52 118 49 92 60 69 79 54Z" fill="url(#tron-rm-shade-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <path d="M100 5 143 15 171 36 190 69 197 107 187 145 160 177 121 193 83 195 47 180 20 154 5 115 8 73 25 42 56 17Z
           M100 49 121 53 143 71 151 97 147 117 134 136 113 149 90 151 67 139 52 118 49 92 60 69 79 54Z" fill="none" fill-rule="evenodd" clip-path="url(#tron-rm-abraxas-c-base-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.8"/>
    <path d="M13 76 30 44 53 22 78 15 69 32 58 36 51 57 35 71 40 89 24 102 11 98Z
           M96 11 135 18 159 30 170 41 151 47 136 39 128 47 107 40 96 32Z
           M177 49 188 71 190 90 179 99 183 120 168 141 152 128 157 117 172 117 170 97 158 87 151 66Z
           M185 141 163 171 125 188 102 190 95 174 112 158 129 160 144 140 162 151 171 143Z
           M89 190 52 176 28 156 17 134 30 129 45 135 48 149 63 151 70 165 90 168Z" fill="#000" fill-opacity=".34" stroke="#000" stroke-opacity=".2" stroke-width="2.6" transform="translate(.7 1.2)"/>
<path d="M13 76 30 44 53 22 78 15 69 32 58 36 51 57 35 71 40 89 24 102 11 98Z
           M96 11 135 18 159 30 170 41 151 47 136 39 128 47 107 40 96 32Z
           M177 49 188 71 190 90 179 99 183 120 168 141 152 128 157 117 172 117 170 97 158 87 151 66Z
           M185 141 163 171 125 188 102 190 95 174 112 158 129 160 144 140 162 151 171 143Z
           M89 190 52 176 28 156 17 134 30 129 45 135 48 149 63 151 70 165 90 168Z"
    fill="#3b321a" fill-opacity=".92" stroke="#0e0d08" stroke-width="2"/>
  <path d="M13 76 30 44 53 22 78 15 69 32 58 36 51 57 35 71 40 89 24 102 11 98Z
           M96 11 135 18 159 30 170 41 151 47 136 39 128 47 107 40 96 32Z
           M177 49 188 71 190 90 179 99 183 120 168 141 152 128 157 117 172 117 170 97 158 87 151 66Z
           M185 141 163 171 125 188 102 190 95 174 112 158 129 160 144 140 162 151 171 143Z
           M89 190 52 176 28 156 17 134 30 129 45 135 48 149 63 151 70 165 90 168Z" fill="url(#tron-rm-hatch-__DISC_SURFACE__)" stroke="none"/>
  <path d="M13 76 30 44 53 22 78 15 69 32 58 36 51 57 35 71 40 89 24 102 11 98Z
           M96 11 135 18 159 30 170 41 151 47 136 39 128 47 107 40 96 32Z
           M177 49 188 71 190 90 179 99 183 120 168 141 152 128 157 117 172 117 170 97 158 87 151 66Z
           M185 141 163 171 125 188 102 190 95 174 112 158 129 160 144 140 162 151 171 143Z
           M89 190 52 176 28 156 17 134 30 129 45 135 48 149 63 151 70 165 90 168Z" fill="none" clip-path="url(#tron-rm-abraxas-c-plates-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.8"/>
  <path d="M21 45 36 31 37 41 29 51 30 60 19 57Z
           M59 20 66 13 82 10 78 22 67 24 70 38 61 43 55 33Z
           M75 43 90 37 101 40 99 49 79 56 65 68 59 65 63 53Z
           M134 18 153 24 156 31 177 41 172 48 147 42 146 32 131 31Z
           M174 67 189 66 193 88 182 93 173 86Z
           M149 79 160 82 165 99 156 105 151 98Z
           M174 117 190 117 182 135 173 136 165 149 159 143 164 130 171 129Z
           M147 150 157 155 149 168 130 172 131 185 115 191 110 181 121 174 124 158 135 159Z
           M49 163 67 157 72 169 82 170 88 186 75 186 72 176 54 178Z
           M7 108 20 102 26 111 22 120 36 125 33 134 19 132 16 123 9 122Z"
    fill="currentColor" stroke="none"/>
  <path d="M21 45 36 31 37 41 29 51 30 60 19 57Z
           M59 20 66 13 82 10 78 22 67 24 70 38 61 43 55 33Z
           M75 43 90 37 101 40 99 49 79 56 65 68 59 65 63 53Z
           M134 18 153 24 156 31 177 41 172 48 147 42 146 32 131 31Z
           M174 67 189 66 193 88 182 93 173 86Z
           M149 79 160 82 165 99 156 105 151 98Z
           M174 117 190 117 182 135 173 136 165 149 159 143 164 130 171 129Z
           M147 150 157 155 149 168 130 172 131 185 115 191 110 181 121 174 124 158 135 159Z
           M49 163 67 157 72 169 82 170 88 186 75 186 72 176 54 178Z
           M7 108 20 102 26 111 22 120 36 125 33 134 19 132 16 123 9 122Z" fill="url(#tron-rm-gloss-__DISC_SURFACE__)" stroke="none"/>
  <path d="M31 83 45 83 50 73 61 75 M57 91 61 83 77 73 M100 24 115 27 114 34 127 34
           M137 55 144 53 151 60 160 58 M169 104 176 108 176 115
           M111 149 115 143 128 141 137 128 M117 162 105 161 106 154
           M75 145 67 142 63 130 55 126 M37 148 43 157 53 161"
    stroke-width="2.4" stroke-opacity=".83"/>
  <path d="M31 83 45 83 50 73 61 75 M57 91 61 83 77 73 M100 24 115 27 114 34 127 34
           M137 55 144 53 151 60 160 58 M169 104 176 108 176 115
           M111 149 115 143 128 141 137 128 M117 162 105 161 106 154
           M75 145 67 142 63 130 55 126 M37 148 43 157 53 161" fill="url(#tron-rm-gloss-__DISC_SURFACE__)" stroke="none"/>
  <path d="M31 83 45 83 50 73 61 75 M57 91 61 83 77 73 M100 24 115 27 114 34 127 34
           M137 55 144 53 151 60 160 58 M169 104 176 108 176 115
           M111 149 115 143 128 141 137 128 M117 162 105 161 106 154
           M75 145 67 142 63 130 55 126 M37 148 43 157 53 161" fill="none" clip-path="url(#tron-rm-abraxas-c-emit-__DISC_SURFACE__)" stroke="#fff" stroke-opacity=".30" stroke-width="1.1"/>
  <path d="M31 83 45 83 50 73 61 75 M57 91 61 83 77 73 M100 24 115 27 114 34 127 34
           M137 55 144 53 151 60 160 58 M169 104 176 108 176 115
           M111 149 115 143 128 141 137 128 M117 162 105 161 106 154
           M75 145 67 142 63 130 55 126 M37 148 43 157 53 161" fill="none" clip-path="url(#tron-rm-abraxas-c-emit-__DISC_SURFACE__)" stroke="#000" stroke-opacity=".16" stroke-width="2.2" transform="translate(.5 .8)"/>
  <path d="M4 76h8v6H4z M187 101h10v5h-10z M99 185h9v8h-9z M51 55h6v5h-6z M143 108h8v5h-8z"
    fill="#fff6b2" stroke="none"/>
  <path d="M19 69h8l5-8h10 M35 51h7l4-4h6 M101 28h8l5-3h9
           M153 51h13l8 6h4 M167 81h6l4 8h8 M163 146h7l4-6h5
           M90 166v7l5 4v8 M50 151v5l-7 4 M32 115h8l4 5h6"
    stroke="#fff4ab" stroke-opacity=".64" stroke-width=".83"/>
  <path d="M71 28l6-4 4 4-6 5Z M110 42l10 3-7 4-9-3Z
           M178 105l5-2 3 5-7 4Z M106 157l4 4-6 6-4-3Z
           M64 173l8 3-1 4-7-2Z M31 145l5-1 4 4-4 4Z"
    fill="#b58d31" stroke="#151107" stroke-width="1.1"/>
  <path d="M74 52h6m2 0h3 M127 58h3m2 0h4 M144 128h6m2 0h2
           M71 151h5m2 0h3 M55 111h4m2 0h2"
    stroke="#fff9ce" stroke-width="1.2"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(98 24) scale(.82)"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(142 177) scale(.82)"/>
</g>
  <use href="#tron-body-abraxas-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>`;
    const yoriDiscSvg = `<g class="disc-yori">
  <g id="tron-body-yori-__DISC_SURFACE__">
  <defs>
    <clipPath id="tron-rm-yori-c-a-__DISC_SURFACE__"><path d="M27 83 C30 52 55 31 86 26 C69 39 64 55 62 65 C45 66 35 73 27 83Z
             M173 117 C170 148 145 169 114 174 C131 161 136 145 138 135 C155 134 165 127 173 117Z"/></clipPath>
    <clipPath id="tron-rm-yori-c-b-__DISC_SURFACE__"><path d="M117 27 C148 30 169 55 174 86 C161 69 145 64 135 62 C134 45 127 35 117 27Z
             M83 173 C52 170 31 145 26 114 C39 131 55 136 65 138 C66 155 73 165 83 173Z"/></clipPath>
  </defs>
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="74" stroke="#6a3d60" stroke-width="43" stroke-opacity=".36"/>
  <circle cx="100" cy="100" r="96.4" stroke="#d884ac" stroke-width=".8"/>
  <circle cx="100" cy="100" r="87" stroke-width="1.6" stroke-opacity=".65"/>
  <circle cx="100" cy="100" r="57" fill="#140e18" stroke="#7b4368" stroke-width="1.5"/>
  <circle cx="100" cy="100" r="52" stroke-width="2.4" stroke-opacity=".82"/>
  <circle cx="100" cy="100" r="53.6" stroke="url(#tron-rm-seat-__DISC_SURFACE__)" stroke-width="9.2"/>
  <g stroke-linecap="round">
    <path d="M42 27 A93 93 0 0 1 158 27 M173 42 A93 93 0 0 1 173 158
             M158 173 A93 93 0 0 1 42 173 M27 158 A93 93 0 0 1 27 42"
      stroke-width="3"/>
        <path d="M27 83 C30 52 55 31 86 26 C69 39 64 55 62 65 C45 66 35 73 27 83Z
             M173 117 C170 148 145 169 114 174 C131 161 136 145 138 135 C155 134 165 127 173 117Z" fill="#000" fill-opacity=".32" stroke="none" transform="translate(.6 1)"/>
    <path d="M27 83 C30 52 55 31 86 26 C69 39 64 55 62 65 C45 66 35 73 27 83Z
             M173 117 C170 148 145 169 114 174 C131 161 136 145 138 135 C155 134 165 127 173 117Z"
      fill="#4f284b" stroke="#a65a90" stroke-width="1.5"/>
    <path d="M27 83 C30 52 55 31 86 26 C69 39 64 55 62 65 C45 66 35 73 27 83Z
             M173 117 C170 148 145 169 114 174 C131 161 136 145 138 135 C155 134 165 127 173 117Z" fill="url(#tron-rm-gloss-soft-__DISC_SURFACE__)" stroke="none"/>
    <path d="M27 83 C30 52 55 31 86 26 C69 39 64 55 62 65 C45 66 35 73 27 83Z
             M173 117 C170 148 145 169 114 174 C131 161 136 145 138 135 C155 134 165 127 173 117Z" fill="none" clip-path="url(#tron-rm-yori-c-a-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.6"/>
        <path d="M117 27 C148 30 169 55 174 86 C161 69 145 64 135 62 C134 45 127 35 117 27Z
             M83 173 C52 170 31 145 26 114 C39 131 55 136 65 138 C66 155 73 165 83 173Z" fill="#000" fill-opacity=".32" stroke="none" transform="translate(.6 1)"/>
    <path d="M117 27 C148 30 169 55 174 86 C161 69 145 64 135 62 C134 45 127 35 117 27Z
             M83 173 C52 170 31 145 26 114 C39 131 55 136 65 138 C66 155 73 165 83 173Z"
      fill="#3f233e" stroke="#a65a90" stroke-width="1.5"/>
    <path d="M117 27 C148 30 169 55 174 86 C161 69 145 64 135 62 C134 45 127 35 117 27Z
             M83 173 C52 170 31 145 26 114 C39 131 55 136 65 138 C66 155 73 165 83 173Z" fill="url(#tron-rm-gloss-soft-__DISC_SURFACE__)" stroke="none"/>
    <path d="M117 27 C148 30 169 55 174 86 C161 69 145 64 135 62 C134 45 127 35 117 27Z
             M83 173 C52 170 31 145 26 114 C39 131 55 136 65 138 C66 155 73 165 83 173Z" fill="none" clip-path="url(#tron-rm-yori-c-b-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.6"/>
    <path d="M31 77 C41 51 57 43 73 37 M123 31 C149 41 157 57 163 73
             M169 123 C159 149 143 157 127 163 M77 169 C51 159 43 143 37 127"
      stroke-width="2.4"/>
    <path d="M100 16 V28 L93 41 H107 L100 28 M184 100 H172 L159 93 V107 L172 100
             M100 184 V172 L107 159 H93 L100 172 M16 100 H28 L41 107 V93 L28 100"
      fill="currentColor" stroke-width="1.6"/>
    <path d="M94 49 A51 51 0 0 1 106 49 M151 94 A51 51 0 0 1 151 106
             M106 151 A51 51 0 0 1 94 151 M49 106 A51 51 0 0 1 49 94"
      stroke="#ffe0f4" stroke-width="2.5"/>
  </g>
  <path d="M100 10l4 7h-8z M190 100l-7 4v-8z M100 190l-4-7h8z M10 100l7-4v8z"
    fill="#ffe0f4" stroke="none"/>
  <circle cx="100" cy="100" r="91" stroke="#eec4dd" stroke-width=".65" stroke-opacity=".72"
    stroke-dasharray="25 117.94" transform="rotate(37 100 100)"/>
  <circle cx="100" cy="100" r="77" stroke="#cb9ae7" stroke-width=".85" stroke-opacity=".56"
    stroke-dasharray="24 96.95" transform="rotate(33 100 100)"/>
  <path d="M39 48 48 39 M152 39 161 48 M161 152 152 161 M48 161 39 152"
    stroke="#f6c0e3" stroke-width=".85" stroke-opacity=".78" stroke-linecap="round"/>
  <path d="M100 44v3 M156 100h-3 M100 156v-3 M44 100h3"
    stroke="#ffe0f4" stroke-width=".8" stroke-opacity=".7" stroke-linecap="round"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(42 42) scale(.68)"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(158 42) scale(.68)"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(158 158) scale(.68)"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(42 158) scale(.68)"/>
</g>
  <use href="#tron-body-yori-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>`;
    const machinedDiscSvg = `<defs>
  <filter id="tron-bloom-__DISC_SURFACE__" filterUnits="userSpaceOnUse" x="-26" y="-26" width="252" height="252" color-interpolation-filters="sRGB">
    <feFlood flood-color="currentColor" result="acc"/>
    <feBlend in="SourceGraphic" in2="acc" mode="difference" result="diff"/>
    <feColorMatrix in="diff" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -3 -3 -3 0 1.45" result="key"/>
    <feComposite in="SourceGraphic" in2="key" operator="in" result="emit"/>
    <feGaussianBlur in="emit" stdDeviation=".85" result="b1"/>
    <feGaussianBlur in="emit" stdDeviation="2.5" result="b2"/>
    <feGaussianBlur in="emit" stdDeviation="6.5" result="b3"/>
    <feComponentTransfer in="b3" result="b3a"><feFuncA type="linear" slope=".42"/></feComponentTransfer>
    <feComponentTransfer in="b2" result="b2a"><feFuncA type="linear" slope=".72"/></feComponentTransfer>
    <feComponentTransfer in="b1" result="b1a"><feFuncA type="linear" slope=".62"/></feComponentTransfer>
    <feMerge result="halo"><feMergeNode in="b3a"/><feMergeNode in="b2a"/><feMergeNode in="b1a"/></feMerge>
    <feComposite in="halo" in2="emit" operator="out"/>
  </filter>
  <radialGradient id="tron-rm-brush-__DISC_SURFACE__" cx="100" cy="100" r="96" gradientUnits="userSpaceOnUse"><stop offset="0.515" stop-color="#000" stop-opacity="0"/><stop offset="0.517" stop-color="#000" stop-opacity="0.07"/><stop offset="0.520" stop-color="#000" stop-opacity="0"/><stop offset="0.539" stop-color="#000" stop-opacity="0"/><stop offset="0.541" stop-color="#000" stop-opacity="0.15"/><stop offset="0.543" stop-color="#000" stop-opacity="0"/><stop offset="0.555" stop-color="#000" stop-opacity="0"/><stop offset="0.558" stop-color="#000" stop-opacity="0.09"/><stop offset="0.561" stop-color="#000" stop-opacity="0"/><stop offset="0.575" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.577" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.10"/><stop offset="0.580" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.599" stop-color="#000" stop-opacity="0"/><stop offset="0.602" stop-color="#000" stop-opacity="0.09"/><stop offset="0.605" stop-color="#000" stop-opacity="0"/><stop offset="0.619" stop-color="#000" stop-opacity="0"/><stop offset="0.621" stop-color="#000" stop-opacity="0.10"/><stop offset="0.624" stop-color="#000" stop-opacity="0"/><stop offset="0.636" stop-color="#000" stop-opacity="0"/><stop offset="0.639" stop-color="#000" stop-opacity="0.13"/><stop offset="0.642" stop-color="#000" stop-opacity="0"/><stop offset="0.660" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.663" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.10"/><stop offset="0.666" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.681" stop-color="#000" stop-opacity="0"/><stop offset="0.684" stop-color="#000" stop-opacity="0.14"/><stop offset="0.687" stop-color="#000" stop-opacity="0"/><stop offset="0.705" stop-color="#000" stop-opacity="0"/><stop offset="0.707" stop-color="#000" stop-opacity="0.12"/><stop offset="0.709" stop-color="#000" stop-opacity="0"/><stop offset="0.726" stop-color="#000" stop-opacity="0"/><stop offset="0.728" stop-color="#000" stop-opacity="0.15"/><stop offset="0.731" stop-color="#000" stop-opacity="0"/><stop offset="0.748" stop-color="#000" stop-opacity="0"/><stop offset="0.750" stop-color="#000" stop-opacity="0.15"/><stop offset="0.752" stop-color="#000" stop-opacity="0"/><stop offset="0.763" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.765" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.10"/><stop offset="0.768" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.778" stop-color="#000" stop-opacity="0"/><stop offset="0.780" stop-color="#000" stop-opacity="0.10"/><stop offset="0.782" stop-color="#000" stop-opacity="0"/><stop offset="0.800" stop-color="#000" stop-opacity="0"/><stop offset="0.803" stop-color="#000" stop-opacity="0.16"/><stop offset="0.805" stop-color="#000" stop-opacity="0"/><stop offset="0.823" stop-color="#000" stop-opacity="0"/><stop offset="0.826" stop-color="#000" stop-opacity="0.15"/><stop offset="0.828" stop-color="#000" stop-opacity="0"/><stop offset="0.843" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.846" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.12"/><stop offset="0.849" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.860" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.863" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.12"/><stop offset="0.866" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.880" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.883" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.11"/><stop offset="0.886" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.904" stop-color="#000" stop-opacity="0"/><stop offset="0.906" stop-color="#000" stop-opacity="0.11"/><stop offset="0.908" stop-color="#000" stop-opacity="0"/><stop offset="0.927" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.928" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.12"/><stop offset="0.930" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.945" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.947" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.11"/><stop offset="0.950" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset="0.970" stop-color="#000" stop-opacity="0"/><stop offset="0.972" stop-color="#000" stop-opacity="0.13"/><stop offset="0.974" stop-color="#000" stop-opacity="0"/><stop offset="0.984" stop-color="#000" stop-opacity="0"/><stop offset="0.986" stop-color="#000" stop-opacity="0.16"/><stop offset="0.989" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="tron-rm-seat-__DISC_SURFACE__" cx="100" cy="100" r="58" gradientUnits="userSpaceOnUse"><stop offset="0.8448" stop-color="#000" stop-opacity="0.7"/><stop offset="0.9147" stop-color="#000" stop-opacity="0.245"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="tron-rm-rim0-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity="0.80"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.38"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></linearGradient>
  <linearGradient id="tron-rm-rim90-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-90 100 100)"><stop stop-color="#fff" stop-opacity="0.80"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.38"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></linearGradient>
  <linearGradient id="tron-rm-rim180-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-180 100 100)"><stop stop-color="#fff" stop-opacity="0.80"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.38"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></linearGradient>
  <linearGradient id="tron-rm-rim270-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-270 100 100)"><stop stop-color="#fff" stop-opacity="0.80"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.38"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></linearGradient>
  <linearGradient id="tron-rm-rim120-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-120 100 100)"><stop stop-color="#fff" stop-opacity="0.80"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.38"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></linearGradient>
  <linearGradient id="tron-rm-rim240-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-240 100 100)"><stop stop-color="#fff" stop-opacity="0.80"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.38"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0.62"/></linearGradient>
  <linearGradient id="tron-rm-plate0-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity="0.42"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.20"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.20"/><stop offset="1" stop-color="#000" stop-opacity="0.32"/></linearGradient>
  <linearGradient id="tron-rm-plate90-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-90 100 100)"><stop stop-color="#fff" stop-opacity="0.42"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.20"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.20"/><stop offset="1" stop-color="#000" stop-opacity="0.32"/></linearGradient>
  <linearGradient id="tron-rm-plate180-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-180 100 100)"><stop stop-color="#fff" stop-opacity="0.42"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.20"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.20"/><stop offset="1" stop-color="#000" stop-opacity="0.32"/></linearGradient>
  <linearGradient id="tron-rm-plate270-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-270 100 100)"><stop stop-color="#fff" stop-opacity="0.42"/><stop offset=".16" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.20"/><stop offset=".42" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".86" stop-color="#000" stop-opacity="0.20"/><stop offset="1" stop-color="#000" stop-opacity="0.32"/></linearGradient>
  <pattern id="tron-rm-hatch-__DISC_SURFACE__" width="2.3" height="2.3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 .6H2.3" stroke="var(--disc-reflection,#b9c7d3)" stroke-opacity=".065" stroke-width=".34"/><path d="M0 1.75H2.3" stroke="#000" stroke-opacity=".10" stroke-width=".3"/></pattern>
  <linearGradient id="tron-rm-shade-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity=".13"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
  <linearGradient id="tron-rm-gloss-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".38" stop-color="#fff" stop-opacity=".08"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
  <linearGradient id="tron-rm-gloss-soft-__DISC_SURFACE__" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity=".13"/><stop offset=".36" stop-color="#fff" stop-opacity=".03"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
  <radialGradient id="tron-rm-torus-shell-__DISC_SURFACE__" cx="100" cy="100" r="94" gradientUnits="userSpaceOnUse"><stop offset="0.7234" stop-color="#000" stop-opacity="0.360"/><stop offset="0.7511" stop-color="#000" stop-opacity="0.101"/><stop offset="0.7898" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.085"/><stop offset="0.8230" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.021"/><stop offset="0.8506" stop-color="#000" stop-opacity="0.000"/><stop offset="0.9170" stop-color="#000" stop-opacity="0.080"/><stop offset="0.9668" stop-color="#000" stop-opacity="0.200"/><stop offset="1.0000" stop-color="#000" stop-opacity="0.342"/></radialGradient>
  <radialGradient id="tron-rm-torus-bore-__DISC_SURFACE__" cx="100" cy="100" r="68.5" gradientUnits="userSpaceOnUse"><stop offset="0.7153" stop-color="#000" stop-opacity="0.400"/><stop offset="0.7438" stop-color="#000" stop-opacity="0.112"/><stop offset="0.7836" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.070"/><stop offset="0.8178" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.018"/><stop offset="0.8463" stop-color="#000" stop-opacity="0.000"/><stop offset="0.9146" stop-color="#000" stop-opacity="0.080"/><stop offset="0.9658" stop-color="#000" stop-opacity="0.200"/><stop offset="1.0000" stop-color="#000" stop-opacity="0.380"/></radialGradient>
  <path id="tron-rm-rib-hl-__DISC_SURFACE__" d="M54.4 18.7 62.6 14.7"/><path id="tron-rm-rib-sh-__DISC_SURFACE__" d="M61.6 38.2 54.1 43.7"/>
  <linearGradient id="tron-disc-shell-__DISC_SURFACE__" x1="0" y1="5" x2="0" y2="195" gradientUnits="userSpaceOnUse">
    <stop stop-color="var(--disc-edge-metal)"/>
    <stop offset=".12" stop-color="var(--disc-body-metal)"/>
    <stop offset=".37" stop-color="var(--disc-dark-metal)"/>
    <stop offset=".46" stop-color="var(--disc-body-metal)"/>
    <stop offset=".496" stop-color="var(--disc-reflection)" stop-opacity=".78"/>
    <stop offset=".535" stop-color="var(--disc-body-metal)"/>
    <stop offset=".71" stop-color="var(--disc-dark-metal)"/>
    <stop offset=".93" stop-color="var(--disc-body-metal)"/>
    <stop offset="1" stop-color="var(--disc-edge-metal)"/>
  </linearGradient>
  <linearGradient id="tron-disc-bore-__DISC_SURFACE__" x1="0" y1="30" x2="0" y2="170" gradientUnits="userSpaceOnUse">
    <stop stop-color="var(--disc-body-metal)"/>
    <stop offset=".29" stop-color="#070b10"/>
    <stop offset=".46" stop-color="var(--disc-dark-metal)"/>
    <stop offset=".50" stop-color="var(--disc-reflection)"/>
    <stop offset=".522" stop-color="var(--disc-body-metal)"/>
    <stop offset=".73" stop-color="#080c11"/>
    <stop offset="1" stop-color="var(--disc-edge-metal)"/>
  </linearGradient>
  <linearGradient id="tron-disc-brace-__DISC_SURFACE__" x1="52" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
    <stop stop-color="#040609"/>
    <stop offset=".22" stop-color="var(--disc-body-metal)"/>
    <stop offset=".77" stop-color="var(--disc-edge-metal)"/>
    <stop offset="1" stop-color="#0a1016"/>
  </linearGradient>
  <path id="tron-disc-light-track-__DISC_SURFACE__" d="M117.6 34.3 A68 68 0 1 1 82.4 34.3"/>
  <path id="tron-disc-rib-__DISC_SURFACE__" d="M53.8 18.2 63 13.9 61.9 38.6 53.5 44.6Z"/>
  <g id="tron-disc-emitter-__DISC_SURFACE__">
    <circle r="4.55" stroke="#000" stroke-opacity=".34" stroke-width="1.2"/>
    <circle r="3.8" fill="#080d12" stroke="var(--disc-edge-metal)" stroke-width=".8"/>
    <circle r="2.85" stroke="currentColor" stroke-opacity=".42" stroke-width=".65"/>
    <path d="M-3.4 0h.65 M2.75 0h.65 M0-3.4v.65 M0 2.75v.65" stroke="var(--disc-reflection)" stroke-width=".35"/>
    <circle r="2.28" fill="currentColor" stroke="none"/>
    <circle r="1.55" fill="var(--disc-lens)" fill-opacity=".82" stroke="none"/>
    <circle r=".9" fill="#fff" fill-opacity=".62" stroke="none"/>
    <path d="M-1.15-.6A1.3 1.3 0 0 1 .35-1.25" stroke="#fff" stroke-width=".34" stroke-opacity=".9" stroke-linecap="round"/>
    <path d="M-3.15-1.4A3.45 3.45 0 0 1 1.4-3.15" stroke="var(--disc-reflection)" stroke-width=".42" stroke-opacity=".6" stroke-linecap="round"/>
    <path d="M3.1 1.5A3.45 3.45 0 0 1-1.4 3.1" stroke="#000" stroke-width=".5" stroke-opacity=".5" stroke-linecap="round"/>
  </g>
  <g id="tron-disc-machined-base-__DISC_SURFACE__">
    <circle cx="100" cy="100" r="81" stroke="url(#tron-disc-shell-__DISC_SURFACE__)" stroke-width="26"/>
    <circle cx="100" cy="100" r="81" stroke="url(#tron-rm-brush-__DISC_SURFACE__)" stroke-width="26"/>
    <circle cx="100" cy="100" r="81" stroke="url(#tron-rm-torus-shell-__DISC_SURFACE__)" stroke-width="26"/>
    <circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.027" stroke-dasharray="110.27 508.94" transform="rotate(-75 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.027" stroke-dasharray="82 508.94" transform="rotate(-65 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.027" stroke-dasharray="59.38 508.94" transform="rotate(-57 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.027" stroke-dasharray="39.58 508.94" transform="rotate(-50 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.027" stroke-dasharray="22.62 508.94" transform="rotate(-44 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.027" stroke-dasharray="11.31 508.94" transform="rotate(-40 100 100)"/>
    <circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.028" stroke-dasharray="84.82 508.94" transform="rotate(114 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.028" stroke-dasharray="56.55 508.94" transform="rotate(124 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.028" stroke-dasharray="33.93 508.94" transform="rotate(132 100 100)"/><circle cx="100" cy="100" r="81" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="24" stroke-opacity="0.028" stroke-dasharray="14.14 508.94" transform="rotate(139 100 100)"/>
    <circle cx="100" cy="100" r="58.75" stroke="url(#tron-disc-bore-__DISC_SURFACE__)" stroke-width="19.5"/>
    <circle cx="100" cy="100" r="58.75" stroke="url(#tron-rm-brush-__DISC_SURFACE__)" stroke-width="19.5"/>
    <circle cx="100" cy="100" r="58.75" stroke="url(#tron-rm-torus-bore-__DISC_SURFACE__)" stroke-width="19.5"/>
    <circle cx="100" cy="100" r="58.75" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="17" stroke-opacity="0.028" stroke-dasharray="67.68 369.14" transform="rotate(-73 100 100)"/><circle cx="100" cy="100" r="58.75" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="17" stroke-opacity="0.028" stroke-dasharray="45.12 369.14" transform="rotate(-62 100 100)"/><circle cx="100" cy="100" r="58.75" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="17" stroke-opacity="0.028" stroke-dasharray="26.66 369.14" transform="rotate(-53 100 100)"/><circle cx="100" cy="100" r="58.75" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="17" stroke-opacity="0.028" stroke-dasharray="12.3 369.14" transform="rotate(-46 100 100)"/>
    <g fill="url(#tron-disc-brace-__DISC_SURFACE__)" stroke="#070d13" stroke-opacity=".8" stroke-width=".55">
      <use href="#tron-disc-rib-__DISC_SURFACE__"/>
      <use href="#tron-disc-rib-__DISC_SURFACE__" transform="translate(200 0) scale(-1 1)"/>
      <use href="#tron-disc-rib-__DISC_SURFACE__" transform="translate(0 200) scale(1 -1)"/>
      <use href="#tron-disc-rib-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
    </g>
    <g fill="none" stroke-linecap="round">
      <use href="#tron-rm-rib-hl-__DISC_SURFACE__" stroke="#fff" stroke-opacity=".42" stroke-width=".55"/>
      <use href="#tron-rm-rib-hl-__DISC_SURFACE__" stroke="#fff" stroke-opacity=".42" stroke-width=".55" transform="translate(200 0) scale(-1 1)"/>
      <use href="#tron-rm-rib-hl-__DISC_SURFACE__" stroke="#fff" stroke-opacity=".42" stroke-width=".55" transform="translate(0 200) scale(1 -1)"/>
      <use href="#tron-rm-rib-hl-__DISC_SURFACE__" stroke="#fff" stroke-opacity=".42" stroke-width=".55" transform="rotate(180 100 100)"/>
      <use href="#tron-rm-rib-sh-__DISC_SURFACE__" stroke="#000" stroke-opacity=".55" stroke-width=".9"/>
      <use href="#tron-rm-rib-sh-__DISC_SURFACE__" stroke="#000" stroke-opacity=".55" stroke-width=".9" transform="translate(200 0) scale(-1 1)"/>
      <use href="#tron-rm-rib-sh-__DISC_SURFACE__" stroke="#000" stroke-opacity=".55" stroke-width=".9" transform="translate(0 200) scale(1 -1)"/>
      <use href="#tron-rm-rib-sh-__DISC_SURFACE__" stroke="#000" stroke-opacity=".55" stroke-width=".9" transform="rotate(180 100 100)"/>
    </g>
    <circle cx="100" cy="100" r="93.9" stroke="currentColor" stroke-width="2.1"/>
    <circle cx="100" cy="100" r="92.1" stroke="var(--disc-lens)" stroke-width=".5" stroke-opacity=".52"/>
    <circle cx="100" cy="100" r="93.9" stroke="var(--disc-lens)" stroke-width=".38" stroke-opacity=".30"/>
    <circle cx="100" cy="100" r="95.25" stroke="url(#tron-rm-rim0-__DISC_SURFACE__)" stroke-width=".55"/>
    <circle cx="100" cy="100" r="90.5" stroke="#03080d" stroke-width="1.1" stroke-opacity=".7"/>
    <circle cx="100" cy="100" r="73.8" stroke="#05080c" stroke-width="1.45"/>
    <circle cx="100" cy="100" r="72.65" stroke="var(--disc-reflection)" stroke-opacity=".46" stroke-width=".65"/>
    <circle cx="100" cy="100" r="64.2" stroke="#05080b" stroke-width="1.05"/>
    <circle cx="100" cy="100" r="62.9" stroke="var(--disc-reflection)" stroke-opacity=".48" stroke-width=".55"/>
    <circle cx="100" cy="100" r="61.5" stroke="var(--disc-reflection)" stroke-opacity=".23" stroke-width=".45"/>
    <circle cx="100" cy="100" r="49.15" stroke="#05080b" stroke-width="1.1"/>
    <circle cx="100" cy="100" r="50.1" stroke="var(--disc-reflection)" stroke-width=".5" stroke-opacity=".6"/>
    <circle cx="100" cy="100" r="53.6" stroke="url(#tron-rm-seat-__DISC_SURFACE__)" stroke-width="9.2"/>
    <g stroke-linecap="round">
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="#040a10" stroke-width="7.8"/>
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="currentColor" stroke-width="6.1" stroke-opacity=".22"/>
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="currentColor" stroke-width="4.5"/>
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="var(--disc-lens)" stroke-width="2.9"/>
    </g>
    <g stroke-linecap="round" fill="none">
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="#fff" stroke-width=".7" stroke-opacity=".42"/>
    </g>
    <g>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="25" y="56"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="175" y="56"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="25" y="144"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="175" y="144"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="61" y="61" transform="translate(7.32 7.32) scale(.88)"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="139" y="61" transform="translate(16.68 7.32) scale(.88)"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="61" y="139" transform="translate(7.32 16.68) scale(.88)"/>
      <use href="#tron-disc-emitter-__DISC_SURFACE__" x="139" y="139" transform="translate(16.68 16.68) scale(.88)"/>
    </g>
  </g>
</defs>
<g class="disc-flynn">
  <g id="tron-body-flynn-__DISC_SURFACE__">
  <use href="#tron-disc-machined-base-__DISC_SURFACE__"/>
  <path d="M27 51a88 88 0 0 1 19-21 M154 30a88 88 0 0 1 19 21
           M27 149a88 88 0 0 0 19 21 M154 170a88 88 0 0 0 19-21"
    fill="none" stroke="var(--disc-reflection)" stroke-width="1.3" stroke-opacity=".54"/>
  <path d="M96 38h8 M97 42h6" fill="none" stroke="currentColor" stroke-opacity=".56" stroke-width=".7" stroke-linecap="round"/>
</g>
  <use href="#tron-body-flynn-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>
<g class="disc-quorra">
  <g id="tron-body-quorra-__DISC_SURFACE__">
  <use href="#tron-disc-machined-base-__DISC_SURFACE__"/>
  <path d="M83 16a86 86 0 0 1 34 0 M83 184a86 86 0 0 0 34 0
           M16 83a86 86 0 0 0 0 34 M184 83a86 86 0 0 1 0 34"
    fill="none" stroke="var(--disc-lens)" stroke-width="1.2" stroke-opacity=".82" stroke-linecap="round"/>
  <circle cx="100" cy="100" r="56.8" stroke="var(--disc-reflection)" stroke-width=".75" stroke-opacity=".55"
    stroke-dasharray="24 65.2" transform="rotate(78 100 100)"/>
  <path d="M96 37h8 M98 40h4 M99 43h2" fill="none" stroke="var(--disc-lens)" stroke-opacity=".8" stroke-width=".75" stroke-linecap="round"/>
</g>
  <use href="#tron-body-quorra-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>`;
    const mechanicalDiscSvg = `<defs>
  <radialGradient id="tron-rm-torus-alloy-__DISC_SURFACE__" cx="100" cy="100" r="96" gradientUnits="userSpaceOnUse"><stop offset="0.5417" stop-color="#000" stop-opacity="0.360"/><stop offset="0.5875" stop-color="#000" stop-opacity="0.101"/><stop offset="0.6517" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.085"/><stop offset="0.7067" stop-color="var(--disc-reflection,#b9c7d3)" stop-opacity="0.021"/><stop offset="0.7525" stop-color="#000" stop-opacity="0.000"/><stop offset="0.8625" stop-color="#000" stop-opacity="0.080"/><stop offset="0.9450" stop-color="#000" stop-opacity="0.200"/><stop offset="1.0000" stop-color="#000" stop-opacity="0.342"/></radialGradient>
  <clipPath id="tron-rm-clip-lock-__DISC_SURFACE__"><use href="#tron-rinzler-lock-__DISC_SURFACE__"/></clipPath>
  <path id="tron-rm-seg-plate-__DISC_SURFACE__" d="M101 8h20l16 6 10 7-4 14-11-4-8-9h-21Z"/>
  <clipPath id="tron-rm-clip-seg-__DISC_SURFACE__"><use href="#tron-rm-seg-plate-__DISC_SURFACE__"/></clipPath>
  <linearGradient id="tron-detail-alloy-__DISC_SURFACE__" x1="0" y1="5" x2="0" y2="195" gradientUnits="userSpaceOnUse">
    <stop stop-color="color-mix(in srgb, currentColor 12%, #242d39)"/>
    <stop offset=".29" stop-color="#151b23"/>
    <stop offset=".45" stop-color="#2b333c"/>
    <stop offset=".5" stop-color="color-mix(in srgb, currentColor 12%, #68737d)"/>
    <stop offset=".57" stop-color="#222a32"/>
    <stop offset=".83" stop-color="#11161e"/>
    <stop offset="1" stop-color="color-mix(in srgb, currentColor 10%, #313b45)"/>
  </linearGradient>
  <linearGradient id="tron-detail-bevel-__DISC_SURFACE__" x1="0" y1="7" x2="0" y2="193" gradientUnits="userSpaceOnUse">
    <stop stop-color="#65717d"/>
    <stop offset=".22" stop-color="#222b36"/>
    <stop offset=".49" stop-color="#85929d"/>
    <stop offset=".56" stop-color="#34424c"/>
    <stop offset=".78" stop-color="#171d25"/>
    <stop offset="1" stop-color="#54606a"/>
  </linearGradient>
  <g id="tron-detail-round-base-__DISC_SURFACE__">
    <circle cx="100" cy="100" r="72.5" stroke="#0c1016" stroke-width="49"/>
    <circle cx="100" cy="100" r="74" stroke="url(#tron-detail-alloy-__DISC_SURFACE__)" stroke-width="44"/>
    <circle cx="100" cy="100" r="74" stroke="url(#tron-rm-brush-__DISC_SURFACE__)" stroke-width="44"/>
    <circle cx="100" cy="100" r="74" stroke="url(#tron-rm-torus-alloy-__DISC_SURFACE__)" stroke-width="44"/>
    <circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.030" stroke-dasharray="103.32 464.96" transform="rotate(-78 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.030" stroke-dasharray="77.49 464.96" transform="rotate(-68 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.030" stroke-dasharray="54.24 464.96" transform="rotate(-59 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.030" stroke-dasharray="33.58 464.96" transform="rotate(-51 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.030" stroke-dasharray="15.5 464.96" transform="rotate(-44 100 100)"/>
    <circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.025" stroke-dasharray="82.66 464.96" transform="rotate(110 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.025" stroke-dasharray="56.83 464.96" transform="rotate(120 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.025" stroke-dasharray="33.58 464.96" transform="rotate(129 100 100)"/><circle cx="100" cy="100" r="74" stroke="var(--disc-reflection,#b9c7d3)" stroke-width="40" stroke-opacity="0.025" stroke-dasharray="12.92 464.96" transform="rotate(137 100 100)"/>
    <circle cx="100" cy="100" r="96" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="1.7"/>
    <circle cx="100" cy="100" r="97.15" stroke="url(#tron-rm-rim0-__DISC_SURFACE__)" stroke-width=".5"/>
    <circle cx="100" cy="100" r="93.6" stroke="#090d14" stroke-width=".8"/>
    <circle cx="100" cy="100" r="57.5" stroke="#090c12" stroke-width="10" stroke-opacity=".64"/>
    <circle cx="100" cy="100" r="54.1" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="1.2"/>
    <circle cx="100" cy="100" r="52.85" stroke="#000" stroke-opacity=".38" stroke-width="1.3"/>
    <circle cx="100" cy="100" r="49.6" stroke="#080b11" stroke-width="1.5"/>
    <circle cx="100" cy="100" r="53.6" stroke="url(#tron-rm-seat-__DISC_SURFACE__)" stroke-width="9.2"/>
  </g>
  <g id="tron-detail-contact-__DISC_SURFACE__">
    <circle r="3.95" stroke="#000" stroke-opacity=".36" stroke-width="1.1"/>
    <circle r="3.2" fill="#0b0f16" stroke="#65717d" stroke-width=".7"/>
    <circle r="1.85" fill="currentColor" stroke-width=".35"/>
    <path d="M-1 0H1" stroke="#fff" stroke-opacity=".65" stroke-width=".6"/>
    <path d="M-2.65-1.2A2.9 2.9 0 0 1 1.2-2.65" stroke="#a9b8c5" stroke-opacity=".62" stroke-width=".38" stroke-linecap="round"/>
    <path d="M2.6 1.2A2.9 2.9 0 0 1-1.2 2.6" stroke="#000" stroke-opacity=".5" stroke-width=".5" stroke-linecap="round"/>
    <path d="M-1.1-.55A1.2 1.2 0 0 1 .3-1.15" stroke="#fff" stroke-opacity=".78" stroke-width=".3" stroke-linecap="round"/>
  </g>
  <path id="tron-clu-bus-__DISC_SURFACE__" d="M101 14h16l8 8h14l17 13v9l13 13h10"/>
  <path id="tron-rinzler-lock-__DISC_SURFACE__" d="M82 10h36l5 5-7 7H84l-7-7Z"/>
  <path id="tron-sierra-trace-__DISC_SURFACE__" d="M105 17h14l9 9h15l8 8v10l10 10h12l8 10"/>
  <g id="tron-sierra-segment-__DISC_SURFACE__">
    <path d="M101 8h20l16 6 10 7-4 14-11-4-8-9h-21Z"
      fill="#323342" stroke="#0b0c14" stroke-width="1.4"/>
    <use href="#tron-sierra-trace-__DISC_SURFACE__" stroke="#0a0d15" stroke-width="4.2"/>
    <use href="#tron-sierra-trace-__DISC_SURFACE__" stroke-width="1.65"/>
    <path d="M130 41h8l9 8v8l8 7h8M144 26v6l14 13h6"
      stroke="#65c7e4" stroke-opacity=".75" stroke-width=".95"/>
    <path d="M108 13h9m-9 7h8M137 28l4 4m19 20h3"
      stroke="#efe0ff" stroke-opacity=".72" stroke-width=".8"/>
    <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(181 64) scale(.88)"/>
    <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(163 64) scale(.65)"/>
  </g>
</defs>
<g class="disc-clu">
  <g id="tron-body-clu-__DISC_SURFACE__">
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="95.1" stroke-width="1.4" stroke-opacity=".72"/>
  <circle cx="100" cy="100" r="64.5" stroke="#5b4931" stroke-width="1.1"/>
  <g transform="translate(0.65 1.0)" stroke="#000" stroke-opacity="0.34"><path d="M118 25.2 A77 77 0 1 1 82 25.2 M116.5 31 A71 71 0 1 1 83.5 31" stroke-width="6.4" stroke-linecap="square"/></g>
  <path d="M118 25.2 A77 77 0 1 1 82 25.2 M116.5 31 A71 71 0 1 1 83.5 31"
    stroke="#110c08" stroke-width="5.8" stroke-linecap="square"/>
  <path d="M118 25.2 A77 77 0 1 1 82 25.2 M116.5 31 A71 71 0 1 1 83.5 31"
    stroke-width="2.65" stroke-linecap="round"/>
  <path d="M118 25.2 A77 77 0 1 1 82 25.2" stroke="#ffefd1" stroke-width=".8" stroke-opacity=".92"/>
  <g transform="translate(0.65 1.0)" stroke="#000" stroke-opacity="0.32" stroke-width="4.4"><use href="#tron-clu-bus-__DISC_SURFACE__"/><use href="#tron-clu-bus-__DISC_SURFACE__" transform="translate(200 0) scale(-1 1)"/><use href="#tron-clu-bus-__DISC_SURFACE__" transform="rotate(180 100 100)"/><use href="#tron-clu-bus-__DISC_SURFACE__" transform="translate(0 200) scale(1 -1)"/></g>
  <g stroke="#101117" stroke-width="3.4">
    <use href="#tron-clu-bus-__DISC_SURFACE__"/>
    <use href="#tron-clu-bus-__DISC_SURFACE__" transform="translate(200 0) scale(-1 1)"/>
    <use href="#tron-clu-bus-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
    <use href="#tron-clu-bus-__DISC_SURFACE__" transform="translate(0 200) scale(1 -1)"/>
  </g>
  <g stroke-width="1.1">
    <use href="#tron-clu-bus-__DISC_SURFACE__"/>
    <use href="#tron-clu-bus-__DISC_SURFACE__" transform="translate(200 0) scale(-1 1)"/>
    <use href="#tron-clu-bus-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
    <use href="#tron-clu-bus-__DISC_SURFACE__" transform="translate(0 200) scale(1 -1)"/>
  </g>
  <path d="M93 14h14l-2 4H95ZM93 186h14l-2-4H95Z" fill="currentColor" stroke="none"/>
  <path d="M94.2 14.5h11.6M95.4 182.5h9.2" stroke="#fff" stroke-opacity=".5" stroke-width=".45"/>
  <path d="M95.6 17.7h8.8M94.4 185.6h11.2" stroke="#000" stroke-opacity=".32" stroke-width=".5"/>
  <path d="M90 38h20m-17 3h14 M90 162h20m-17-3h14" stroke="#ffe4b6" stroke-opacity=".64" stroke-width="1"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="21" y="57"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="179" y="57"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="21" y="143"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="179" y="143"/>
</g>
  <use href="#tron-body-clu-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>
<g class="disc-rinzler">
  <g id="tron-body-rinzler-__DISC_SURFACE__">
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="95.3" stroke-width="1.5"/>
  <circle cx="100" cy="100" r="87" stroke="#140b0b" stroke-width="9"/>
  <circle cx="100" cy="100" r="74.5" stroke="#160b0a" stroke-width="8"/>
  <circle cx="100" cy="100" r="87" stroke-width="3.5" stroke-dasharray="123 13.66" transform="rotate(4 100 100)"/>
  <circle cx="100" cy="100" r="74.5" stroke-width="3.3" stroke-dasharray="106 11.02" transform="rotate(46 100 100)"/>
  <circle cx="100" cy="100" r="90.1" stroke="#ffbb83" stroke-width=".7" stroke-dasharray="114 27.53" transform="rotate(8 100 100)"/>
  <circle cx="100" cy="100" r="70.4" stroke="#ffd1a5" stroke-width=".75" stroke-opacity=".86" stroke-dasharray="78 32.58" transform="rotate(54 100 100)"/>
  <circle cx="100" cy="100" r="61" stroke="#963e2b" stroke-width="1.6" stroke-dasharray="41 6.91" transform="rotate(12 100 100)"/>
  <g transform="translate(.7 1.1)" fill="#000" fill-opacity=".42" stroke="none"><use href="#tron-rinzler-lock-__DISC_SURFACE__"/><use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(90 100 100)"/><use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(180 100 100)"/><use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(270 100 100)"/></g>
  <g fill="#363239" stroke="#0b0c11" stroke-width="1.3">
    <use href="#tron-rinzler-lock-__DISC_SURFACE__"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(90 100 100)"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(270 100 100)"/>
  </g>
  <g fill="none">
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" clip-path="url(#tron-rm-clip-lock-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.2"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(90 100 100)" clip-path="url(#tron-rm-clip-lock-__DISC_SURFACE__)" stroke="url(#tron-rm-plate90-__DISC_SURFACE__)" stroke-width="2.2"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(180 100 100)" clip-path="url(#tron-rm-clip-lock-__DISC_SURFACE__)" stroke="url(#tron-rm-plate180-__DISC_SURFACE__)" stroke-width="2.2"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(270 100 100)" clip-path="url(#tron-rm-clip-lock-__DISC_SURFACE__)" stroke="url(#tron-rm-plate270-__DISC_SURFACE__)" stroke-width="2.2"/>
  </g>
  <path d="M88 16h24 M184 88v24 M112 184H88 M16 112V88" stroke-width="1.65" stroke-linecap="round"/>
  <path d="M76 50l-5 5m10-2-5 5 M124 50l5 5m-10-2 5 5
           M76 150l-5-5m10 2-5-5 M124 150l5-5m-10 2 5-5"
    stroke="#ffc29a" stroke-opacity=".73" stroke-width="1.4"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="42" y="57"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="158" y="57"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="42" y="143"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="158" y="143"/>
</g>
  <use href="#tron-body-rinzler-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>
<g class="disc-sierra">
  <g id="tron-body-sierra-__DISC_SURFACE__">
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="94.7" stroke-width="1.8" stroke-dasharray="57 17.38" transform="rotate(7 100 100)"/>
  <path d="M100 29 150.2 49.8 171 100 150.2 150.2 100 171 49.8 150.2 29 100 49.8 49.8Z"
    stroke="#151522" stroke-width="7.2"/>
  <path d="M100 29 150.2 49.8 171 100 150.2 150.2 100 171 49.8 150.2 29 100 49.8 49.8Z"
    stroke-width="2.2" stroke-opacity=".86" stroke-dasharray="31 23.34"/>
  <circle cx="100" cy="100" r="57.5" stroke="#d2b2ff" stroke-width="1.1"
    stroke-opacity=".82" stroke-dasharray="19 26.16" transform="rotate(13 100 100)"/>
  <g transform="translate(.7 1.1)" fill="#000" fill-opacity=".42" stroke="none"><use href="#tron-rm-seg-plate-__DISC_SURFACE__"/><use href="#tron-rm-seg-plate-__DISC_SURFACE__" transform="rotate(90 100 100)"/><use href="#tron-rm-seg-plate-__DISC_SURFACE__" transform="rotate(180 100 100)"/><use href="#tron-rm-seg-plate-__DISC_SURFACE__" transform="rotate(270 100 100)"/></g>
  <use href="#tron-sierra-segment-__DISC_SURFACE__"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__" transform="rotate(90 100 100)"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__" transform="rotate(270 100 100)"/>
  <g fill="none">
    <use href="#tron-rm-seg-plate-__DISC_SURFACE__" clip-path="url(#tron-rm-clip-seg-__DISC_SURFACE__)" stroke="url(#tron-rm-plate0-__DISC_SURFACE__)" stroke-width="2.2"/>
    <use href="#tron-rm-seg-plate-__DISC_SURFACE__" transform="rotate(90 100 100)" clip-path="url(#tron-rm-clip-seg-__DISC_SURFACE__)" stroke="url(#tron-rm-plate90-__DISC_SURFACE__)" stroke-width="2.2"/>
    <use href="#tron-rm-seg-plate-__DISC_SURFACE__" transform="rotate(180 100 100)" clip-path="url(#tron-rm-clip-seg-__DISC_SURFACE__)" stroke="url(#tron-rm-plate180-__DISC_SURFACE__)" stroke-width="2.2"/>
    <use href="#tron-rm-seg-plate-__DISC_SURFACE__" transform="rotate(270 100 100)" clip-path="url(#tron-rm-clip-seg-__DISC_SURFACE__)" stroke="url(#tron-rm-plate270-__DISC_SURFACE__)" stroke-width="2.2"/>
  </g>
</g>
  <use href="#tron-body-sierra-__DISC_SURFACE__" filter="url(#tron-bloom-__DISC_SURFACE__)" opacity="0.85" style="mix-blend-mode:screen"/>
</g>`;
    const aresDiscSvg = `<g class="disc-ares">
  <defs>
    <path id="tron-ares-hull-__DISC_SURFACE__" d="M15.6727 77.3561 Q9.7895 67.1661 11.1231 64.8562 L25.1261 40.6023 Q26.4597 38.2924 38.2262 38.2924 L161.7738 38.2924 Q173.5403 38.2924 174.8739 40.6023 L188.8769 64.8562 Q190.2105 67.1661 184.3273 77.3561 L122.5534 184.3515 Q116.6702 194.5415 114.0030 194.5415 L85.9970 194.5415 Q83.3298 194.5415 77.4466 184.3515 Z"/>
    <path id="tron-ares-opening-__DISC_SURFACE__" d="M53.4443 87.4987 Q50.1963 81.8729 50.9326 80.5977 L58.6634 67.2075 Q59.3996 65.9323 65.8957 65.9323 L134.1043 65.9323 Q140.6004 65.9323 141.3366 67.2075 L149.0674 80.5977 Q149.8037 81.8729 146.5557 87.4987 L112.4514 146.5691 Q109.2034 152.1948 107.7308 152.1948 L92.2692 152.1948 Q90.7966 152.1948 87.5486 146.5691 Z"/>
    <clipPath id="__ARES_APERTURE__"><use href="#tron-ares-opening-__DISC_SURFACE__"/></clipPath>
    <linearGradient id="tron-ares-strut-metal-__DISC_SURFACE__" x1="50" y1="135" x2="145" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#141720"/>
      <stop offset=".24" stop-color="#49505a"/>
      <stop offset=".5" stop-color="#777a82"/>
      <stop offset=".64" stop-color="#373941"/>
      <stop offset="1" stop-color="#191b23"/>
    </linearGradient>
    <g id="tron-ares-strut-__DISC_SURFACE__">
      <path d="M55 135 78 177 84 188H116L122 177 145 135 123 144 110 166H90L77 144Z"
        fill="url(#tron-ares-strut-metal-__DISC_SURFACE__)" stroke="#111019" stroke-width="1.6"/>
      <path d="M55 135 78 177 84 188H116L122 177 145 135 123 144 110 166H90L77 144Z" fill="url(#tron-rm-hatch-__DISC_SURFACE__)" stroke="none"/>
      <path d="M55 135 78 177 84 188H116L122 177 145 135 123 144 110 166H90L77 144Z" fill="url(#tron-rm-shade-__DISC_SURFACE__)" stroke="none"/>
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124" stroke="#000" stroke-opacity=".32" stroke-width="11" stroke-linecap="round" transform="translate(.5 .9)"/>
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124" stroke="currentColor" stroke-width="15.5" stroke-opacity=".045" stroke-linecap="round"/>
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124" stroke="currentColor" stroke-width="12" stroke-opacity=".08" stroke-linecap="round"/>
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124"
        stroke="#1c0d10" stroke-width="9" stroke-linecap="round"/>
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124"
        stroke="currentColor" stroke-width="4.15" stroke-linecap="round"/>
      <path d="M60 128 81 162Q83 165 89 165H111Q117 165 119 162L140 128"
        stroke="#ffc5b9" stroke-opacity=".72" stroke-width=".85" stroke-linecap="round"/>
      <path d="M86 176H114L111 187H89Z" fill="#23262e" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="1.2"/>
      <path d="M93 179V184 M100 179V184 M107 179V184" stroke-width="1.5" stroke-linecap="square"/>
      <path d="M86.9 176.5H113.1" stroke="#fff" stroke-opacity=".42" stroke-width=".45"/>
      <path d="M88.7 186.6H111.3" stroke="#000" stroke-opacity=".4" stroke-width=".55"/>
      <path d="M70 152l3 5m8 9 3 5 M130 152l-3 5m-8 9-3 5" stroke="#c0a6a2" stroke-width=".8" stroke-opacity=".72"/>
      <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(69 146) scale(.73)"/>
      <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(131 146) scale(.73)"/>
    </g>
  </defs>
  <path d="M15.6727 77.3561 Q9.7895 67.1661 11.1231 64.8562 L25.1261 40.6023 Q26.4597 38.2924 38.2262 38.2924 L161.7738 38.2924 Q173.5403 38.2924 174.8739 40.6023 L188.8769 64.8562 Q190.2105 67.1661 184.3273 77.3561 L122.5534 184.3515 Q116.6702 194.5415 114.0030 194.5415 L85.9970 194.5415 Q83.3298 194.5415 77.4466 184.3515 Z M53.4443 87.4987 Q50.1963 81.8729 50.9326 80.5977 L58.6634 67.2075 Q59.3996 65.9323 65.8957 65.9323 L134.1043 65.9323 Q140.6004 65.9323 141.3366 67.2075 L149.0674 80.5977 Q149.8037 81.8729 146.5557 87.4987 L112.4514 146.5691 Q109.2034 152.1948 107.7308 152.1948 L92.2692 152.1948 Q90.7966 152.1948 87.5486 146.5691 Z" fill="url(#tron-detail-alloy-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <path d="M15.6727 77.3561 Q9.7895 67.1661 11.1231 64.8562 L25.1261 40.6023 Q26.4597 38.2924 38.2262 38.2924 L161.7738 38.2924 Q173.5403 38.2924 174.8739 40.6023 L188.8769 64.8562 Q190.2105 67.1661 184.3273 77.3561 L122.5534 184.3515 Q116.6702 194.5415 114.0030 194.5415 L85.9970 194.5415 Q83.3298 194.5415 77.4466 184.3515 Z M53.4443 87.4987 Q50.1963 81.8729 50.9326 80.5977 L58.6634 67.2075 Q59.3996 65.9323 65.8957 65.9323 L134.1043 65.9323 Q140.6004 65.9323 141.3366 67.2075 L149.0674 80.5977 Q149.8037 81.8729 146.5557 87.4987 L112.4514 146.5691 Q109.2034 152.1948 107.7308 152.1948 L92.2692 152.1948 Q90.7966 152.1948 87.5486 146.5691 Z" fill="url(#tron-rm-hatch-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <path d="M15.6727 77.3561 Q9.7895 67.1661 11.1231 64.8562 L25.1261 40.6023 Q26.4597 38.2924 38.2262 38.2924 L161.7738 38.2924 Q173.5403 38.2924 174.8739 40.6023 L188.8769 64.8562 Q190.2105 67.1661 184.3273 77.3561 L122.5534 184.3515 Q116.6702 194.5415 114.0030 194.5415 L85.9970 194.5415 Q83.3298 194.5415 77.4466 184.3515 Z M53.4443 87.4987 Q50.1963 81.8729 50.9326 80.5977 L58.6634 67.2075 Q59.3996 65.9323 65.8957 65.9323 L134.1043 65.9323 Q140.6004 65.9323 141.3366 67.2075 L149.0674 80.5977 Q149.8037 81.8729 146.5557 87.4987 L112.4514 146.5691 Q109.2034 152.1948 107.7308 152.1948 L92.2692 152.1948 Q90.7966 152.1948 87.5486 146.5691 Z" fill="url(#tron-rm-shade-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="currentColor" stroke-width="17" stroke-opacity=".035"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="currentColor" stroke-width="12.5" stroke-opacity=".06"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="currentColor" stroke-width="9.6" stroke-opacity=".10"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="url(#tron-rm-rim0-__DISC_SURFACE__)" stroke-width="8.1"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="#030508" stroke-width="7.3"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="4.8"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke-width="2.45"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="#ffb9a6" stroke-width=".72" stroke-dasharray="1 3"/>
  <g clip-path="url(#__ARES_APERTURE__)">
    <image class="tron-ares-art" x="45" y="45" width="110" height="110" preserveAspectRatio="xMidYMid slice"/>
  </g>
  <use href="#tron-ares-opening-__DISC_SURFACE__" stroke="#000" stroke-opacity=".5" stroke-width="7" clip-path="url(#__ARES_APERTURE__)"/>
  <use href="#tron-ares-opening-__DISC_SURFACE__" stroke="currentColor" stroke-width="14" stroke-opacity=".05"/>
  <use href="#tron-ares-opening-__DISC_SURFACE__" stroke="currentColor" stroke-width="10.4" stroke-opacity=".09"/>
  <use href="#tron-ares-opening-__DISC_SURFACE__" stroke="#090a0d" stroke-width="5.1"/>
  <use href="#tron-ares-opening-__DISC_SURFACE__" stroke-width="2.2"/>
  <use href="#tron-ares-strut-__DISC_SURFACE__"/>
  <use href="#tron-ares-strut-__DISC_SURFACE__" transform="rotate(120 100 100)"/>
  <use href="#tron-ares-strut-__DISC_SURFACE__" transform="rotate(240 100 100)"/>
</g>`;
    // Keep the SVG styles with their markup when Marketplace caches an older user.css.
    const identityDiscStyles = `[data-tron-disc-scheme="flynn"] .tron-shared-disc {
  --disc-dark-metal: #111a25;
  --disc-body-metal: #233240;
  --disc-edge-metal: #3d5367;
  --disc-reflection: #8ca0b0;
  --disc-lens: #cbf5ff;
}

[data-tron-disc-scheme="quorra"] .tron-shared-disc {
  --disc-dark-metal: #151b20;
  --disc-body-metal: #334049;
  --disc-edge-metal: #53616a;
  --disc-reflection: #bac8ce;
  --disc-lens: #f6ffff;
}

.tron-shared-disc > g {
  display: none;
}

${Object.keys(o)
    .map((scheme) => {
        const name = scheme.toLowerCase();
        return `[data-tron-disc-scheme="${name}"] .tron-shared-disc > .disc-${name} { display: inline; }`;
    })
    .join("\n")}

/* Marketplace can append an older user.css after the SVG styles. */
#tron-hud .tron-disc,
#tron-hud .tron-rotor {
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
}

#tron-hud .tron-rotor {
  animation: none;
  isolation: isolate;
  /* Scale the cover and rim together, compensating for the SVG margins. */
  scale: calc(100 / 97.4);
}

:is([data-tron-disc-scheme="flynn"], [data-tron-disc-scheme="quorra"]) #tron-hud .tron-rotor {
  scale: calc(100 / 95.525);
}

#tron-hud .tron-rotor::before {
  content: none;
}

/* Rotação feita no compositor (transform direto, sem propriedade registrada herdável):
   o SVG é rasterizado uma vez e só a matriz muda a cada quadro, sem recalcular
   o estilo de toda a subárvore. A arte do Ares gira ao contrário com a mesma animação. */
@keyframes tron-disc-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.tron-shared-disc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--grid-light, var(--spice-button, #70e8ff));
  filter: drop-shadow(0 0 4px currentColor);
  pointer-events: none;
  overflow: visible;
  animation: tron-disc-spin 14s linear infinite paused;
  transform-origin: center;
  will-change: transform;
  shape-rendering: geometricPrecision;
  backface-visibility: hidden;
}

.tron-rotor,
.tron-npv-disc,
.tron-pip-disc {
  --tron-disc-art-size: 49%;
  --tron-disc-art-inset: calc((100% - var(--tron-disc-art-size)) / 2);
}

#tron-hud .tron-rotor img,
.tron-npv-disc > .tron-npv-art,
.tron-pip-disc > .tron-pip-art {
  width: var(--tron-disc-art-size);
  height: var(--tron-disc-art-size);
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 0 0 2px #000;
  filter: saturate(0.8) contrast(1.1);
  z-index: 2;
}

.tron-npv-disc > .tron-npv-art {
  position: absolute !important;
  inset: var(--tron-disc-art-inset);
  width: var(--tron-disc-art-size) !important;
  height: var(--tron-disc-art-size) !important;
  border-radius: 50% !important;
  transform: none !important;
  animation: none !important;
}

.tron-rotor::after,
.tron-npv-disc::after,
.tron-pip-disc::after {
  content: "";
  position: absolute;
  inset: var(--tron-disc-art-inset);
  border-radius: 50%;
  z-index: 3;
  pointer-events: none;
  background: repeating-linear-gradient(0deg, #0004 0 1px, transparent 1px 4px);
}

.tron-playing .tron-shared-disc,
.tron-npv-active > .tron-shared-disc,
.tron-playing .tron-ares-art,
.tron-npv-active > .tron-shared-disc .tron-ares-art {
  animation-play-state: running;
}

body.tron-idle .tron-shared-disc,
body.tron-idle .tron-ares-art {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .tron-shared-disc,
  .tron-ares-art {
    animation: none !important;
  }
}

[data-tron-disc-scheme="ares"]
  :is(.tron-rotor img, .tron-npv-disc > .tron-npv-art, .tron-pip-art),
[data-tron-disc-scheme="ares"] :is(.tron-rotor, .tron-npv-disc, .tron-pip-disc)::after {
  display: none;
}

/* The aperture rotates with the disc while the image keeps its orientation. */
.tron-ares-art {
  transform-box: view-box;
  transform-origin: center;
  animation: tron-disc-spin 14s linear infinite reverse paused;
  filter: saturate(0.8) contrast(1.1);
}
`;

    const identityDiscSvg =
        '<svg class="tron-shared-disc" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-linejoin="round" shape-rendering="geometricPrecision" overflow="visible" focusable="false" aria-hidden="true">' +
        machinedDiscSvg +
        mechanicalDiscSvg +
        aresDiscSvg +
        thorneDiscSvg +
        abraxasDiscSvg +
        yoriDiscSvg +
        "</svg>";
    function renderIdentityDisc(surface) {
        return identityDiscSvg
            .replaceAll("__DISC_SURFACE__", surface)
            .replaceAll("__ARES_APERTURE__", "tron-ares-aperture-" + surface);
    }
    function setIdentityDiscCover(container, url) {
        const artwork = container.querySelector(".tron-ares-art");
        if (url) artwork?.setAttribute("href", url);
        else artwork?.removeAttribute("href");
    }
    function renderLightCycleSvg(surface) {
        const id = "tron-cycle-" + surface;
        return `<svg class="tron-light-cycle" viewBox="0 0 260 120" aria-hidden="true" focusable="false"
    stroke-linecap="round" stroke-linejoin="round">
  <defs>
    <linearGradient id="${id}-shell" x2="0" y2="1">
      <stop stop-color="#99c4d7"/>
      <stop offset=".08" stop-color="#344e61"/>
      <stop offset=".32" stop-color="#0c1c29"/>
      <stop offset=".54" stop-color="#243745"/>
      <stop offset=".58" stop-color="#0a141d"/>
      <stop offset="1" stop-color="#020508"/>
    </linearGradient>
    <linearGradient id="${id}-alloy" x1=".08" y1=".18" x2=".93" y2=".84">
      <stop stop-color="#152735"/>
      <stop offset=".17" stop-color="#87b0c5"/>
      <stop offset=".26" stop-color="#334f62"/>
      <stop offset=".54" stop-color="#060d16"/>
      <stop offset=".81" stop-color="#4a687c"/>
      <stop offset=".92" stop-color="#b1dcea"/>
      <stop offset="1" stop-color="#172837"/>
    </linearGradient>
    <radialGradient id="${id}-halo">
      <stop offset=".46" stop-color="currentColor" stop-opacity="0"/>
      <stop offset=".77" stop-color="currentColor" stop-opacity=".92"/>
      <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}-core">
      <stop stop-color="white" stop-opacity=".88"/>
      <stop offset=".38" stop-color="currentColor" stop-opacity=".8"/>
      <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}-glass" x2=".15" y2="1">
      <stop stop-color="#bbebff"/>
      <stop offset=".2" stop-color="#35586e"/>
      <stop offset=".46" stop-color="#060c12"/>
      <stop offset=".82" stop-color="#02050a"/>
      <stop offset="1" stop-color="#284856"/>
    </linearGradient>
    <g id="${id}-wheel">
      <circle r="36.5" fill="#03070b" stroke="#172633" stroke-width="1.5"/>
      <circle r="33.5" fill="url(#${id}-shell)" stroke="url(#${id}-alloy)" stroke-width="1.5"/>
      <circle r="24" fill="url(#${id}-alloy)" stroke="#060c12" stroke-width="2.5"/>
      <circle r="19.5" fill="#010407"/>
      <path d="M-19 5A19.7 19.7 0 0 0 14 14M-12-16A20 20 0 0 1 7-18.7"
        fill="none" stroke="#8ac2dc" stroke-width="1.4"/>
      <circle r="36" fill="url(#${id}-halo)"/>
      <circle r="28" fill="none" stroke="currentColor" stroke-width="7"/>
      <circle r="28" fill="none" stroke="white" stroke-opacity=".48" stroke-width="2.2"/>
      <path d="M-24-14Q-18-25-6-27.5M11 25.8Q20 22 24 14" fill="none" stroke="white" stroke-opacity=".6" stroke-width="1.6"/>
    </g>
  </defs>

  <!-- Continuous spine, front fairing and undertray -->
  <path d="M4 73Q5 43 25 33L68 30C88 28 113 16 134 14L158 34L180 29
    C192 27 224 35 236 41Q256 52 257 76L225 96L203 112L181 110
    C149 91 98 82 65 94L36 103Z" fill="url(#${id}-shell)" stroke="#020609" stroke-width="3"/>
  <path d="M7 61Q11 40 27 34L70 31L92 28L105 49L69 62Q54 25 7 61Z
    M160 35L181 29Q191 27 223 37L241 46Q204 27 189 56L169 62Z" fill="url(#${id}-alloy)"/>
  <path d="M16 42Q24 33 37 33L67 31M164 34L182 29Q191 28 222 37" fill="none" stroke="#c5efff" stroke-width="2"/>
  <path d="M22 36L37 35M79 32L69 44L59 47M186 35L203 40" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <path d="M65 92Q114 77 184 107L177 79L74 75Z" fill="#020509"/>
  <path d="M80 89Q124 81 176 103" fill="none" stroke="#466277" stroke-width="1.5"/>
  <use href="#${id}-wheel" x="40" y="77"/>
  <use href="#${id}-wheel" x="220" y="77"/>
  <ellipse cx="253" cy="76" rx="9" ry="27" fill="url(#${id}-core)"/>
  <path d="M251 58Q261 76 252 95" fill="none" stroke="currentColor" stroke-width="7" stroke-opacity=".48"/>
  <path d="M251 58Q261 76 252 95" fill="none" stroke="#efffff" stroke-width="3.6"/>

  <!-- Recessed drive unit and luminous side channel -->
  <path d="M119 51Q146 48 159 55Q175 60 176 97L157 89L119 84Z" fill="#03080d"/>
  <rect x="124" y="59" width="43" height="22" rx="10" fill="url(#${id}-glass)" stroke="url(#${id}-alloy)" stroke-width="2.5"/>
  <path d="M131 66V74M139 63V77M147 63V77M155 63V77M161 66V74" fill="none" stroke="currentColor" stroke-width="4.5"/>
  <ellipse cx="145" cy="70" rx="26" ry="13" fill="url(#${id}-core)"/>
  <path d="M136 62V78M144 62V78M152 62V78" stroke="#071119" stroke-width="1.2" opacity=".6"/>
  <path d="M128 68L160 65" stroke="white" stroke-opacity=".55" stroke-width="1.8"/>
  <path d="M181 107C176 57 170 50 121 50" fill="none" stroke="currentColor" stroke-width="12" stroke-opacity=".16"/>
  <path d="M185 108C181 68 174 54 155 50Q142 47 119 48L120 52
    C163 53 173 58 178 111Z" fill="currentColor"/>
  <path d="M181 107Q178 63 160 55" stroke="white" stroke-opacity=".52" stroke-width="1.5" fill="none"/>

  <!-- Rider tucked into the seat, with a segmented back plate -->
  <path d="M103 47Q96 38 110 29L131 16Q146 10 157 18L166 28L147 43L124 41L114 49Z"
    fill="#060e16" stroke="#010508" stroke-width="2"/>
  <path d="M110 36L133 21L147 20L144 33L137 36L123 33L120 41Z" fill="url(#${id}-shell)"/>
  <path d="M102 50C90 47 76 42 79 35C82 26 120 12 134 12L155 13L145 18
    C122 19 103 29 102 35Q100 40 111 44Z" fill="url(#${id}-alloy)" stroke="#0b1821" stroke-width="1.5"/>
  <path d="M142 14C128 12 84 28 83 35Q81 43 107 48Q92 42 93 37C95 30 119 20 142 18Z" fill="currentColor"/>
  <path d="M97 26Q123 14 141 14" stroke="#e1faff" stroke-width="2.2" fill="none"/>
  <path d="M100 23L105 31M113 18L117 26M128 14L130 20" stroke="#05111c" stroke-width="2.2" opacity=".72"/>

  <!-- Hip, knee armour and boot -->
  <path d="M105 33Q117 26 124 35L125 46L119 69L106 74L84 69L68 67L62 87L56 84
    L59 64L70 61L102 62L101 49Z" fill="url(#${id}-shell)" stroke="#03070c" stroke-width="2.6"/>
  <path d="M104 41Q110 33 118 35L121 45L116 56L107 53ZM68 64L101 63L110 68L100 73L79 69Z" fill="#10212f"/>
  <path d="M103 48L101 66L108 71L115 68M65 67L61 81" fill="none" stroke="#6692a5" stroke-width="2"/>
  <path d="M67 70L83 69L91 72L101 72L98 69" stroke="currentColor" stroke-width="3.4" fill="none"/>
  <circle cx="119" cy="43" r="3" stroke="currentColor" stroke-width="2.4" fill="#0a1016"/>

  <!-- Helmet, wraparound visor and chin guard -->
  <path d="M149 16Q150 3 165 3Q180 2 183 16L180 31L168 33L157 26Z"
    fill="url(#${id}-glass)" stroke="#040a0e" stroke-width="2.4"/>
  <path d="M151 12Q160 1 174 8L180 14L168 10Z" fill="url(#${id}-alloy)"/>
  <path d="M162 13L182 16L181 23L171 21Z" fill="#020407"/>
  <path d="M164 8Q175 6 181 15M181 21L179 28L175 29" fill="none" stroke="#c6efff" stroke-width="1.7"/>
  <path d="M154 14Q167 16 171 29L177 30M170 16L182 19" stroke="currentColor" stroke-width="3.6" fill="none"/>
  <path d="M169 12L180 15L174 15ZM180 19L178 23L181 22Z" fill="#c6efff"/>

  <!-- Shoulder, gauntlet and grip over the front rim -->
  <path d="M144 23Q145 16 153 17Q164 19 167 33L174 42L185 46L195 55
    L202 55L208 60L205 65L195 63L192 60Q170 57 160 46L151 34L143 31Z"
    fill="url(#${id}-shell)" stroke="#03080e" stroke-width="2.6"/>
  <path d="M145 29Q146 19 155 18Q162 23 164 31L155 34ZM168 43Q175 41 187 50L193 57L179 53Z" fill="url(#${id}-alloy)"/>
  <path d="M151 20L157 23L163 33M172 44Q178 51 191 56" stroke="currentColor" stroke-width="4.2" fill="none"/>
  <path d="M199 55L205 64M194 54L192 60M164 46L170 40" stroke="#7b99a8" stroke-width="1.8"/>
  <circle cx="206" cy="61" r="2" fill="currentColor"/>
</svg>`;
    }

    const lightCycleStyles = `
.tron-seek {
  --tron-cycle-width: 52px;
  /* Centre at x=130, rear axle at x=40 in the 260-unit viewBox. */
  --tron-cycle-rear-offset: calc(var(--tron-cycle-width) * 90 / 260);
  position: relative;
  height: 24px;
  min-width: 0;
  color: var(--grid-light, #70e8ff);
}
.tron-seek-hud { margin-top: 4px; }
.tron-seek-course {
  position: absolute;
  inset: 0 calc(var(--tron-cycle-width) / 2);
  pointer-events: none;
}
.tron-seek-course::before {
  content: "";
  position: absolute;
  inset: auto var(--tron-cycle-rear-offset) 1px calc(-1 * var(--tron-cycle-rear-offset));
  height: 1px;
  background: currentColor;
  opacity: .28;
}
.tron-seek-trail {
  position: absolute;
  left: calc(-1 * var(--tron-cycle-rear-offset));
  bottom: 2px;
  width: var(--tron-seek-progress, 0%);
  height: 11px;
  mask-image: linear-gradient(to right, transparent, #000 80%);
  filter: drop-shadow(0 0 4px currentColor);
}
.tron-light-cycle {
  position: absolute;
  top: 0;
  left: var(--tron-seek-progress, 0%);
  width: var(--tron-cycle-width);
  height: 24px;
  transform: translateX(-50%);
  filter: drop-shadow(0 0 2px currentColor);
}
.tron-seek > input[type="range"] {
  position: absolute;
  inset: 0;
  appearance: none;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.tron-seek > input::-webkit-slider-thumb {
  appearance: none;
  width: var(--tron-cycle-width);
  height: 24px;
}
.tron-seek:has(> input:focus-visible) {
  outline: 1px solid currentColor;
  outline-offset: 2px;
}
.tron-seek:has(> input:disabled) .tron-seek-course { opacity: .45; }
.tron-seek > input:disabled { cursor: default; }
`;

    function renderLightCycleSeek(surface) {
        const trailGradient = "tron-light-cycle-trail-" + surface;
        return `<div class="tron-seek tron-seek-${surface}">
  <div class="tron-seek-course" aria-hidden="true">
    <svg class="tron-seek-trail" viewBox="0 0 100 11" preserveAspectRatio="none" focusable="false">
      <linearGradient id="${trailGradient}" x2="0%" y2="100%">
        <stop stop-color="currentColor" stop-opacity=".05"/>
        <stop offset="75%" stop-color="currentColor" stop-opacity=".6"/>
        <stop offset="100%" stop-color="currentColor"/>
      </linearGradient>
      <rect width="100" height="11" fill="url(#${trailGradient})"/>
      <path d="M0 10h100" stroke="currentColor" vector-effect="non-scaling-stroke"/>
    </svg>
    ${renderLightCycleSvg(surface)}
  </div>
  <input type="range" aria-label="Posição da faixa" min="0" max="0" value="0" disabled>
</div>`;
    }

    function updateText(element, text) {
        if (element.textContent !== text) element.textContent = text;
    }

    function bindLightCycleSeek(container, elapsed, duration) {
        const input = container.querySelector("input");
        let seeking = false;
        function renderPosition() {
            const length = Number(input.max);
            const position = Number(input.value);
            const progress = (length > 0 ? position / length * 100 : 0) + "%";
            if (container.style.getPropertyValue("--tron-seek-progress") !== progress) {
                container.style.setProperty("--tron-seek-progress", progress);
            }
            updateText(elapsed, Kt(position));
            if (input.getAttribute("aria-valuetext") !== elapsed.textContent) {
                input.setAttribute("aria-valuetext", elapsed.textContent);
            }
        }

        input.addEventListener("input", () => {
            seeking = true;
            renderPosition();
        });
        input.addEventListener("change", () => {
            ne().seek?.(Number(input.value));
            seeking = false;
        });
        for (const event of ["blur", "pointercancel"]) {
            input.addEventListener(event, () => {
                seeking = false;
            });
        }

        return (position, length) => {
            if (input.max !== String(length)) input.max = String(length);
            input.disabled = length <= 0;
            if (!seeking || input.disabled) input.value = String(position);
            renderPosition();
            updateText(duration, Kt(length));
        };
    }

    const Dt = (t, e, o) =>
        `<button type="button" ${t} title="${o}" aria-label="${o}">${e}</button>`;
    const Ot = document.createElement("section");
    Ot.id = "tron-hud";
    Ot.setAttribute("aria-label", "The Grid Console");
    Ot.innerHTML =
        '<header><span class="tron-title-bar">◈ GRID // CONSOLE</span>' +
        '<span class="tron-scheme-picker"><select aria-label="Esquema de cor">' +
        Object.keys(o)
            .map(
                (scheme) =>
                    '<option value="' +
                    scheme +
                    '">' +
                    scheme.toUpperCase() +
                    "</option>"
            )
            .join("") +
        "</select></span>" +
        Dt('data-act="preset"', Rt.bolt, "Desempenho (Ctrl+Alt+P)") +
        Dt(
            'data-act="bar"',
            Rt.bar,
            "Mostrar/esconder a player bar (Ctrl+Alt+B)"
        ) +
        Dt('data-act="fx"', Rt.power, "Efeitos on/off (Ctrl+Alt+T)") +
        '<button type="button" data-act="collapse" aria-label="Recolher console" aria-expanded="true">−</button></header>' +
        '<div class="tron-glow"></div>' +
        '<div class="tron-body"><div class="tron-disc"><div class="tron-rotor">' +
        renderIdentityDisc("hud") +
        '<img alt="" hidden></div></div>' +
        '<div class="tron-info"><div class="tron-status"><i></i><span>STANDBY</span><time></time></div>' +
        '<strong class="tron-title"><a class="tron-playback-link">Awaiting signal</a></strong><small class="tron-artist"></small>' +
        renderLightCycleSeek("hud") +
        '<div class="tron-times"><b>0:00</b><b>0:00</b></div></div></div>' +
        '<div class="tron-spectrum-wrap"><canvas class="tron-spectrum" aria-hidden="true"></canvas></div>' +
        '<small class="tron-mode">SIGNAL SIMULATION</small>' +
        '<div class="tron-transport">' +
        Dt('data-act="heart"', Rt.heart, "Curtir") +
        Dt(
            'data-act="shuffle" aria-pressed="false"',
            Rt.shuffle,
            "Aleatório desativado"
        ) +
        Dt('data-act="prev"', Rt.prev, "Anterior") +
        Dt('data-act="play" class="tron-main"', Rt.play, "Tocar/pausar") +
        Dt('data-act="next"', Rt.next, "Próxima") +
        Dt('data-act="repeat" data-mode="0"', Rt.repeat, "Repetir") +
        "</div>" +
        '<div class="tron-tools">' +
        Dt(
            'data-act="lyrics" aria-expanded="false" aria-controls="tron-lyrics"',
            Rt.lyrics,
            "Letras"
        ) +
        Dt('data-native="queue"', Rt.queue, "Fila") +
        Dt('data-native="connect"', Rt.connect, "Conectar a um dispositivo") +
        Dt('data-native="npv"', Rt.npv, 'Visualização "Tocando agora"') +
        Dt('data-act="pip" aria-pressed="false"', Rt.pip, "Miniplayer") +
        Dt('data-native="full"', Rt.full, "Tela cheia") +
        "</div>" +
        '<div class="tron-volume">' +
        Dt('data-act="mute"', Rt.vol, "Mudo") +
        '<div class="tron-vol" role="slider" aria-label="Volume" aria-valuemin="0" aria-valuemax="100" tabindex="0"><span></span></div><b class="tron-vol-n">0</b></div>' +
        '<footer>ENCOM // LOCAL SYSTEM <span class="tron-meta">V1.0.0</span></footer>';
    const Nt = (t) => Ot.querySelector(t);
    const qt = Nt(".tron-spectrum"),
        It = qt.getContext("2d");
    D = Nt(".tron-scheme-picker select");
    q();
    h(D, "change", () => {
        if (I) return q();
        _(D.value);
    });
    const _t = Nt(".tron-glow"),
        zt = Nt('[data-act="play"]');
    let Gt = !!m.get("hudCollapsed", false);
    let Ut = !!m.get("hudHidden", false) || !CONFIG.hud;
    let Wt = m.get("barHidden", CONFIG.hidePlayerBar) !== false;
    const hudCornerInsets = {
        "top-left": "22px auto auto 22px",
        "top-right": "22px 22px auto auto",
        "bottom-left": "auto auto 22px 22px",
        "bottom-right": "auto 22px 22px auto"
    };
    let hudPosition = m.get("hudPos", null);
    function updateHudPosition() {
        if (!hudPosition) {
            Ot.style.removeProperty("inset");
            return;
        }
        const cornerInset = hudCornerInsets[hudPosition.corner];
        if (typeof cornerInset === "string") {
            Ot.style.setProperty("inset", cornerInset, "important");
            return;
        }
        const { x, y } = hudPosition;
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Ot.offsetWidth) return;
        const left = d(x, 0, Math.max(0, innerWidth - Ot.offsetWidth));
        const top = d(y, 0, Math.max(0, innerHeight - Ot.offsetHeight));
        Ot.style.setProperty("inset", `${top}px auto auto ${left}px`, "important");
    }
    function jt() {
        Ot.classList.toggle("tron-collapsed", Gt);
        Ot.classList.toggle("tron-hidden", Ut);
        const t = Nt('[data-act="collapse"]');
        t.textContent = Gt ? "+" : "−";
        t.setAttribute("aria-expanded", String(!Gt));
        document.body.classList.toggle("tron-no-bar", Wt && !Ut);
        Nt('[data-act="bar"]').classList.toggle("on", Wt);
        scheduleTimeout(Xt, 60);
    }
    function Xt() {
        const t = a(".Root__top-container");
        if (!t || i) return;
        t.style.removeProperty("grid-template-rows");
        if (!document.body.classList.contains("tron-no-bar")) return;
        const e = getComputedStyle(t)
            .gridTemplateRows.split(" ")
            .filter(Boolean);
        if (e.length < 2) return;
        e[e.length - 1] = "0px";
        e[e.length - 2] = "minmax(0, 1fr)";
        t.style.setProperty("grid-template-rows", e.join(" "), "important");
    }
    jt();
    const Kt = (t) => {
        const e = Math.max(0, Math.floor((Number(t) || 0) / 1e3));
        return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`;
    };
    let Qt = "",
        Jt = 0;
    const te = () => {
        const t = window.Spicetify?.Player;
        const e = t?.data;
        let o;
        try {
            o = Spicetify.Platform?.PlayerAPI?.getState?.();
        } catch (t) { }
        return e?.item || e?.track || o?.item || o?.track || null;
    };
    function ee(t) {
        const e = t?.metadata || {};
        let o =
            e.image_xlarge_url ||
            e.image_url ||
            t?.album?.images?.[0]?.url ||
            "";
        if (o.startsWith("spotify:image:"))
            o = "https://i.scdn.co/image/" + o.split(":").pop();
        return /^https:\/\//i.test(o) ? o : "";
    }
    const NATIVE = {
        shuffle: [
            '[data-testid="control-button-shuffle"]',
            'button[aria-label*="shuffle" i]',
            'button[aria-label*="aleatório" i]'
        ],
        lyrics: [
            '[data-testid="lyrics-button"]',
            'button[aria-label*="yrics" i]',
            'button[aria-label*="etra" i]'
        ],
        npv: [
            '[data-testid="control-button-npv"]',
            'button[aria-label*="now playing view" i]',
            'button[aria-label*="tocando agora" i]'
        ],
        queue: [
            '[data-testid="control-button-queue"]',
            'button[aria-label*="queue" i]',
            'button[aria-label*="fila" i]'
        ],
        connect: [
            '[data-testid="device-picker-icon-button"]',
            '[data-testid="control-button-connect"]',
            'button[aria-label*="connect to a device" i]',
            'button[aria-label*="dispositivo" i]'
        ],
        pip: [
            '[data-testid="pip-toggle-button"]',
            'button[aria-label*="miniplayer" i]',
            'button[aria-label*="mini player" i]'
        ],
        full: [
            '[data-testid="fullscreen-mode-button"]',
            'button[aria-label*="full screen" i]',
            'button[aria-label*="tela cheia" i]'
        ]
    };
    function oe(t) {
        const e = a(".Root__now-playing-bar");
        if (!e) return null;
        for (const o of NATIVE[t] || []) {
            const t = e.querySelector(o);
            if (t) return t.closest("button") || t;
        }
        return null;
    }
    const re = (t) =>
        t.getAttribute("aria-pressed") === "true" ||
        t.getAttribute("aria-checked") === "true" ||
        t.dataset.active === "true";
    const ne = () => window.Spicetify?.Player || {};
    const ie = (t, e) => {
        try {
            if (typeof ne()[t] === "function") {
                ne()[t]();
                return;
            }
        } catch (t) {
            console.warn("TRON transport", t);
        }
        const o = document.querySelector(".Root__now-playing-bar " + e);
        if (o) o.click();
        else g("Controle indisponível: " + t);
    };

    const shuffleModes = { off: 0, regular: 1, smart: 2 };
    const shuffleLabels = [
        "Aleatório desativado",
        "Aleatório ativado",
        "Aleatório inteligente ativado"
    ];
    let changingShuffle = false;

    function currentShuffleMode(player) {
        const state = player.data;
        if (
            state?.smartShuffle ||
            state?.context?.metadata?.enhanced_context === "true"
        ) {
            return shuffleModes.smart;
        }
        return (state?.shuffle ?? player.getShuffle?.())
            ? shuffleModes.regular
            : shuffleModes.off;
    }

    function syncShuffleButton(button, mode) {
        if (button.dataset.shuffleMode === String(mode)) return;
        const active = mode !== shuffleModes.off;
        button.dataset.shuffleMode = String(mode);
        button.classList.toggle("on", active);
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("aria-label", shuffleLabels[mode]);
        button.title = shuffleLabels[mode];
        button.innerHTML =
            mode === shuffleModes.smart ? Rt.smartShuffle : Rt.shuffle;
    }

    function getShuffleService() {
        const platform = window.Spicetify?.Platform;
        try {
            return (
                platform?.ShuffleAPI ??
                platform?.Registry?.resolve(Symbol.for("ShuffleAPI"))
            );
        } catch {
            return null;
        }
    }

    async function disableAfterSmartShuffle(service, uri) {
        // Spotify can require leaving Smart Shuffle before it offers linear playback.
        for (let attempt = 0; attempt < 6; attempt++) {
            if (i || ne().data?.context?.uri !== uri) return;
            if (currentShuffleMode(ne()) === shuffleModes.regular) {
                const modes = await service.getAvailableShuffleModes(uri);
                if (i || ne().data?.context?.uri !== uri) return;
                if (modes.includes(shuffleModes.off)) {
                    await service.setShuffle(uri, shuffleModes.off);
                    return;
                }
            }
            await M(150);
        }
    }

    async function togglePlaybackShuffle() {
        if (changingShuffle) return;
        changingShuffle = true;
        try {
            const player = ne();
            const uri = player.data?.context?.uri;
            const service = uri ? getShuffleService() : null;
            if (!service?.getAvailableShuffleModes || !service.setShuffle) {
                const native = oe("shuffle");
                if (native) native.click();
                else if (player.data?.restrictions?.canToggleShuffle !== false)
                    player.toggleShuffle?.();
                return;
            }

            const available = await service.getAvailableShuffleModes(uri);
            if (i || ne().data?.context?.uri !== uri) return;

            const current = currentShuffleMode(ne());
            const modes = Object.values(shuffleModes).filter((mode) =>
                available.includes(mode)
            );
            if (modes.length < 2) return;
            const nextIndex = (modes.indexOf(current) + 1) % modes.length;
            const next = modes[nextIndex];
            try {
                await service.setShuffle(uri, next);
                if (
                    current === shuffleModes.smart &&
                    next === shuffleModes.regular
                ) {
                    await disableAfterSmartShuffle(service, uri);
                }
            } catch (error) {
                // Some Spotify builds expose Smart Shuffle in the mode list even when region rules block it.
                if (
                    next !== shuffleModes.smart ||
                    !/\bdsa\b/i.test(error?.message)
                )
                    throw error;
                const allowed = modes.filter(
                    (mode) => mode !== shuffleModes.smart
                );
                if (allowed.length > 1 && ne().data?.context?.uri === uri) {
                    await service.setShuffle(
                        uri,
                        allowed[(allowed.indexOf(current) + 1) % allowed.length]
                    );
                }
            }
        } catch (error) {
            console.warn("TRON shuffle", error);
            g("O Spotify não conseguiu alterar o modo aleatório.");
        } finally {
            changingShuffle = false;
        }
    }

    let lastAudibleVolume = 0.25;
    function toggleHudMute() {
        const player = ne();
        const volume = Number(player.getVolume?.());
        if (!Number.isFinite(volume) || typeof player.setVolume !== "function")
            return;
        if (volume > 0) lastAudibleVolume = Math.min(1, volume);
        player.setVolume(volume > 0 ? 0 : lastAudibleVolume);
    }
    const ae = {
        lyrics: () => lyricsScreen.toggle(),
        pip: () => pictureInPicture.toggle(),
        preset: () => k(e[(e.indexOf(C) + 1) % e.length]),
        bar: () => Ee(),
        fx: () => Mo(!S.enabled),
        collapse: () => {
            Gt = !Gt;
            m.set("hudCollapsed", Gt);
            jt();
        },
        heart: () => ne().toggleHeart?.(),
        shuffle: togglePlaybackShuffle,
        prev: () => ie("back", '[data-testid="control-button-skip-back"]'),
        play: () =>
            ie("togglePlay", '[data-testid="control-button-playpause"]'),
        next: () => ie("next", '[data-testid="control-button-skip-forward"]'),
        repeat: () =>
            ie("toggleRepeat", '[data-testid="control-button-repeat"]'),
        mute: toggleHudMute
    };
    h(Ot, "click", (t) => {
        const e = t.target.closest("button");
        if (!e) return;
        const o = e.dataset.act,
            r = e.dataset.native;
        if (o && ae[o]) ae[o]();
        else if (r === "full") {
            fullscreenPlayer.toggle(e);
            return;
        } else if (r) {
            const t = oe(r);
            if (t) t.click();
            else g("Botão indisponível nesta versão do Spotify");
        }
        e.blur();
        scheduleTimeout(ke, 120);
    });
    const se = Nt(".tron-vol");
    let le = false;
    const ce = (t) => {
        const e = se.getBoundingClientRect();
        ne().setVolume?.(d((t.clientX - e.left) / e.width, 0, 1));
        ke();
    };
    h(se, "pointerdown", (t) => {
        le = true;
        se.setPointerCapture?.(t.pointerId);
        ce(t);
    });
    h(se, "pointermove", (t) => {
        if (le) ce(t);
    });
    h(se, "pointerup", () => {
        le = false;
    });
    h(se, "keydown", (t) => {
        const e = Number(ne().getVolume?.()) || 0;
        if (t.key === "ArrowRight" || t.key === "ArrowUp") {
            ne().setVolume?.(d(e + 0.05, 0, 1));
            t.preventDefault();
        }
        if (t.key === "ArrowLeft" || t.key === "ArrowDown") {
            ne().setVolume?.(d(e - 0.05, 0, 1));
            t.preventDefault();
        }
        ke();
    });
    h(
        Ot,
        "wheel",
        (t) => {
            if (!t.target.closest(".tron-volume")) return;
            ne().setVolume?.(
                d(
                    (Number(ne().getVolume?.()) || 0) -
                    Math.sign(t.deltaY) * 0.05,
                    0,
                    1
                )
            );
            ke();
            t.preventDefault();
        },
        { passive: false }
    );
    const hudHeader = Nt("header");
    const hudControls = 'button, select, a, [role="slider"], .tron-seek-hud';
    let hudDrag = null;
    h(hudHeader, "pointerdown", (event) => {
        if (event.button !== 0 || hudDrag || event.target.closest(hudControls))
            return;
        const { left, top } = Ot.getBoundingClientRect();
        hudDrag = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            left,
            top,
            moved: false
        };
    });
    h(window, "pointermove", (event) => {
        if (hudDrag?.id !== event.pointerId) return;
        const dx = event.clientX - hudDrag.startX;
        const dy = event.clientY - hudDrag.startY;
        if (!hudDrag.moved) {
            if (Math.hypot(dx, dy) < 4) return;
            hudHeader.setPointerCapture(event.pointerId);
            Ot.classList.add("tron-dragging");
            hudDrag.moved = true;
        }
        hudPosition = { x: hudDrag.left + dx, y: hudDrag.top + dy };
        updateHudPosition();
    });
    function finishHudDrag(event) {
        if (hudDrag?.id !== event.pointerId) return;
        const { moved } = hudDrag;
        hudDrag = null;
        Ot.classList.remove("tron-dragging");
        if (!moved) return;
        const { left, top } = Ot.getBoundingClientRect();
        hudPosition = { x: left, y: top };
        m.set("hudPos", hudPosition);
    }
    h(window, "pointerup", finishHudDrag);
    h(window, "pointercancel", finishHudDrag);
    h(hudHeader, "lostpointercapture", finishHudDrag);
    h(window, "resize", updateHudPosition);
    h(Ot, "dblclick", (event) => {
        if (event.target.closest(hudControls)) return;
        const bounds = Ot.getBoundingClientRect();
        const hitSize = 24;
        const side = event.clientX - bounds.left <= hitSize ? "left"
            : bounds.right - event.clientX <= hitSize ? "right" : "";
        const edge = event.clientY - bounds.top <= hitSize ? "top"
            : bounds.bottom - event.clientY <= hitSize ? "bottom" : "";
        if (side && edge) hudPosition = { corner: `${edge}-${side}` };
        else if (hudHeader.contains(event.target)) hudPosition = null;
        else return;
        updateHudPosition();
        m.set("hudPos", hudPosition);
    });
    const updateHudLinks = playbackLinks(
        Nt(".tron-title a"),
        Nt(".tron-artist"),
        "Awaiting signal"
    );
    h(Ot, "click", openPlaybackLink);
    const pe = Nt("img"),
        He = Nt(".tron-status span"),
        ye = Nt("time");
    const [hudElapsed, hudDuration] = Ot.querySelectorAll(".tron-times b");
    const syncHudSeek = bindLightCycleSeek(Nt(".tron-seek-hud"), hudElapsed, hudDuration);
    const ve = Nt(".tron-mode"),
        be = Nt(".tron-meta");
    const xe = Nt(".tron-vol span"),
        Ve = Nt(".tron-vol-n"),
        we = Nt('[data-act="mute"]');
    const Fe = Nt('[data-act="repeat"]'),
        Se = Nt('[data-act="shuffle"]'),
        Ce = Nt('[data-act="heart"]');
    const Ae = Ot.querySelectorAll("[data-native]");
    function ke() {
        if (i) return;
        const t = ne();
        try {
            const e = te(),
                o = e?.metadata || {};
            S.playing = Boolean(t.isPlaying?.());
            Jt = Number(t.getProgress?.()) || 0;
            b(
                "playing",
                (t) => {
                    document.body.dataset.tronPlaying = String(t);
                    Ot.classList.toggle("tron-playing", t);
                    zt.innerHTML = t ? Rt.pause : Rt.play;
                },
                S.playing
            );
            const r = e?.uri || o.uri || "";
            if (r !== Qt) {
                Qt = r;
                Bt(r);
                Ot.classList.remove("tron-switch");
                void Ot.offsetWidth;
                Ot.classList.add("tron-switch");
                Re(e);
                Ue();
                scheduleTimeout($e, 350);
            }
            updateHudLinks(e);
            b(
                "cover",
                (t) => {
                    if (t) {
                        pe.src = t;
                        pe.hidden = false;
                    } else {
                        pe.hidden = true;
                        pe.removeAttribute("src");
                    }
                    setIdentityDiscCover(Ot, t);
                },
                ee(e)
            );
            b(
                "status",
                (t) => {
                    He.textContent = t;
                },
                S.playing ? "TRANSMITTING" : e ? "PAUSED" : "STANDBY"
            );
            if (!Gt && !Ut) {
                b(
                    "clock",
                    (t) => {
                        ye.textContent = t;
                    },
                    new Date().toLocaleTimeString("pt-BR")
                );
                syncHudSeek(Jt, Number(t.getDuration?.()) || 0);
                b(
                    "mode",
                    (t) => {
                        ve.textContent = t;
                    },
                    Lt.analyzed
                        ? "TRACK ANALYSIS // LOUDNESS + PITCH ENVELOPE"
                        : "SIGNAL SIMULATION"
                );
                b(
                    "meta",
                    (t) => {
                        be.textContent = t;
                    },
                    (Lt.analyzed && Lt.tempo
                        ? `BPM ${Math.round(Lt.tempo)} · ${Lt.key >= 0 ? y[Lt.key] + (Lt.mode ? " MAJ" : " MIN") : "—"} · `
                        : "") +
                    C.toUpperCase().slice(0, 3) +
                    " · V1.0.0"
                );
            }
            const n = !!t.getHeart?.(),
                a = Number(t.getRepeat?.()) || 0;
            b(
                "heart",
                (t) => {
                    Ce.classList.toggle("on", t);
                    Ce.innerHTML = t ? Rt.heartOn : Rt.heart;
                },
                n
            );
            syncShuffleButton(Se, currentShuffleMode(t));
            b(
                "rep",
                (t) => {
                    Fe.classList.toggle("on", t > 0);
                    Fe.dataset.mode = String(t);
                },
                a
            );
            if (!Gt && !Ut) {
                const e = d(Number(t.getVolume?.()) || 0, 0, 1),
                    o = e === 0;
                if (e > 0) lastAudibleVolume = e;
                b(
                    "vol",
                    (t) => {
                        xe.style.width = t * 100 + "%";
                        Ve.textContent = Math.round(t * 100);
                        se.setAttribute(
                            "aria-valuenow",
                            String(Math.round(t * 100))
                        );
                    },
                    e
                );
                b(
                    "mute",
                    (muted) => {
                        we.innerHTML = muted ? Rt.mute : Rt.vol;
                        we.classList.toggle("on", muted);
                        we.setAttribute("aria-pressed", String(muted));
                        we.title = muted ? "Restaurar volume" : "Silenciar";
                        we.setAttribute("aria-label", we.title);
                    },
                    o
                );
                Ae.forEach((t) => {
                    const e = oe(t.dataset.native);
                    b(
                        "n_" + t.dataset.native,
                        (e) => t.classList.toggle("on", e),
                        !!(e && re(e))
                    );
                });
            }
        } catch (t) {
            console.warn("TRON update", t);
        }
    }
    let Le = 0;
    function Be() {
        if (Ut || Gt) return;
        if (S.playing) Le = 25;
        else if (Le > 0) Le--;
        else return;
        const t = qt.clientWidth,
            e = qt.clientHeight;
        if (!t || !e) return;
        if (qt.width !== t || qt.height !== e) {
            qt.width = t;
            qt.height = e;
        }
        It.clearRect(0, 0, t, e);
        const o = 32,
            r = 2,
            n = (t - r * (o - 1)) / o,
            i = e * 0.72,
            a = V.c,
            s = V.c2;
        const l = It.createLinearGradient(0, i, 0, 0);
        l.addColorStop(0, w(a, 0.55));
        l.addColorStop(1, w(a, 1));
        for (let t = 0; t < o; t++) {
            const o = (Ct[t * 2] + Ct[t * 2 + 1]) / 2,
                c = Math.max(1.5, d(o, 0, 1) * i),
                u = t * (n + r);
            It.fillStyle = l;
            It.fillRect(u, i - c, n, c);
            It.fillStyle = w(a, 0.2);
            It.fillRect(u, i + 1, n, Math.min(e - i - 1, c * 0.35));
            const M = (At[t * 2] + At[t * 2 + 1]) / 2;
            It.fillStyle = w(s, 0.95);
            It.fillRect(u, i - M * i - 3, n, 2);
        }
    }
    function Ee() {
        Wt = !Wt;
        m.set("barHidden", Wt);
        jt();
        g("PLAYER BAR: " + (Wt ? "ESCONDIDA" : "VISÍVEL"));
    }
    function Te(t, e, o) {
        const r = "01<>/\\|#$%&*+=-_",
            n = performance.now();
        (function a() {
            const s = d((performance.now() - n) / o, 0, 1),
                l = Math.floor(s * e.length);
            let c = "";
            for (let t = 0; t < e.length; t++)
                c +=
                    t < l || e[t] === " "
                        ? e[t]
                        : r[(Math.random() * r.length) | 0];
            t.textContent = c;
            if (s < 1 && !i) requestAnimationFrame(a);
        })();
    }
    let Pe = null;
    function Re(t) {
        const e =
            CONFIG.toast === true || (CONFIG.toast === "auto" && (Ut || Gt));
        if (!e || !B() || !t) return;
        const o = t.metadata || {};
        const r =
            (t.artists && t.artists.map((t) => t.name).join(", ")) ||
            o.artist_name ||
            "";
        Q.querySelector(".tron-toast-label").textContent = "> NOW PLAYING";
        Te(
            Q.querySelector(".tron-toast-title"),
            t.name || o.title || "UNKNOWN PROGRAM",
            750
        );
        Te(Q.querySelector(".tron-toast-sub"), r.toUpperCase(), 900);
        Q.classList.remove("show");
        void Q.offsetWidth;
        Q.classList.add("show");
        clearTimeout(Pe);
        Pe = setTimeout(() => Q.classList.remove("show"), 4200);
    }
    const trackLyricsCache = new Map();
    function getTrackLyrics(uri, force = false) {
        const track = /^spotify:track:([a-z0-9]+)$/i.exec(uri)?.[1];
        if (!track) return Promise.resolve(null);
        const cached = trackLyricsCache.get(uri);
        if (cached && !force) return cached;
        const request = (async () => {
            const url =
                "https://spclient.wg.spotify.com/color-lyrics/v2/track/" +
                encodeURIComponent(track) +
                "?format=json&vocalRemoval=false&market=from_token";
            const response = await Spicetify.CosmosAsync.get(url);
            const raw = response?.lyrics;
            if (!Array.isArray(raw?.lines) || !raw.lines.length) return null;
            const lines = raw.lines.map((line) => ({
                start:
                    line?.startTimeMs == null || line.startTimeMs === ""
                        ? NaN
                        : Number(line.startTimeMs),
                text: String(line?.words ?? "")
            }));
            const synced =
                raw.syncType === "LINE_SYNCED" &&
                lines.every(
                    (line) => Number.isFinite(line.start) && line.start >= 0
                );
            if (synced) lines.sort((left, right) => left.start - right.start);
            return { lines, synced };
        })().catch((error) => {
            if (trackLyricsCache.get(uri) === request)
                trackLyricsCache.delete(uri);
            if (Number(error?.status ?? error?.response?.status) === 404)
                return null;
            throw error;
        });
        if (!trackLyricsCache.has(uri) && trackLyricsCache.size >= 30)
            trackLyricsCache.delete(trackLyricsCache.keys().next().value);
        trackLyricsCache.set(uri, request);
        return request;
    }

    function lastStartedIndex(lines, progress) {
        let first = 0,
            end = lines.length;
        while (first < end) {
            const middle = Math.floor((first + end) / 2);
            if (lines[middle].start <= progress) first = middle + 1;
            else end = middle;
        }
        return first - 1;
    }

    function playbackPath(uri, type) {
        const match = /^spotify:(artist|album):([a-z0-9]+)$/i.exec(uri ?? "");
        return match?.[1] === type ? "/" + type + "/" + match[2] : "";
    }

    function playbackLinks(title, artist, emptyTitle) {
        const doc = title.ownerDocument;
        let previousArtists = "";
        return (item) => {
            const metadata = item?.metadata || {};
            const trackName = item?.name || metadata.title || emptyTitle;
            const albumPath =
                playbackPath(item?.album?.uri, "album") ||
                playbackPath(metadata.album_uri, "album");
            if (title.textContent !== trackName) title.textContent = trackName;
            if (albumPath && title.getAttribute("href") !== albumPath)
                title.setAttribute("href", albumPath);
            if (!albumPath) title.removeAttribute("href");

            const artists = item?.artists?.length
                ? item.artists
                : [{ name: metadata.artist_name, uri: metadata.artist_uri }];
            const credits = artists
                .map(({ name, uri }, index) => ({
                    name: name || (index === 0 ? metadata.artist_name : ""),
                    path:
                        playbackPath(uri, "artist") ||
                        (index === 0
                            ? playbackPath(metadata.artist_uri, "artist")
                            : "")
                }))
                .filter((credit) => credit.name);
            const signature = JSON.stringify(credits);
            if (signature === previousArtists) return;
            previousArtists = signature;
            artist.replaceChildren();
            credits.forEach(({ name, path }, index) => {
                if (index > 0) artist.append(" · ");
                if (!path) {
                    artist.append(name);
                    return;
                }
                const link = doc.createElement("a");
                link.className = "tron-playback-link";
                link.setAttribute("href", path);
                link.textContent = name;
                artist.append(link);
            });
        };
    }

    function openPlaybackLink(event) {
        const link = event.target.closest(".tron-playback-link[href]");
        if (!link) return;
        event.preventDefault();
        Spicetify.Platform.History.push(link.getAttribute("href"));
        if (link.ownerDocument !== document) window.focus();
        return true;
    }

    function createPlaybackView(fullscreen = false) {
        const surface = fullscreen ? "fullscreen" : "pip";
        const lyricsId = "tron-" + surface + "-lyrics";
        const styles = `.tron-pip-player {
  --pip-accent: var(--grid-light, #70e8ff);
  color-scheme: dark;
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(28px, 1fr) auto;
  gap: 9px;
  width: 100%;
  height: 100dvh;
  padding: 10px;
  overflow: auto;
  scrollbar-width: none;
  border: 1px solid var(--grid-edge-hi, #385768);
  background: radial-gradient(ellipse at 50% 20%, rgba(var(--grid-rgb, 112,232,255), .20), transparent 64%),
              var(--spice-main, #080e14);
  color: var(--spice-text, #dcf9ff);
  font: 600 14px/1.3 var(--tron-body, Rajdhani, "Segoe UI", sans-serif);
}
.tron-pip-player.tron-pip-inline {
  position: fixed;
  z-index: 100;
  inset: auto 12px 12px auto;
  width: min(320px, calc(100vw - 24px));
  height: min(380px, calc(100dvh - 24px));
  box-shadow: 0 0 24px #000b;
}
.tron-pip-header, .tron-pip-controls, .tron-pip-progress {
  display: flex;
  align-items: center;
  gap: 6px;
}
.tron-pip-header {
  justify-content: space-between;
  padding: 0 0 4px;
  border-bottom: 1px solid var(--grid-edge-hi, #385768);
  color: var(--pip-accent);
  font: 700 10px/1.2 var(--tron-display, Orbitron, sans-serif);
  letter-spacing: .18em;
}
.tron-pip-window .tron-pip-header {
  -webkit-app-region: drag;
  cursor: grab;
  user-select: none;
}
.tron-pip-window .tron-pip-header button {
  -webkit-app-region: no-drag;
}
.tron-pip-visual {
  position: relative;
  container-type: size;
  min-height: 0;
  overflow: clip;
}
.tron-pip-disc {
  --pip-disc-size: max(0px, calc(min(100cqi, 100cqb) - 12px));
  position: absolute;
  inset: 0;
  margin: auto;
  display: grid;
  place-items: center;
  inline-size: var(--pip-disc-size);
  block-size: var(--pip-disc-size);
}
.tron-pip-disc > .tron-shared-disc {
  transform-box: view-box;
  transform-origin: 50% 50%;
}
.tron-pip-player [hidden] { display: none !important; }
.tron-pip-playback {
  display: grid;
  gap: 9px;
  min-width: 0;
}
@media (min-width: 360px) and (min-aspect-ratio: 4/3) {
  .tron-pip-window:not(.tron-pip-lyrics-mode) {
    grid-template-columns: clamp(96px, 29vw, 210px) minmax(0, 1fr);
    grid-template-rows: auto minmax(min-content, 1fr);
    grid-template-areas: "header header" "disc playback";
    gap: 6px 12px;
  }
  .tron-pip-window:not(.tron-pip-lyrics-mode) .tron-pip-header { grid-area: header; }
  .tron-pip-window:not(.tron-pip-lyrics-mode) .tron-pip-visual { grid-area: disc; }
  .tron-pip-window:not(.tron-pip-lyrics-mode) .tron-pip-playback {
    grid-area: playback;
    align-self: center;
    gap: 6px;
  }
  .tron-pip-window:not(.tron-pip-lyrics-mode) .tron-pip-controls { justify-content: flex-start; }
}
.tron-pip-details { display: grid; gap: 2px; min-width: 0; }
.tron-pip-details :is(strong, span) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tron-pip-details strong { font: 700 14px/1.35 var(--tron-display, Orbitron, sans-serif); }
.tron-pip-details span { color: var(--spice-subtext, #91adb8); }
.tron-pip-details .tron-playback-link { color: inherit; text-decoration: none; }
.tron-pip-details .tron-playback-link[href] { cursor: pointer; }
.tron-pip-details .tron-playback-link[href]:is(:hover, :focus-visible) { text-decoration: underline; }
.tron-pip-details .tron-playback-link[href]:focus-visible { outline: 1px solid var(--pip-accent); outline-offset: -1px; }
.tron-pip-progress { font: 11px/1 var(--tron-mono, Consolas, monospace); color: var(--spice-subtext, #91adb8); }
.tron-pip-controls { justify-content: center; }
.tron-pip-progress .tron-seek { flex: 1; }
.tron-pip-player [data-pip="volume"] {
  flex: 0 1 64px;
  min-width: 0;
  margin: 0;
  accent-color: var(--pip-accent);
  cursor: pointer;
}
.tron-pip-player button {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  width: 30px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--grid-edge-hi, #385768);
  border-radius: 0;
  color: var(--pip-accent);
  background: var(--spice-main, #080e14);
  cursor: pointer;
}
.tron-pip-player button:hover, .tron-pip-player button[aria-pressed="true"] { border-color: var(--pip-accent); }
.tron-pip-player button:is([data-pip="shuffle"], [data-pip="repeat"])[aria-pressed="true"] {
  background: rgba(var(--grid-rgb, 112,232,255), .22);
}
.tron-pip-player button[data-pip="repeat"] { position: relative; }
.tron-pip-player button[data-pip="repeat"][data-mode="2"]::after {
  content: "1";
  position: absolute;
  top: 1px;
  right: 2px;
  font: 700 9px/1 var(--tron-mono, Consolas, monospace);
}
.tron-pip-player:not(.tron-fullscreen) [data-pip="volume"] { min-width: 42px; }
.tron-pip-player button:focus-visible { outline: 2px solid var(--pip-accent); outline-offset: 1px; }
.tron-pip-player button[data-pip="play"] { width: 42px; color: #05070a; background: var(--pip-accent); }
.tron-pip-player button svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.tron-pip-player button svg .f { fill: currentColor; stroke: none; }
.tron-pip-header > span { flex: 1; }
.tron-pip-lyrics-mode .tron-pip-visual { display: none; }
.tron-pip-lyrics {
  position: relative;
  min-height: 0;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid var(--grid-edge-hi, #385768);
  background: var(--spice-card, #13232d);
  scrollbar-width: none;
}
.tron-pip-lyrics p { margin: 0; padding: 7px; }
.tron-pip-player .tron-pip-lyric {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid transparent;
  padding: 5px 7px;
  background: transparent;
  color: var(--spice-subtext, #91adb8);
  font: 700 16px/1.3 var(--tron-body, Rajdhani, "Segoe UI", sans-serif);
  text-align: start;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tron-pip-player .tron-pip-lyric[aria-current="true"] {
  border-left-color: var(--pip-accent);
  background: rgba(var(--grid-rgb, 112,232,255), .13);
  color: var(--spice-text, #dcf9ff);
}
.tron-pip-player.tron-fullscreen {
  position: fixed;
  inset: 0;
  z-index: 100001;
  border: 0;
  gap: clamp(12px, 2.5vh, 28px);
  padding: clamp(12px, 3vh, 36px) max(clamp(18px, 5vw, 84px), calc((100vw - 1280px) / 2));
  background: var(--spice-main, #080e14);
}
.tron-fullscreen .tron-pip-header {
  padding-bottom: 10px;
  font-size: 14px;
}
.tron-fullscreen .tron-pip-visual {
  width: 100%;
  height: 100%;
  max-height: min(65vh, 540px);
  align-self: center;
}
.tron-fullscreen .tron-pip-playback { gap: clamp(8px, 2vh, 20px); }
.tron-fullscreen .tron-pip-details strong { font-size: clamp(21px, 3.4vw, 52px); }
.tron-fullscreen .tron-pip-details span { font-size: clamp(15px, 1.8vw, 24px); }
.tron-fullscreen .tron-pip-progress { font-size: clamp(11px, 1.2vw, 15px); }
.tron-fullscreen .tron-pip-controls { gap: clamp(6px, 1vw, 12px); }
.tron-fullscreen button { width: 40px; height: 36px; }
.tron-fullscreen button[data-pip="play"] { width: 58px; }
.tron-fullscreen [data-pip="volume"] { flex-basis: 104px; }
.tron-fullscreen.tron-pip-lyrics-mode {
  grid-template-rows: auto minmax(56px, .7fr) minmax(128px, 1fr) auto;
}
.tron-fullscreen.tron-pip-lyrics-mode .tron-pip-visual { display: block; }
.tron-fullscreen-lyrics {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--grid-edge-hi, #385768);
  background:
    repeating-linear-gradient(0deg, #0002 0 1px, transparent 1px 4px),
    linear-gradient(135deg,
      color-mix(in srgb, var(--spice-main, #080e14) 90%, transparent),
      color-mix(in srgb, var(--spice-card, #13232d) 84%, transparent));
  box-shadow: inset 0 0 24px #0006;
  color: var(--pip-accent);
  font: 500 clamp(14px, 1.5vw, 19px)/1.5 var(--tron-mono, Consolas, monospace);
}
.tron-fullscreen-lyrics-toolbar {
  display: grid;
  gap: 8px;
  padding: clamp(9px, 1.25vw, 18px);
  border-bottom: 1px solid var(--grid-edge-hi, #385768);
  background: rgba(var(--grid-rgb, 112,232,255), .055);
}
.tron-fullscreen-lyrics-heading,
.tron-fullscreen-lyrics-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}
.tron-fullscreen-lyrics-heading {
  justify-content: space-between;
  gap: 4px 12px;
  font: 700 11px/1.4 var(--tron-mono, Consolas, monospace);
  letter-spacing: .13em;
}
.tron-fullscreen-lyrics-controls { gap: 6px; }
.tron-fullscreen-lyrics-controls button {
  width: auto;
  min-height: 32px;
  height: auto;
  padding: 6px clamp(8px, 1.1vw, 14px);
  color: var(--spice-text, #dcf9ff);
  font: 600 13px/1.2 var(--tron-mono, Consolas, monospace);
  white-space: nowrap;
}
.tron-fullscreen-lyrics-controls button:disabled {
  opacity: .45;
  cursor: default;
}
.tron-fullscreen-lyrics-controls button[aria-pressed="true"] {
  color: var(--pip-accent);
  background: rgba(var(--grid-rgb, 112,232,255), .15);
}
.tron-fullscreen-lyrics-controls output {
  min-width: 7ch;
  font: 700 11px/1.4 var(--tron-mono, Consolas, monospace);
  text-align: center;
  white-space: nowrap;
}
.tron-fullscreen .tron-pip-lyrics {
  padding: clamp(8px, 1.5vw, 18px);
  border: 0;
  background: transparent;
}
.tron-fullscreen .tron-pip-lyric {
  padding: .35em .6em;
  font: 500 clamp(15px, 2vw, 28px)/1.5 var(--tron-mono, Consolas, monospace);
}
.tron-fullscreen .tron-pip-lyric[aria-current="true"] {
  color: var(--pip-accent);
  text-shadow: 0 0 10px rgba(var(--grid-rgb, 112,232,255), .55);
}
.tron-terminal-pending { visibility: hidden; }
.tron-pip-player .tron-pip-lyric[aria-current="true"]:not(.tron-terminal-typing)::after,
.tron-pip-player .tron-terminal-typed::after {
  content: "";
  position: absolute;
  width: .5em;
  height: .95em;
  margin: .25em 0 0 .12em;
  background: currentColor;
}
@media (prefers-reduced-motion: no-preference) {
  .tron-pip-player .tron-pip-lyric[aria-current="true"]:not(.tron-terminal-typing)::after {
    animation: tron-terminal-cursor 950ms steps(1) infinite;
  }
}
@keyframes tron-terminal-cursor {
  50% { opacity: 0; }
}
@media (min-width: 760px) and (min-aspect-ratio: 4/3) {
  .tron-pip-player.tron-fullscreen.tron-pip-lyrics-mode {
    grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
    grid-template-rows: auto minmax(128px, 1fr) auto;
    grid-template-areas: "header header" "disc lyrics" "disc playback";
    column-gap: clamp(24px, 5vw, 76px);
  }
  .tron-fullscreen-lyrics { grid-area: lyrics; }
  .tron-pip-player.tron-fullscreen:not(.tron-pip-lyrics-mode) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: auto minmax(min-content, 1fr);
    grid-template-areas: "header header" "disc playback";
    column-gap: clamp(24px, 5vw, 76px);
  }
  .tron-fullscreen .tron-pip-header { grid-area: header; }
  .tron-fullscreen .tron-pip-visual { grid-area: disc; }
  .tron-fullscreen .tron-pip-playback {
    grid-area: playback;
    align-self: center;
  }
  .tron-fullscreen .tron-pip-controls { justify-content: flex-start; }
}`;
        const themeTokens = [
            "--spice-main",
            "--spice-card",
            "--spice-text",
            "--spice-subtext",
            "--grid-light",
            "--grid-edge-hi",
            "--grid-rgb",
            "--grid-rgb2",
            "--tron-display",
            "--tron-body",
            "--tron-mono"
        ];
        let view = null;
        let opening = false;

        function syncButton(open) {
            const button = Nt(fullscreen ? '[data-native="full"]' : '[data-act="pip"]');
            button.classList.toggle("on", open);
            button.setAttribute("aria-pressed", String(open));
        }

        function close(windowAlreadyClosing = false) {
            if (!view) return;
            const current = view;
            view = null;
            clearInterval(current.timer);
            current.stopLyricTyping?.();
            current.panel.remove();
            current.style.remove();
            syncButton(false);
            if (!windowAlreadyClosing) current.pipWindow?.close();
            if (!i && fullscreen) current.trigger?.focus({ preventScroll: true });
        }

        function mount(pipWindow, trigger) {
            const doc = pipWindow?.document || document;
            const panel = doc.createElement("section");
            panel.className = "tron-pip-player " + (
                fullscreen ? "tron-fullscreen" : pipWindow ? "tron-pip-window" : "tron-pip-inline"
            );
            panel.setAttribute("aria-label", fullscreen ? "The Grid em tela cheia" : "Miniplayer The Grid");
            if (fullscreen) {
                panel.setAttribute("role", "dialog");
                panel.setAttribute("aria-modal", "true");
            }
            panel.innerHTML =
                renderArenaBackdrop(surface) +
                '<header class="tron-pip-header"><span>THE GRID</span>' +
                Dt(
                    `data-pip="lyrics" aria-pressed="false" aria-controls="${lyricsId}"`,
                    Rt.lyrics,
                    "Letras"
                ) +
                Dt('data-pip="close"', "×", fullscreen ? "Sair da tela cheia" : "Fechar miniplayer") +
                "</header>" +
                '<div class="tron-pip-visual"><div class="tron-pip-disc">' +
                renderIdentityDisc(surface) +
                '<img class="tron-pip-art" alt="" hidden></div></div>' +
                (fullscreen
                    ? '<section class="tron-fullscreen-lyrics" hidden>' +
                        '<header class="tron-fullscreen-lyrics-toolbar">' +
                        '<div class="tron-fullscreen-lyrics-heading"><span>LYRIC TRANSMISSION</span>' +
                        '<span data-lyric-source role="status"></span></div>' +
                        '<div class="tron-fullscreen-lyrics-controls">' +
                        Dt('data-lyric-action="minus" disabled', "−250 ms", "Atrasar a letra em 250 milissegundos") +
                        '<output aria-label="Ajuste da letra">0 ms</output>' +
                        Dt('data-lyric-action="plus" disabled', "+250 ms", "Adiantar a letra em 250 milissegundos") +
                        Dt('data-lyric-action="reset" disabled', "RESET", "Zerar ajuste da letra") +
                        Dt('data-lyric-action="auto" aria-pressed="true"', "AUTO", "Acompanhar a linha da letra") +
                        Dt('data-lyric-action="retry" disabled', "RETRY", "Recarregar a letra") +
                        "</div></header>"
                    : "") +
                `<div id="${lyricsId}" class="tron-pip-lyrics" role="region" aria-label="Letra da faixa" tabindex="0"${fullscreen ? "" : " hidden"}></div>` +
                (fullscreen ? "</section>" : "") +
                '<div class="tron-pip-playback">' +
                '<div class="tron-pip-details"><strong><a class="tron-playback-link"></a></strong><span></span></div>' +
                '<div class="tron-pip-progress"><span data-pip="elapsed">0:00</span>' +
                renderLightCycleSeek(surface) +
                '<span data-pip="duration">0:00</span></div>' +
                '<div class="tron-pip-controls">' +
                Dt('data-pip="mute"', Rt.vol, "Silenciar") +
                Dt(
                    'data-pip="shuffle" aria-pressed="false"',
                    Rt.shuffle,
                    "Aleatório desativado"
                ) +
                Dt('data-pip="prev"', Rt.prev, "Faixa anterior") +
                Dt('data-pip="play"', Rt.play, "Reproduzir") +
                Dt('data-pip="next"', Rt.next, "Próxima faixa") +
                (fullscreen
                    ? ""
                    : Dt('data-pip="repeat" aria-pressed="false"', Rt.repeat, "Repetição desativada")) +
                '<input type="range" data-pip="volume" aria-label="Volume" min="0" max="1" step=".01" value="0"></div></div>';
            const style = doc.createElement("style");
            const fontImport =
                '@import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;600;700&display=swap");\n';
            style.textContent = pipWindow
                ? fontImport + backdropStyles + identityDiscStyles + lightCycleStyles + styles
                : styles;
            doc.head.append(style);
            if (pipWindow) {
                doc.title = "The Grid · Miniplayer";
                doc.documentElement.style.overflow = "hidden";
                doc.body.style.margin = "0";
            }
            doc.body.append(panel);
            view = { panel, style, pipWindow, trigger, enteredFullscreen: false };
            syncButton(true);

            const find = (selector) => panel.querySelector(selector);
            const cover = find(".tron-pip-art");
            const updatePipLinks = playbackLinks(
                find(".tron-pip-details strong a"),
                find(".tron-pip-details span"),
                "Nenhuma faixa em reprodução"
            );
            const play = find('[data-pip="play"]');
            const mute = find('[data-pip="mute"]');
            const shuffleButton = find('[data-pip="shuffle"]');
            const repeatButton = find('[data-pip="repeat"]');
            const repeatLabels = ["Repetição desativada", "Repetir fila", "Repetir faixa"];
            const volume = find('[data-pip="volume"]');
            const syncPipSeek = bindLightCycleSeek(
                find(".tron-seek"),
                find('[data-pip="elapsed"]'),
                find('[data-pip="duration"]')
            );
            let scheme = null,
                coverUrl,
                playing,
                muted;

            const lyricsButton = find('[data-pip="lyrics"]');
            const lyrics = find(".tron-pip-lyrics");
            const lyricsPanel = fullscreen ? find(".tron-fullscreen-lyrics") : lyrics;
            const lyricsToolbar = find(".tron-fullscreen-lyrics-toolbar");
            let lyricOffset = 0;
            let followLyrics = true;
            let lyricsOpen = false,
                lyricsUri = null,
                lyricsRequest = 0,
                lyricData = null,
                activeLyric = -1,
                stopLyricTyping = null;

            function setLyricsSource(source) {
                if (!lyricsToolbar) return;
                updateText(lyricsToolbar.querySelector("[data-lyric-source]"), source);
                for (const button of lyricsToolbar.querySelectorAll('[data-lyric-action="minus"], [data-lyric-action="plus"], [data-lyric-action="reset"]')) {
                    button.disabled = !lyricData?.synced;
                }
                lyricsToolbar.querySelector('[data-lyric-action="retry"]').disabled =
                    source === "CONNECTING" || !lyricsUri;
            }

            function setLyricOffset(offset) {
                lyricOffset = offset;
                if (lyricsToolbar) {
                    const prefix = offset > 0 ? "+" : "";
                    updateText(lyricsToolbar.querySelector("output"), prefix + offset + " ms");
                }
            }

            function showLyricStatus(message) {
                const status = doc.createElement("p");
                status.setAttribute("role", "status");
                status.textContent = message;
                lyrics.replaceChildren(status);
            }

            function typeTerminalLyric(row, duration) {
                const text = row.textContent;
                const letters = Array.from(text);
                const typingTime = Math.min(1050, letters.length * 32, duration);
                if (typingTime < 90) return;

                const typed = doc.createElement("span");
                typed.className = "tron-terminal-typed";
                typed.setAttribute("aria-hidden", "true");
                const pending = doc.createElement("span");
                pending.className = "tron-terminal-pending";
                pending.setAttribute("aria-hidden", "true");
                pending.textContent = text;
                row.setAttribute("aria-label", text);
                row.classList.add("tron-terminal-typing");
                row.replaceChildren(typed, pending);

                let frame = 0;
                let lastCount = 0;
                const start = performance.now();
                stopLyricTyping = () => {
                    cancelAnimationFrame(frame);
                    row.textContent = text;
                    row.removeAttribute("aria-label");
                    row.classList.remove("tron-terminal-typing");
                    stopLyricTyping = null;
                };

                function step(now) {
                    const count = Math.floor((now - start) / typingTime * letters.length);
                    if (count >= letters.length || H.matches) {
                        stopLyricTyping();
                        return;
                    }
                    if (count > lastCount) {
                        typed.textContent = letters.slice(0, count).join("");
                        pending.textContent = letters.slice(count).join("");
                        lastCount = count;
                    }
                    frame = requestAnimationFrame(step);
                }
                frame = requestAnimationFrame(step);
            }

            function centerActiveLyric(smooth = true) {
                const line = lyrics.children[activeLyric];
                if (!line || !followLyrics) return;
                lyrics.scrollTo({
                    top: line.offsetTop - (lyrics.clientHeight - line.offsetHeight) / 2,
                    behavior: smooth && !H.matches ? "smooth" : "instant"
                });
            }

            function highlightLyric(progress, smooth = true) {
                if (!lyricData?.synced) return;
                const lyricPosition = progress + lyricOffset;
                const next = lastStartedIndex(lyricData.lines, lyricPosition);
                if (next === activeLyric) return;
                stopLyricTyping?.();
                lyrics.children[activeLyric]?.removeAttribute("aria-current");
                activeLyric = next;
                const line = lyrics.children[next];
                if (!line) return;
                line.setAttribute("aria-current", "true");
                if (!H.matches) {
                    const nextStart = lyricData.lines[next + 1]?.start ?? Infinity;
                    typeTerminalLyric(line, nextStart - lyricPosition);
                }
                centerActiveLyric(smooth);
            }

            async function updatePipLyrics(uri, force = false) {
                lyricsUri = uri;
                const request = ++lyricsRequest;
                stopLyricTyping?.();
                lyricData = null;
                activeLyric = -1;
                setLyricOffset(0);
                setLyricsSource(uri ? "CONNECTING" : "OFFLINE");
                showLyricStatus(
                    uri
                        ? "Carregando letra…"
                        : "Reproduza uma faixa para ver a letra."
                );
                if (!uri) return;
                try {
                    const data = await getTrackLyrics(uri, force);
                    if (
                        !lyricsOpen ||
                        !panel.isConnected ||
                        request !== lyricsRequest
                    )
                        return;
                    if (!data) {
                        setLyricsSource("NO SIGNAL");
                        showLyricStatus("O Spotify não tem a letra desta faixa.");
                        return;
                    }
                    lyricData = data;
                    setLyricsSource(data.synced ? "LINE SYNC" : "STATIC");
                    const rows = doc.createDocumentFragment();
                    for (const [index, line] of data.lines.entries()) {
                        const row = doc.createElement(
                            data.synced ? "button" : "p"
                        );
                        row.className = "tron-pip-lyric";
                        row.textContent = line.text || "♪";
                        if (data.synced) {
                            row.type = "button";
                            row.dataset.lyricIndex = index;
                        }
                        rows.append(row);
                    }
                    lyrics.replaceChildren(rows);
                    lyrics.scrollTop = 0;
                    highlightLyric(Number(ne().getProgress?.()) || 0, false);
                } catch {
                    if (
                        lyricsOpen &&
                        panel.isConnected &&
                        request === lyricsRequest
                    ) {
                        setLyricsSource("NO SIGNAL");
                        showLyricStatus("Não foi possível carregar a letra.");
                    }
                }
            }

            function toggleLyrics() {
                lyricsOpen = !lyricsOpen;
                stopLyricTyping?.();
                lyricsRequest++;
                lyricsUri = null;
                lyricData = null;
                lyricsButton.setAttribute("aria-pressed", String(lyricsOpen));
                panel.classList.toggle("tron-pip-lyrics-mode", lyricsOpen);
                lyricsPanel.hidden = !lyricsOpen;
                refresh();
            }

            lyrics.addEventListener("click", (event) => {
                const row = event.target.closest("[data-lyric-index]");
                const line = row && lyricData?.lines[row.dataset.lyricIndex];
                if (lyricData?.synced && line) ne().seek?.(Math.max(0, line.start - lyricOffset));
            });

            if (lyricsToolbar) {
                const autoButton = lyricsToolbar.querySelector('[data-lyric-action="auto"]');
                function setLyricFollow(follow) {
                    followLyrics = follow;
                    autoButton.setAttribute("aria-pressed", String(follow));
                    if (follow) centerActiveLyric();
                }
                function stopFollowingLyrics() {
                    if (lyricData?.synced && followLyrics) setLyricFollow(false);
                }
                lyrics.addEventListener("wheel", stopFollowingLyrics, { passive: true });
                lyrics.addEventListener("touchmove", stopFollowingLyrics, { passive: true });
                lyricsToolbar.addEventListener("click", (event) => {
                    const action = event.target.closest("button:enabled")?.dataset.lyricAction;
                    if (action === "auto") {
                        setLyricFollow(!followLyrics);
                    } else if (action === "retry" && lyricsUri) {
                        updatePipLyrics(lyricsUri, true);
                    } else if (lyricData?.synced && ["minus", "plus", "reset"].includes(action)) {
                        const offsets = { minus: lyricOffset - 250, plus: lyricOffset + 250, reset: 0 };
                        setLyricOffset(offsets[action]);
                        highlightLyric(Number(ne().getProgress?.()) || 0, false);
                    }
                });
            }

            function refresh() {
                const root = document.documentElement;
                const activeScheme = root.dataset.tronDiscScheme || defaultScheme.toLowerCase();
                if (scheme !== activeScheme) {
                    scheme = activeScheme;
                    if (pipWindow) panel.dataset.tronDiscScheme = scheme;
                    const colors = getComputedStyle(root);
                    for (const token of themeTokens)
                        panel.style.setProperty(
                            token,
                            colors.getPropertyValue(token)
                        );
                }
                const item = te();
                const metadata = item?.metadata || {};
                const url = ee(item);
                if (url !== coverUrl) {
                    coverUrl = url;
                    cover.hidden = !url;
                    if (url) cover.src = url;
                    else cover.removeAttribute("src");
                    setIdentityDiscCover(panel, url);
                }
                updatePipLinks(item);
                const player = ne();
                syncShuffleButton(shuffleButton, currentShuffleMode(player));
                if (repeatButton) {
                    const mode = Number(player.getRepeat?.()) || 0;
                    if (repeatButton.dataset.mode !== String(mode)) {
                        const label = repeatLabels[mode] || repeatLabels[0];
                        repeatButton.dataset.mode = String(mode);
                        repeatButton.title = label;
                        repeatButton.setAttribute("aria-label", label);
                        repeatButton.setAttribute("aria-pressed", String(mode > 0));
                    }
                }
                const position = Number(player.getProgress?.()) || 0;
                if (lyricsOpen) {
                    const uri = item?.uri || metadata.uri || "";
                    if (uri !== lyricsUri) updatePipLyrics(uri);
                    highlightLyric(position);
                }
                syncPipSeek(position, Number(player.getDuration?.()) || 0);
                const level = d(Number(player.getVolume?.()) || 0, 0, 1);
                if (!volume.matches(":active")) volume.value = String(level);
                if (muted !== (level === 0)) {
                    muted = level === 0;
                    mute.innerHTML = muted ? Rt.mute : Rt.vol;
                    mute.setAttribute("aria-pressed", String(muted));
                    mute.setAttribute(
                        "aria-label",
                        muted ? "Restaurar volume" : "Silenciar"
                    );
                }
                if (playing !== !!player.isPlaying?.()) {
                    playing = !!player.isPlaying?.();
                    panel.classList.toggle("tron-playing", playing);
                    play.innerHTML = playing ? Rt.pause : Rt.play;
                    play.setAttribute(
                        "aria-label",
                        playing ? "Pausar" : "Reproduzir"
                    );
                }
            }

            panel.addEventListener("click", (event) => {
                if (openPlaybackLink(event) && fullscreen) close();
            });
            panel.addEventListener("click", (event) => {
                const action = event.target.closest("button")?.dataset.pip;
                if (action === "close") close();
                else if (action === "lyrics") toggleLyrics();
                else if (
                    ["mute", "shuffle", "prev", "play", "next", "repeat"].includes(action)
                )
                    ae[action]();
            });
            panel.addEventListener("keydown", (event) => {
                if (event.key === "Escape") {
                    event.preventDefault();
                    event.stopPropagation();
                    close();
                }
                if (fullscreen && event.key === "Tab") {
                    const focusable = [...panel.querySelectorAll('button:enabled, input:enabled, a[href], [tabindex="0"]')]
                        .filter((element) => element.getClientRects().length);
                    const first = focusable[0];
                    const last = focusable.at(-1);
                    if (event.shiftKey ? doc.activeElement === first : doc.activeElement === last) {
                        event.preventDefault();
                        (event.shiftKey ? last : first)?.focus();
                    }
                }
            });
            volume.addEventListener("input", () =>
                ne().setVolume?.(Number(volume.value))
            );
            pipWindow?.addEventListener(
                "pagehide",
                () => {
                    if (view?.pipWindow === pipWindow) close(true);
                },
                { once: true }
            );
            view.stopLyricTyping = () => stopLyricTyping?.();
            view.timer = setInterval(refresh, 250);
            if (fullscreen) toggleLyrics();
            else refresh();
            return panel;
        }

        async function toggle(trigger) {
            if (view) {
                close();
                return;
            }
            if (opening || i) return;
            if (fullscreen) {
                const panel = mount(null, trigger);
                const closeButton = panel.querySelector('[data-pip="close"]');
                closeButton.focus();
                try {
                    await panel.requestFullscreen?.();
                    if (panel.isConnected) closeButton.focus();
                } catch (error) {
                    // The panel still covers the Spotify window if native fullscreen is unavailable.
                    console.debug("TRON fullscreen", error);
                }
                return;
            }
            opening = true;
            let pipWindow;
            try {
                const api = window.documentPictureInPicture;
                if (api?.requestWindow) {
                    try {
                        pipWindow = await api.requestWindow({
                            width: 320,
                            height: 380
                        });
                    } catch (error) {
                        console.debug("TRON PiP", error);
                    }
                }
                if (i) pipWindow?.close();
                else mount(pipWindow);
            } finally {
                opening = false;
            }
        }

        if (fullscreen) {
            h(document, "fullscreenchange", () => {
                if (!view) return;
                if (document.fullscreenElement === view.panel) view.enteredFullscreen = true;
                else if (view.enteredFullscreen) close();
            });
        }
        const nativeSelector = NATIVE[fullscreen ? "full" : "pip"].join(", ");
        h(
            document,
            "click",
            (event) => {
                const button = event.target.closest?.(nativeSelector);
                if (
                    !button?.closest(
                        ".Root__now-playing-bar, [data-testid='now-playing-bar']"
                    )
                )
                    return;
                event.preventDefault();
                event.stopImmediatePropagation();
                toggle(button.closest("button") || button);
            },
            true
        );
        n.push(close);
        return { toggle };
    }

    const pictureInPicture = createPlaybackView();
    const fullscreenPlayer = createPlaybackView(true);

    function createLyricsScreen() {
        const panel = document.createElement("section");
        panel.id = "tron-lyrics";
        panel.setAttribute("aria-labelledby", "tron-lyrics-title");
        panel.innerHTML =
            '<header class="tron-lyrics-header">' +
            '<img class="tron-lyrics-cover" alt="" hidden>' +
            '<div class="tron-lyrics-track"><span class="tron-lyrics-label">LETRAS</span>' +
            '<h2 id="tron-lyrics-title">Letras</h2><p class="tron-lyrics-artist"></p></div>' +
            '<button type="button" data-lyrics="close">Voltar</button></header>' +
            '<div class="tron-lyrics-body">' +
            '<p class="tron-lyrics-status" role="status" hidden></p>' +
            '<button type="button" data-lyrics="retry" hidden>Tentar novamente</button>' +
            '<div class="tron-lyrics-lines" role="region" aria-label="Versos" tabindex="0" hidden></div></div>' +
            '<footer class="tron-lyrics-footer"><button type="button" data-lyrics="play">Reproduzir</button>' +
            '<span class="tron-lyrics-time"></span>' +
            '<button type="button" data-lyrics="follow" aria-pressed="true" hidden>Acompanhar</button></footer>';

        const find = (selector) => panel.querySelector(selector);
        const title = find("#tron-lyrics-title");
        const artist = find(".tron-lyrics-artist");
        const cover = find(".tron-lyrics-cover");
        const status = find(".tron-lyrics-status");
        const list = find(".tron-lyrics-lines");
        const retry = find('[data-lyrics="retry"]');
        const play = find('[data-lyrics="play"]');
        const follow = find('[data-lyrics="follow"]');
        const time = find(".tron-lyrics-time");
        let host = null;
        let focusBefore = null;
        let currentUri = null;
        let requestId = 0;
        let timer;
        let lines = [];
        let synced = false;
        let active = -1;

        function centerActiveLine(behavior = "smooth") {
            const line = list.children[active];
            if (!line || follow.getAttribute("aria-pressed") !== "true") return;
            list.scrollTo({
                top:
                    line.offsetTop -
                    (list.clientHeight - line.offsetHeight) / 2,
                behavior
            });
        }

        function updatePlayback() {
            const player = ne();
            const progress = player.getProgress?.() || 0;
            updateText(time, Kt(progress) + " / " + Kt(player.getDuration?.()));
            updateText(play, player.isPlaying?.() ? "Pausar" : "Reproduzir");
            if (!synced) return;
            const next = lastStartedIndex(lines, progress);
            if (next === active) return;
            list.children[active]?.removeAttribute("aria-current");
            active = next;
            list.children[active]?.setAttribute("aria-current", "true");
            centerActiveLine();
        }

        function renderLyrics(data) {
            lines = data.lines;
            synced = data.synced;
            const fragment = document.createDocumentFragment();
            for (const [index, line] of lines.entries()) {
                const row = document.createElement(synced ? "button" : "p");
                row.className = "tron-lyrics-line";
                row.textContent = line.text || "♪";
                if (synced) {
                    row.type = "button";
                    row.dataset.lyricsIndex = index;
                }
                fragment.append(row);
            }
            list.replaceChildren(fragment);
            list.hidden = false;
            list.scrollTop = 0;
            status.hidden = true;
            follow.hidden = !synced;
            updatePlayback();
        }

        function showStatus(message, canRetry = false) {
            status.textContent = message;
            status.hidden = false;
            retry.hidden = !canRetry;
        }

        async function loadLyrics(force = false) {
            const item = te();
            const metadata = item?.metadata || {};
            const uri = item?.uri || metadata.uri || "";
            if (!force && currentUri === uri) return;
            currentUri = uri;
            const token = ++requestId;
            active = -1;
            lines = [];
            synced = false;
            list.replaceChildren();
            list.hidden = retry.hidden = follow.hidden = true;
            title.textContent =
                item?.name || metadata.title || "Nenhuma faixa em reprodução";
            artist.textContent =
                item?.artists
                    ?.map((entry) => entry.name)
                    .filter(Boolean)
                    .join(" · ") ||
                metadata.artist_name ||
                "";
            const art = ee(item);
            cover.hidden = !art;
            if (art) cover.src = art;
            else cover.removeAttribute("src");

            const track = /^spotify:track:([a-z0-9]+)$/i.exec(uri)?.[1];
            if (!track) {
                showStatus(
                    uri
                        ? "Este conteúdo não tem letras no Spotify."
                        : "Reproduza uma faixa para ver a letra."
                );
                return;
            }
            showStatus("Carregando letra…");
            try {
                const data = await getTrackLyrics(uri);
                if (!host || token !== requestId) return;
                if (data) renderLyrics(data);
                else showStatus("O Spotify não tem a letra desta faixa.");
            } catch {
                if (!host || token !== requestId) return;
                showStatus("Não foi possível carregar a letra.", true);
            }
        }

        function tick() {
            loadLyrics();
            updatePlayback();
        }

        function stop() {
            clearInterval(timer);
            timer = undefined;
            requestId++;
            currentUri = null;
        }

        h(find('[data-lyrics="close"]'), "click", () => close());
        h(retry, "click", () => loadLyrics(true));
        h(play, "click", () => {
            ne().togglePlay?.();
            updatePlayback();
        });
        h(follow, "click", () => {
            const enabled = follow.getAttribute("aria-pressed") !== "true";
            follow.setAttribute("aria-pressed", String(enabled));
            if (enabled) centerActiveLine();
        });
        h(list, "click", (event) => {
            const line =
                lines[
                event.target.closest("button[data-lyrics-index]")?.dataset
                    .lyricsIndex
                ];
            if (synced && line) ne().seek?.(line.start);
        });
        h(panel, "keydown", (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                close();
            }
        });

        function close(restoreFocus = true) {
            if (!host) return;
            stop();
            host.classList.remove("tron-lyrics-host");
            panel.remove();
            host = null;
            Nt('[data-act="lyrics"]').setAttribute("aria-expanded", "false");
            if (restoreFocus && focusBefore?.isConnected) focusBefore.focus();
            focusBefore = null;
        }

        function toggle() {
            if (host) {
                close(false);
                return true;
            }
            const main = a(".Root__main-view");
            if (!main) return false;
            focusBefore = document.activeElement;
            host = main;
            host.classList.add("tron-lyrics-host");
            host.append(panel);
            Nt('[data-act="lyrics"]').setAttribute("aria-expanded", "true");
            find('[data-lyrics="close"]').focus();
            tick();
            timer = setInterval(() => {
                if (panel.isConnected) tick();
                else close(false);
            }, 200);
            return true;
        }

        const nativeLyricsSelector = NATIVE.lyrics.join(", ");
        h(
            document,
            "click",
            (event) => {
                const button = event.target.closest?.(nativeLyricsSelector);
                if (
                    !button?.closest(
                        ".Root__now-playing-bar, [data-testid='now-playing-bar']"
                    ) ||
                    !toggle()
                )
                    return;
                event.preventDefault();
                event.stopImmediatePropagation();
            },
            true
        );
        n.push(() => close(false));
        return { toggle, close };
    }

    const lyricsScreen = createLyricsScreen();

    let nowPlayingCoverHost = null;
    let nowPlayingDisc = null;
    let requestedCover = "";
    let pendingCover = null;
    function qe() {
        if (pendingCover) {
            pendingCover.onload = pendingCover.onerror = null;
            pendingCover = null;
        }
        nowPlayingCoverHost?.classList.remove(
            "tron-npv-host",
            "tron-npv-ready"
        );
        nowPlayingDisc?.remove();
        nowPlayingCoverHost = nowPlayingDisc = null;
        requestedCover = "";
    }
    function findNowPlayingCoverHost() {
        const sidebar = a(
            '.Root__right-sidebar, [data-testid="right-sidebar"]'
        );
        if (!sidebar) return null;
        const slots = sidebar.querySelectorAll(
            '[data-testid="cover-art-slot"], .main-nowPlayingView-coverArtContainer, ' +
            ".main-nowPlayingWidget-coverArt, .main-nowPlayingView-coverArt, " +
            '[data-testid="now-playing-view"] [data-testid="cover-art"], ' +
            '[data-testid="now-playing-view"] img[data-testid="cover-art-image"], ' +
            '[data-testid="now-playing-widget"] img[data-testid="cover-art-image"]'
        );
        for (const slot of slots) {
            const image = slot.matches("img")
                ? slot
                : slot.querySelector("img:not(.tron-npv-art)");
            if (image?.offsetWidth) {
                return (
                    image.closest(
                        '[data-testid="cover-art-slot"], .main-nowPlayingView-coverArtContainer'
                    ) || (slot.matches("img") ? image.parentElement : slot)
                );
            }
        }
        return null;
    }
    function Ue() {
        const host = S.enabled ? findNowPlayingCoverHost() : null;
        const url = host ? ee(te()) : "";
        if (!host || !url) {
            qe();
            return;
        }
        if (
            host !== nowPlayingCoverHost ||
            nowPlayingDisc?.parentElement !== host
        ) {
            qe();
            nowPlayingCoverHost = host;
            nowPlayingDisc = document.createElement("div");
            nowPlayingDisc.className = "tron-npv-disc";
            nowPlayingDisc.hidden = true;
            nowPlayingDisc.setAttribute("aria-hidden", "true");
            nowPlayingDisc.innerHTML = renderIdentityDisc("sidebar");
            host.classList.add("tron-npv-host");
            host.append(nowPlayingDisc);
        }
        const disc = nowPlayingDisc;
        disc.classList.toggle("tron-npv-active", S.playing);
        if (url === requestedCover) return;
        requestedCover = url;

        // Spotify may replace its image during a transition. Swap our cover only after it has loaded.
        if (pendingCover) pendingCover.onload = pendingCover.onerror = null;
        const image = new Image();
        pendingCover = image;
        image.className = "tron-npv-art";
        image.alt = "";
        image.onload = () => {
            if (pendingCover !== image || nowPlayingDisc !== disc) return;
            pendingCover = null;
            disc.querySelector(".tron-npv-art")?.remove();
            disc.append(image);
            setIdentityDiscCover(disc, url);
            disc.hidden = false;
            host.classList.add("tron-npv-ready");
        };
        image.onerror = () => {
            if (pendingCover !== image || nowPlayingDisc !== disc) return;
            pendingCover = null;
            disc.hidden = true;
            host.classList.remove("tron-npv-ready");
        };
        image.src = url;
    }
    n.push(qe);
    function We() {
        const t = a(".Root__now-playing-bar");
        if (!t) return;
        let e = a(".cover-art", t);
        if (!e) {
            const o = a(".main-nowPlayingBar-left img", t);
            e = o && o.parentElement;
        }
        if (e && !e.classList.contains("tron-mini-disc")) {
            t.querySelectorAll(".tron-mini-disc").forEach((t) =>
                t.classList.remove("tron-mini-disc")
            );
            e.classList.add("tron-mini-disc");
        }
    }
    function $e() {
        if (i) return;
        Ue();
        mountWindowBackdrop();
        Mt();
        if (!document.body.classList.contains("tron-no-bar")) We();
    }
    let animationReady = false;
    let animationFrame = 0,
        je = performance.now(),
        Xe = 0,
        Ke = performance.now(),
        Qe = 0,
        Je = 0,
        Ze = 0,
        to = 0;
    function updateAnimation() {
        if (!animationReady || i || document.hidden || !S.focused) {
            cancelAnimationFrame(animationFrame);
            animationFrame = 0;
        } else if (!animationFrame) {
            je = performance.now();
            animationFrame = requestAnimationFrame(renderFrame);
        }
    }

    function renderFrame(t) {
        animationFrame = 0;
        if (i || document.hidden || !S.focused) return;
        animationFrame = requestAnimationFrame(renderFrame);
        const e = S.playing ? CONFIG.fps : CONFIG.idleFps;
        if (t - je < 1e3 / e - 3) return;
        const o = t - je;
        je = t;
        const r = Math.min(4, o / 16.667);
        const drawCanvas = L();
        const trackQuality = CONFIG.adaptiveQuality && drawCanvas;
        const frameStart = trackQuality ? performance.now() : 0;
        if (t - Je > 2e3) {
            F();
            Je = t;
        }
        if (t - Ze > 2500) {
            rt();
            Ze = t;
        }
        const progress =
            S.playing && Lt.analyzed ? Number(ne().getProgress?.()) || 0 : 0;
        Tt(r, t, progress);
        if (drawCanvas) {
            j.clearRect(0, 0, Z, tt);
            mt(r);
            Ft(r);
            vt();
            Pt();
        }
        if (t - to > 50) {
            Be();
            to = t;
        }
        if (B() && CONFIG.pulse) {
            x(cityLights, 0.72 + 0.28 * S.beat);
            x(cityHaze, 0.82 + 0.18 * S.bar);
            x(_t, S.beat * 0.9);
        }
        if (trackQuality) {
            Xe = Xe * 0.9 + (performance.now() - frameStart) * 0.1;
            if (t - Ke > 3e3) {
                Ke = t;
                if (Xe > 7) {
                    if (++Qe >= 2 && S.quality > 0.4) {
                        S.quality = S.quality > 0.7 ? 0.65 : 0.4;
                        Qe = 0;
                        resize();
                        console.debug("TRON: qualidade →", S.quality);
                    }
                } else Qe = 0;
            }
        }
    }
    let oo = null,
        ro = null,
        no = 0;
    const io = (t) =>
        ["--rx", "--ry", "--sx", "--sy"].forEach((e) =>
            t.style.removeProperty(e)
        );
    function ao() {
        no = 0;
        const t = ro;
        if (!t) return;
        if (CONFIG.cursorGlow && B())
            X.style.transform = `translate3d(${t.clientX}px,${t.clientY}px,0)`;
        if (!CONFIG.cardTilt || !B()) return;
        const e = t.target?.closest
            ? t.target.closest(".main-card-card")
            : null;
        if (oo && oo !== e) io(oo);
        if (e) {
            const o = e.getBoundingClientRect(),
                r = (t.clientX - o.left) / o.width,
                n = (t.clientY - o.top) / o.height;
            e.style.setProperty("--rx", ((0.5 - n) * 9).toFixed(2) + "deg");
            e.style.setProperty("--ry", ((r - 0.5) * 11).toFixed(2) + "deg");
            e.style.setProperty("--sx", (r * 100).toFixed(1) + "%");
            e.style.setProperty("--sy", (n * 100).toFixed(1) + "%");
        }
        oo = e;
    }
    h(
        document,
        "mousemove",
        (t) => {
            S.mouse.x = t.clientX;
            S.mouse.y = t.clientY;
            S.lastMove = performance.now();
            if (document.body.classList.contains("tron-ambient"))
                document.body.classList.remove("tron-ambient");
            if ((CONFIG.cursorGlow || CONFIG.cardTilt) && B()) {
                ro = t;
                if (!no) no = requestAnimationFrame(ao);
            }
        },
        { passive: true }
    );
    h(document, "mouseleave", () => {
        S.mouse.x = S.mouse.y = -9999;
    });
    h(
        document,
        "pointerdown",
        (t) => {
            if (!CONFIG.clickBursts || !B() || t.target.closest?.("#tron-hud"))
                return;
            xt(t.clientX, t.clientY);
            const e = t.clientX - J.x,
                o = t.clientY - J.y;
            if (L() && e >= 0 && o >= 0 && e <= Z && o <= tt) bt(e, o);
        },
        true
    );
    let so = 0;
    h(window, "blur", () => {
        clearTimeout(so);
        so = setTimeout(
            () => {
                S.focused = false;
                document.body.classList.add("tron-idle");
                updateAnimation();
            },
            (CONFIG.pauseWhenUnfocusedSec || 0) * 1e3
        );
    });
    h(window, "focus", () => {
        clearTimeout(so);
        S.focused = true;
        je = performance.now();
        document.body.classList.remove("tron-idle");
        updateAnimation();
    });
    h(document, "visibilitychange", updateAnimation);
    function lo() {
        if (!CONFIG.wipeOnNavigate || !B()) return;
        K.classList.remove("run");
        void K.offsetWidth;
        K.classList.add("run");
    }
    f(() => {
        if (!CONFIG.ambientAfterSec || !S.enabled) return;
        document.body.classList.toggle(
            "tron-ambient",
            (performance.now() - S.lastMove) / 1e3 > CONFIG.ambientAfterSec &&
            S.playing
        );
    }, 3e3);
    const co = [
        "ArrowUp",
        "ArrowUp",
        "ArrowDown",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "ArrowLeft",
        "ArrowRight",
        "b",
        "a"
    ];
    let uo = 0;
    h(document, "keydown", (t) => {
        const e = t.key.length === 1 ? t.key.toLowerCase() : t.key;
        uo = e === co[uo] ? uo + 1 : e === co[0] ? 1 : 0;
        if (uo === co.length) {
            uo = 0;
            document.body.classList.add("tron-derezz");
            for (let t = 0; t < 8; t++) bt(l(0, Z), l(0, tt), 24);
            scheduleTimeout(
                () => document.body.classList.remove("tron-derezz"),
                1800
            );
            g("DEREZZ");
        }
    });
    function Mo(t) {
        S.enabled = t;
        m.set("fx", t);
        document.body.classList.toggle("tron-fx-off", !t);
        if (t) {
            mountWindowBackdrop();
        } else {
            x(cityLights, 1);
            x(cityHaze, 1);
            qe();
            j.clearRect(0, 0, Z, tt);
        }
        Ot.querySelector('[data-act="fx"]').classList.toggle("on", !t);
        g("TRON FX: " + (t ? "ONLINE" : "OFFLINE"));
    }
    function ho() {
        Ut = !Ut;
        m.set("hudHidden", Ut);
        jt();
        g("CONSOLE: " + (Ut ? "OCULTO (player bar restaurada)" : "VISÍVEL"));
    }
    function fo() {
        i = true;
        updateAnimation();
        cancelAnimationFrame(no);
        clearTimeout(so);
        pendingTimeouts.forEach((timeout) => clearTimeout(timeout));
        pendingTimeouts.clear();
        while (n.length) {
            try {
                n.pop()();
            } catch (t) { }
        }
        $.remove();
        Ot.remove();
        cityBackdrop?.remove();
        canvasViewObserver?.disconnect();
        document.querySelectorAll(".tron-runner").forEach((t) => t.remove());
        a(".Root__top-container")?.style.removeProperty("grid-template-rows");
        document.body.classList.remove(
            "tron-has-backdrop",
            "tron-fx-off",
            "tron-ambient",
            "tron-derezz",
            "tron-no-bar",
            "tron-idle",
            "tron-low",
            "tron-no-scan",
            "tron-no-cursor",
            "tron-no-canvas"
        );
        document
            .querySelectorAll(".tron-mini-disc")
            .forEach((t) => t.classList.remove("tron-mini-disc"));
        delete document.body.dataset.tronPlaying;
    }
    window.__tronGridCleanup = fo;
    function po() {
        if (i) return;
        if (
            !(
                document.body &&
                typeof window.Spicetify?.Player?.getProgress === "function" &&
                typeof Spicetify.Player.togglePlay === "function" &&
                Spicetify.Platform &&
                a(".Root")
            )
        ) {
            scheduleTimeout(po, 400);
            return;
        }
        W();
        const sharedStyles = document.createElement("style");
        sharedStyles.textContent = backdropStyles + identityDiscStyles + lightCycleStyles;
        document.head.append(sharedStyles);
        n.push(() => sharedStyles.remove());
        document.body.prepend($);
        document.body.append(Ot);
        updateHudPosition();
        if (window.ResizeObserver) {
            const hudResizeObserver = new ResizeObserver(updateHudPosition);
            hudResizeObserver.observe(Ot);
            n.push(() => hudResizeObserver.disconnect());
        }
        document.body.classList.toggle("tron-fx-off", !S.enabled);
        ke();
        f(ke, 500);
        try {
            k(C, true);
            jt();
            mountWindowBackdrop();
            Mt();
            F();
            rt(true);
        } catch (t) {
            console.warn("TRON visual initialization", t);
        }
        try {
            Spicetify.Player.addEventListener("songchange", ke);
            n.push(() =>
                Spicetify.Player.removeEventListener?.("songchange", ke)
            );
        } catch (t) { }
        try {
            Spicetify.Player.addEventListener("onplaypause", ke);
            n.push(() =>
                Spicetify.Player.removeEventListener?.("onplaypause", ke)
            );
        } catch (t) { }
        try {
            const t = Spicetify.Platform.History.listen(() => {
                lo();
                lyricsScreen.close(false);
            });
            if (typeof t === "function") n.push(t);
        } catch (t) { }
        try {
            const t =
                '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.4"/><circle cx="8" cy="8" r="2.4"/><path d="M8 1.6v3.2M8 11.2v3.2M1.6 8h3.2M11.2 8h3.2"/></svg>';
            const e =
                '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.4"/><path d="M8 1.6a6.4 6.4 0 0 1 0 12.8z" fill="currentColor"/></svg>';
            new Spicetify.Topbar.Button(
                "TRON FX",
                t,
                () => Mo(!S.enabled),
                false,
                false
            );
            R = new Spicetify.Topbar.Button("Esquema", e, G, false, false);
            q();
        } catch (t) { }
        try {
            const t = Spicetify.Keyboard;
            t.registerShortcut({ key: "t", ctrl: true, alt: true }, () =>
                Mo(!S.enabled)
            );
            t.registerShortcut({ key: "h", ctrl: true, alt: true }, ho);
            t.registerShortcut({ key: "c", ctrl: true, alt: true }, z);
            t.registerShortcut({ key: "p", ctrl: true, alt: true }, ae.preset);
            t.registerShortcut({ key: "b", ctrl: true, alt: true }, Ee);
        } catch (t) { }
        f($e, 1500);
        animationReady = true;
        updateAnimation();
    }
    po();
})();
