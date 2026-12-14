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
    const r =
        "<svg class='c-lights' viewBox='0 0 1200 700' preserveAspectRatio='xMidYMax slice' aria-hidden='true'><defs><filter id='tron-glow' x='-3%' y='-3%' width='106%' height='106%'><feGaussianBlur stdDeviation='2.6~4</filter><linearGradient id='tron-bm' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='currentColor' stop-opacity='0~4<stop offset='.55' stop-color='currentColor' stop-opacity='.55~4<stop offset='1' stop-color='currentColor' stop-opacity='.95~4</linearGradient></defs><rect x='596' y='0' width='8' height='440' fill='url(#tron-bm)' stroke='none' opacity='.18~4<rect x='599' y='0' width='2' height='440' fill='url(#tron-bm)' stroke='none~4<g id='tron-L' fill='none' stroke='currentColor' stroke-linecap='butt'><g>~3M-30 440V303H15V440'~01.2'~10.3~4~3M-26 312H11'~01.6'~10.2'~211 5 11 5~4~3M13 440V290H34V440'~01.2'~10.3~4~3M17 299H30'~01.6'~10.2'~21 1 8 2~4~3M39 440V357H75V440'~01.2'~10.3~4~3M43 366H71'~01.6'~10.2'~211 11 3 3~4~3M79 440V375H121V440'~01.2'~10.3~4~3M83 384H117'~01.6'~10.2'~22 8 1 2~4~3M121 440V373H167V440'~01.2'~10.3~4~3M125 382H163'~01.6'~10.2'~28 1 8 5~4~3M174 440V303H209V440'~01.2'~10.3~4~3M178 312H205'~01.6'~10.2'~22 2 2 11~4~3M201 440V343H241V440'~01.2'~10.3~4~3M205 352H237'~01.6'~10.2'~28 3 8 2~4~3M243 440V342H272V440'~01.2'~10.3~4~3M247 351H268'~01.6'~10.2'~211 2 3 11~4~3M277 440V375H301V440'~01.2'~10.3~4~3M281 384H297'~01.6'~10.2'~23 2 2 2~4~3M304 440V330H327V440'~01.2'~10.3~4~3M308 339H323'~01.6'~10.2'~21 1 11 11~4~3M336 440V327H365V440'~01.2'~10.3~4~3M340 336H361'~01.6'~10.2'~211 2 11 11~4~3M368 440V336H388V440'~01.2'~10.3~4~3M372 345H384'~01.6'~10.2'~21 2 5 5~4~3M399 440V319H426V440'~01.2'~10.3~4~3M403 328H422'~01.6'~10.2'~21 2 11 3~4~3M437 440V366H478V440'~01.2'~10.3~4~3M441 375H474'~01.6'~10.2'~28 11 3 2~4~3M475 440V377H505V440'~01.2'~10.3~4~3M479 386H501'~01.6'~10.2'~25 2 5 11~4~3M495 440V312H532V440'~01.2'~10.3~4~3M499 321H528'~01.6'~10.2'~22 8 2 8~4~3M541 440V376H577V440'~01.2'~10.3~4~3M545 385H573'~01.6'~10.2'~28 5 1 2~4~3M586 440V331H612V440'~01.2'~10.3~4~3M590 340H608'~01.6'~10.2'~22 11 8 8~4~3M605 440V400H649V440'~01.2'~10.3~4~3M609 409H645'~01.6'~10.2'~21 3 11 1~4~3M658 440V290H687V440'~01.2'~10.3~4~3M662 299H683'~01.6'~10.2'~23 11 2 11~4~3M689 440V403H719V440'~01.2'~10.3~4~3M693 412H715'~01.6'~10.2'~23 8 11 8~4<circle cx='725.5' cy='306' r='1.2' fill='currentColor' fill-opacity='0.3' stroke='none~4~3M714 440V350H737V440'~01.2'~10.3~4~3M718 359H733'~01.6'~10.2'~23 2 5 5~4~3M727 440V303H773V440'~01.2'~10.3~4~3M731 312H769'~01.6'~10.2'~28 2 5 5~4~3M782 440V364H802V440'~01.2'~10.3~4~3M786 373H798'~01.6'~10.2'~28 2 11 5~4~3M806 440V384H832V440'~01.2'~10.3~4~3M810 393H828'~01.6'~10.2'~21 3 8 8~4~3M840 440V361H872V440'~01.2'~10.3~4~3M844 370H868'~01.6'~10.2'~23 3 1 3~4~3M883 440V366H909V440'~01.2'~10.3~4~3M887 375H905'~01.6'~10.2'~23 1 1 5~4~3M915 440V365H956V440'~01.2'~10.3~4~3M919 374H952'~01.6'~10.2'~22 8 2 3~4~3M968 440V371H990V440'~01.2'~10.3~4~3M972 380H986'~01.6'~10.2'~23 3 11 1~4~3M986 440V300H1028V440'~01.2'~10.3~4~3M990 309H1024'~01.6'~10.2'~28 11 3 5~4~3M1021 440V335H1053V440'~01.2'~10.3~4~3M1025 344H1049'~01.6'~10.2'~23 11 1 8~4~3M1046 440V336H1085V440'~01.2'~10.3~4~3M1050 345H1081'~01.6'~10.2'~25 8 11 1~4~3M1077 440V377H1102V440'~01.2'~10.3~4~3M1081 386H1098'~01.6'~10.2'~23 2 8 1~4~3M1112 440V359H1139V440'~01.2'~10.3~4~3M1116 368H1135'~01.6'~10.2'~23 8 2 3~4~3M1149 440V353H1189V440'~01.2'~10.3~4~3M1153 362H1185'~01.6'~10.2'~211 2 3 1~4~3M1195 440V294H1219V440'~01.2'~10.3~4~3M1199 303H1215'~01.6'~10.2'~211 3 1 1~4~3M1219 440V369H1253V440'~01.2'~10.3~4~3M1223 378H1249'~01.6'~10.2'~25 5 2 8~4</g><g>~3M820 140H988'~03'~1.95~4~3M806 206L820 134M1002 206L988 134'~02'~1.8~4~3M756 104H1052M792 88H1020'~02'~1.9~4~3M840 148V182M870 148V182M904 148V182M938 148V182M968 148V182'~02'~1.55'~26 4~4</g><g>~3M-30 440V264H33V440'~01.2'~10.5~4~3M-26 273H29M-26 314H29M-26 355H29M-26 396H29'~01.6'~10.4'~23 1 11 5~4<circle cx='56.5' cy='299' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M32 440V366.9H81V440'~01.2'~10.5~4~3M36 375.9H77M36 391.1H77M36 406.4H77M36 421.7H77'~01.6'~10.4'~25 8 2 5~4~3M39.7 366.9V327H73.3V366.9'~01.2'~10.5~4~3M43.7 336H69.3M43.7 349.9H69.3'~01.6'~10.4'~21 8 5 3~4<circle cx='99.5' cy='277' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M84 440V321H115V440'~01.2'~10.5~4~3M88 330H111M88 356.8H111M88 383.5H111M88 410.2H111'~01.6'~10.4'~22 5 1 11~4<circle cx='142.5' cy='319.8' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M124 440V382.2H161V440'~01.2'~10.5~4~3M128 391.2H157M128 406.5H157M128 421.8H157'~01.6'~10.4'~22 2 5 8~4~3M129.7 382.2V350.8H155.3V382.2'~01.2'~10.5~4~3M133.7 359.8H151.3'~01.6'~10.4'~211 2 8 11~4~3M152 440V223H209V440'~01.2'~10.5~4~3M156 232H205M156 283.2H205M156 334.5H205M156 385.8H205'~01.6'~10.4'~22 8 8 1~4~3M208 440V216H269V440'~01.2'~10.5~4~3M212 225H265M212 278H265M212 331H265M212 384H265'~01.6'~10.4'~23 8 3 1~4~3M267 440V207H320V440'~01.2'~10.5~4~3M271 216H316M271 271.2H316M271 326.5H316M271 381.8H316'~01.6'~10.4'~22 11 5 3~4~3M321 440V335.5H351V440'~01.2'~10.5~4~3M325 344.5H347M325 367.6H347M325 390.8H347M325 413.9H347'~01.6'~10.4'~28 2 2 2~4~3M326.3 335.5V278.5H345.7V335.5'~01.2'~10.5~4~3M330.3 287.5H341.7M330.3 302.5H341.7M330.3 317.5H341.7'~01.6'~10.4'~22 3 1 2~4~3M360 440V386.1H410V440'~01.2'~10.5~4~3M364 395.1H406M364 409.1H406M364 423H406'~01.6'~10.4'~22 5 1 8~4~3M368.7 386.1V356.7H401.3V386.1'~01.2'~10.5~4~3M372.7 365.7H397.3'~01.6'~10.4'~23 2 5 5~4<circle cx='436' cy='327.4' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M406 440V387.2H466V440'~01.2'~10.5~4~3M410 396.2H462M410 409.8H462M410 423.4H462'~01.6'~10.4'~28 3 11 11~4~3M415.6 387.2V358.4H456.4V387.2'~01.2'~10.5~4~3M419.6 367.4H452.4'~01.6'~10.4'~28 8 2 11~4~3M476 440V388.3H546V440'~01.2'~10.5~4~3M480 397.3H542M480 410.5H542M480 423.8H542'~01.6'~10.4'~23 8 8 5~4~3M485.3 388.3V360.1H536.7V388.3'~01.2'~10.5~4~3M489.3 369.1H532.7'~01.6'~10.4'~23 2 11 2~4~3M549 440V330.6H586V440'~01.2'~10.5~4~3M553 339.6H582M553 363.9H582M553 388.3H582M553 412.6H582'~01.6'~10.4'~211 3 8 8~4~3M552.9 330.6V270.9H582.1V330.6'~01.2'~10.5~4~3M556.9 279.9H578.1M556.9 295.8H578.1M556.9 311.7H578.1'~01.6'~10.4'~28 1 3 2~4~3M595 440V323.4H642V440'~01.2'~10.5~4~3M599 332.4H638M599 358.5H638M599 384.7H638M599 410.9H638'~01.6'~10.4'~23 8 3 8~4~3M600.3 323.4V259.8H636.7V323.4'~01.2'~10.5~4~3M604.3 268.8H632.7M604.3 286H632.7M604.3 303.2H632.7'~01.6'~10.4'~211 2 1 1~4~3M648 440V333.9H704V440'~01.2'~10.5~4~3M652 342.9H700M652 366.4H700M652 389.9H700M652 413.5H700'~01.6'~10.4'~211 11 8 2~4~3M656.7 333.9V276H695.3V333.9'~01.2'~10.5~4~3M660.7 285H691.3M660.7 300.3H691.3M660.7 315.6H691.3'~01.6'~10.4'~25 11 5 1~4~3M701 440V360.8H732V440'~01.2'~10.5~4~3M705 369.8H728M705 386.6H728M705 403.4H728M705 420.2H728'~01.6'~10.4'~211 8 2 3~4~3M705 360.8V317.6H728V360.8'~01.2'~10.5~4~3M709 326.6H724M709 342.2H724'~01.6'~10.4'~23 8 1 1~4~3M741 440V354.8H789V440'~01.2'~10.5~4~3M745 363.8H785M745 382.1H785M745 400.4H785M745 418.7H785'~01.6'~10.4'~28 2 3 8~4~3M747.6 354.8V308.2H782.4V354.8'~01.2'~10.5~4~3M751.6 317.2H778.4M751.6 334.5H778.4'~01.6'~10.4'~22 11 8 5~4<circle cx='828' cy='311.8' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M800 440V382.2H856V440'~01.2'~10.5~4~3M804 391.2H852M804 406.5H852M804 421.8H852'~01.6'~10.4'~21 2 1 5~4~3M806.9 382.2V350.8H849.1V382.2'~01.2'~10.5~4~3M810.9 359.8H845.1'~01.6'~10.4'~23 5 2 3~4~3M863 440V315.1H902V440'~01.2'~10.5~4~3M867 324.1H898M867 352.4H898M867 380.6H898M867 408.8H898'~01.6'~10.4'~25 8 1 1~4~3M868.3 315.1V247H896.7V315.1'~01.2'~10.5~4~3M872.3 256H892.7M872.3 270.1H892.7M872.3 284.1H892.7M872.3 298.1H892.7'~01.6'~10.4'~22 1 11 1~4<circle cx='916.5' cy='283.8' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M893 440V356.4H940V440'~01.2'~10.5~4~3M897 365.4H936M897 383.3H936M897 401.2H936M897 419.1H936'~01.6'~10.4'~211 11 11 2~4~3M899 356.4V310.8H934V356.4'~01.2'~10.5~4~3M903 319.8H930M903 336.6H930'~01.6'~10.4'~23 8 5 8~4~3M932 440V206H981V440'~01.2'~10.5~4~3M936 215H977M936 270.5H977M936 326H977M936 381.5H977'~01.6'~10.4'~211 1 5 8~4<circle cx='1023.5' cy='271.1' r='1.8' fill='currentColor' fill-opacity='0.58' stroke='none~4~3M992 440V351.4H1055V440'~01.2'~10.5~4~3M996 360.4H1051M996 379.6H1051M996 398.7H1051M996 417.9H1051'~01.6'~10.4'~22 1 2 3~4~3M998.6 351.4V303.1H1048.4V351.4'~01.2'~10.5~4~3M1002.6 312.1H1044.4M1002.6 324.2H1044.4M1002.6 336.3H1044.4'~01.6'~10.4'~25 1 3 2~4~3M1054 440V358.1H1104V440'~01.2'~10.5~4~3M1058 367.1H1100M1058 384.5H1100M1058 402H1100M1058 419.5H1100'~01.6'~10.4'~211 2 8 8~4~3M1060.9 358.1V313.4H1097.1V358.1'~01.2'~10.5~4~3M1064.9 322.4H1093.1M1064.9 338.7H1093.1'~01.6'~10.4'~25 5 2 8~4~3M1107 440V349.2H1162V440'~01.2'~10.5~4~3M1111 358.2H1158M1111 377.9H1158M1111 397.6H1158M1111 417.3H1158'~01.6'~10.4'~22 3 11 11~4~3M1117.4 349.2V299.8H1151.6V349.2'~01.2'~10.5~4~3M1121.4 308.8H1147.6M1121.4 321.2H1147.6M1121.4 333.8H1147.6'~01.6'~10.4'~22 1 3 11~4~3M1158 440V374.6H1194V440'~01.2'~10.5~4~3M1162 383.6H1190M1162 396.9H1190M1162 410.3H1190M1162 423.6H1190'~01.6'~10.4'~21 2 5 2~4~3M1164.7 374.6V338.9H1187.3V374.6'~01.2'~10.5~4~3M1168.7 347.9H1183.3M1168.7 359.7H1183.3'~01.6'~10.4'~28 2 3 3~4~3M1184 440V346H1239V440'~01.2'~10.5~4~3M1188 355H1235M1188 375.5H1235M1188 396H1235M1188 416.5H1235'~01.6'~10.4'~28 1 3 8~4</g><g>~3M-30 440V303.6H58V440'~01.6'~10.9~4~3M-26 312.6H54M-26 328.2H54M-26 343.7H54M-26 359.2H54M-26 374.8H54M-26 390.4H54M-26 405.9H54M-26 421.4H54'~02'~10.8'~25 1 1 5~4~3M-14.4 303.6V229.2H42.4V303.6'~01.6'~10.9~4~3M-10.4 238.2H38.4M-10.4 253.8H38.4M-10.4 269.4H38.4M-10.4 285H38.4'~02'~10.8'~25 2 8 1~4<circle cx='74.5' cy='128.3' r='1.8' fill='currentColor' fill-opacity='1.0' stroke='none~4~3M51 440V251.9H98V440'~01.6'~10.9~4~3M55 260.9H94M55 282.9H94M55 304.9H94M55 326.9H94M55 348.9H94M55 371H94M55 393H94M55 415H94'~02'~10.8'~22 11 11 1~4~3M58.3 251.9V149.3H90.7V251.9'~01.6'~10.9~4~3M62.3 158.3H86.7M62.3 173.4H86.7M62.3 188.5H86.7M62.3 203.6H86.7M62.3 218.7H86.7M62.3 233.8H86.7'~02'~10.8'~21 1 8 1~4~3M107 440V156H183V440'~01.6'~10.9~4~3M111 165H179M111 199H179M111 233H179M111 267H179M111 301H179M111 335H179M111 369H179M111 403H179'~02'~10.8'~22 3 2 8~4~3M178 440V298.6H241V440'~01.6'~10.9~4~3M182 307.6H237M182 323.8H237M182 340H237M182 356.2H237M182 372.3H237M182 388.5H237M182 404.7H237M182 420.8H237'~02'~10.8'~21 2 3 11~4~3M189.1 298.6V221.5H229.9V298.6'~01.6'~10.9~4~3M193.1 230.5H225.9M193.1 246.8H225.9M193.1 263.1H225.9M193.1 279.4H225.9'~02'~10.8'~25 8 2 3~4~3M237 440V338.2H317V440'~01.6'~10.9~4~3M241 347.2H313M241 362.2H313M241 377.2H313M241 392.1H313M241 407.1H313M241 422H313'~02'~10.8'~23 8 3 5~4~3M248.8 338.2V282.8H305.2V338.2'~01.6'~10.9~4~3M252.8 291.8H301.2M252.8 306.2H301.2M252.8 320.8H301.2'~02'~10.8'~211 8 11 3~4~3M237 372.4H317'~03'~1.95~4<circle cx='351.5' cy='216' r='1.8' fill='currentColor' fill-opacity='1.0' stroke='none~4~3M327 440V332.8H376V440'~01.6'~10.9~4~3M331 341.8H372M331 357.6H372M331 373.5H372M331 389.4H372M331 405.2H372M331 421.1H372'~02'~10.8'~25 8 8 1~4~3M335.9 332.8V274.2H367.1V332.8'~01.6'~10.9~4~3M339.9 283.2H363.1M339.9 298.8H363.1M339.9 314.2H363.1'~02'~10.8'~28 1 5 3~4~3M341.8 274.2V245H361.2V274.2'~01.6'~10.9~4~3M345.8 254H357.2'~02'~10.8'~21 5 5 2~4~3M327 366.4H376'~03'~1.95~4<circle cx='412.5' cy='190' r='1.8' fill='currentColor' fill-opacity='1.0' stroke='none~4~3M376 440V220H449V440'~01.6'~10.9~4~3M380 229H445M380 255H445M380 281H445M380 307H445M380 333H445M380 359H445M380 385H445M380 411H445'~02'~10.8'~211 8 1 1~4~3M376 302.3H449'~03'~1.95~4~3M445 440V109H490V440'~01.6'~10.9~4~3M449 118H486M449 157.9H486M449 197.8H486M449 237.6H486M449 277.5H486M449 317.4H486M449 357.2H486M449 397.1H486'~02'~10.8'~28 11 11 11~4~3M498 440V287.6H556V440'~01.6'~10.9~4~3M502 296.6H552M502 314.2H552M502 331.7H552M502 349.3H552M502 366.8H552M502 384.4H552M502 401.9H552M502 419.5H552'~02'~10.8'~21 8 8 2~4~3M507.1 287.6V204.5H546.9V287.6'~01.6'~10.9~4~3M511.1 213.5H542.9M511.1 227.8H542.9M511.1 242H542.9M511.1 256.2H542.9M511.1 270.4H542.9'~02'~10.8'~211 1 2 2~4~3M498 361.3H556'~03'~1.95~4~3M551 440V223H639V440'~01.6'~10.9~4~3M555 232H635M555 257.6H635M555 283.2H635M555 308.9H635M555 334.5H635M555 360.1H635M555 385.8H635M555 411.4H635'~02'~10.8'~211 1 5 5~4~3M634 440V299.8H682V440'~01.6'~10.9~4~3M638 308.8H678M638 324.8H678M638 340.8H678M638 356.8H678M638 372.9H678M638 388.9H678M638 404.9H678M638 421H678'~02'~10.8'~25 3 11 3~4~3M642.3 299.8V223.2H673.7V299.8'~01.6'~10.9~4~3M646.3 232.2H669.7M646.3 248.4H669.7M646.3 264.5H669.7M646.3 280.6H669.7'~02'~10.8'~211 3 8 5~4~3M687 440V287H778V440'~01.6'~10.9~4~3M691 296H774M691 313.6H774M691 331.2H774M691 348.9H774M691 366.5H774M691 384.1H774M691 401.8H774M691 419.4H774'~02'~10.8'~211 8 2 5~4~3M770 440V314H815V440'~01.6'~10.9~4~3M774 323H811M774 339.3H811M774 355.6H811M774 371.9H811M774 388.2H811M774 404.4H811M774 420.7H811'~02'~10.8'~22 3 8 3~4~3M775.1 314V245.3H809.9V314'~01.6'~10.9~4~3M779.1 254.3H805.9M779.1 268.5H805.9M779.1 282.7H805.9M779.1 296.9H805.9'~02'~10.8'~28 3 1 5~4~3M810 440V331.1H898V440'~01.6'~10.9~4~3M814 340.1H894M814 356.2H894M814 372.4H894M814 388.6H894M814 404.7H894M814 420.9H894'~02'~10.8'~25 11 11 2~4~3M819.3 331.1V271.7H888.7V331.1'~01.6'~10.9~4~3M823.3 280.7H884.7M823.3 296.5H884.7M823.3 312.3H884.7'~02'~10.8'~23 3 8 1~4~3M896 440V290H955V440'~01.6'~10.9~4~3M900 299H951M900 316.2H951M900 333.5H951M900 350.8H951M900 368H951M900 385.2H951M900 402.5H951M900 419.8H951'~02'~10.8'~23 5 3 11~4<circle cx='987.5' cy='239' r='1.8' fill='currentColor' fill-opacity='1.0' stroke='none~4~3M961 440V256H1014V440'~01.6'~10.9~4~3M965 265H1010M965 286.5H1010M965 308H1010M965 329.5H1010M965 351H1010M965 372.5H1010M965 394H1010M965 415.5H1010'~02'~10.8'~211 1 8 8~4~3M1019 440V353.6H1093V440'~01.6'~10.9~4~3M1023 362.6H1089M1023 377.5H1089M1023 392.4H1089M1023 407.3H1089M1023 422.1H1089'~02'~10.8'~23 3 11 2~4~3M1031.2 353.6V306.5H1080.8V353.6'~01.6'~10.9~4~3M1035.2 315.5H1076.8M1035.2 333.1H1076.8'~02'~10.8'~21 1 2 11~4~3M1036.6 306.5V283H1075.4V306.5'~01.6'~10.9~4~3M1040.6 292H1071.4'~02'~10.8'~23 8 2 2~4<circle cx='1118.5' cy='160' r='1.8' fill='currentColor' fill-opacity='1.0' stroke='none~4~3M1084 440V199H1153V440'~01.6'~10.9~4~3M1088 208H1149M1088 236.6H1149M1088 265.2H1149M1088 293.9H1149M1088 322.5H1149M1088 351.1H1149M1088 379.8H1149M1088 408.4H1149'~02'~10.8'~21 5 3 11~4~3M1084 293.3H1153'~03'~1.95~4<circle cx='1180.5' cy='217' r='1.8' fill='currentColor' fill-opacity='1.0' stroke='none~4~3M1144 440V251H1217V440'~01.6'~10.9~4~3M1148 260H1213M1148 282.1H1213M1148 304.2H1213M1148 326.4H1213M1148 348.5H1213M1148 370.6H1213M1148 392.8H1213M1148 414.9H1213'~02'~10.8'~25 11 3 2~4~3M1217 440V349.8H1309V440'~01.6'~10.9~4~3M1221 358.8H1305M1221 374.4H1305M1221 390.1H1305M1221 405.7H1305M1221 421.4H1305'~02'~10.8'~23 3 2 11~4~3M1232.2 349.8V300.6H1293.8V349.8'~01.6'~10.9~4~3M1236.2 309.6H1289.8M1236.2 322H1289.8M1236.2 334.4H1289.8'~02'~10.8'~22 8 1 3~4</g>~3M0 440H1200'~02'~1.95~4</g><use href='#tron-L' filter='url(#tron-glow)' opacity='.9~4</svg>".replace(
            /~(\d)/g,
            (t, e) =>
                [
                    " stroke-width='",
                    " stroke-opacity='",
                    " stroke-dasharray='",
                    "<path d='",
                    "'/>"
                ][e]
        );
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
            CONFIG.canvasArea === "main" ? it || a(".Root__main-view") : null;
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
    let nt = null,
        it = null,
        at = null,
        st = null,
        lt = null;
    function ct() {
        if (!it) return;
        rt();
        const t = it.getBoundingClientRect();
        if (nt)
            nt.style.setProperty(
                "--city-h",
                Math.max(t.height, (t.width * 7) / 12).toFixed(0) + "px"
            );
    }
    function dt() {
        if (!CONFIG.city || !S.enabled) return;
        const t = a(".Root__main-view");
        if (!t) return;
        if (nt && nt.isConnected && nt.parentElement === t) return;
        nt?.remove();
        at?.disconnect();
        it = t;
        nt = document.createElement("div");
        nt.id = "tron-city";
        nt.setAttribute("aria-hidden", "true");
        nt.innerHTML =
            '<div class="c-sky"></div><div class="c-sun"></div><div class="c-solid"></div><div class="c-beat"><div class="c-lw">' +
            r +
            '</div></div><div class="c-floor"><div class="c-floor-grid"><i></i></div></div>';
        st = nt.querySelector(".c-beat");
        lt = nt.querySelector(".c-sun");
        t.prepend(nt);
        document.body.classList.add("tron-js");
        ct();
        if (window.ResizeObserver) {
            at = new ResizeObserver(ct);
            at.observe(t);
        }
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
  <path d="M100 3 133 9 164 23 186 49 196 83 194 119 176 153 151 178 119 194 85 197 53 184 26 161 9 131 3 96 12 62 30 34 64 12Z
           M100 49 126 55 146 76 151 103 139 131 117 147 91 151 66 140 51 115 50 89 61 67 79 54Z"
    fill="url(#tron-detail-alloy-__DISC_SURFACE__)" fill-rule="evenodd" stroke="#526454" stroke-width="1.5"/>
  <path d="M14 65 33 37 67 14 79 36 65 54 43 62 35 85 13 96Z
           M104 6 132 12 163 27 178 46 159 49 147 61 130 48 112 43Z
           M183 55 193 84 190 118 178 142 162 128 165 110 153 96 154 75Z
           M169 151 150 174 117 191 93 193 105 179 110 156 132 146 147 134Z
           M82 192 55 180 29 158 16 136 35 129 50 141 57 157 78 164Z
           M10 101 27 96 42 102 43 117 28 123 15 130Z"
    fill="#253730" fill-opacity=".91" stroke="#0b110e" stroke-width="2"/>
  <path d="M33 38 66 15 58 38 43 47Z M133 13 163 28 165 38 146 33Z
           M188 76 190 117 180 130 176 110 181 91Z M153 172 120 188 115 175 127 161Z
           M54 178 31 157 47 155 60 170Z M10 102 29 100 21 112 13 116Z"
    fill="#596b60" stroke="none"/>
  <path d="M39 59 49 57 67 51 79 37 82 15 95 9 96 35 88 52 67 57 58 68 44 71 30 94 23 92Z
           M164 49 180 49 185 57 161 68 156 82 149 82 153 66Z
           M153 95 167 110 162 128 176 142 171 151 149 136 153 117 146 107Z
           M112 157 114 170 102 188 88 194 89 176 103 168 104 151Z
           M38 129 49 131 58 147 63 156 83 161 87 173 79 173 73 167 57 166 48 153Z"
    fill="currentColor" stroke="none"/>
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
</g>`;
    const abraxasDiscSvg = `<g class="disc-abraxas">
  <path d="M100 5 143 15 171 36 190 69 197 107 187 145 160 177 121 193 83 195 47 180 20 154 5 115 8 73 25 42 56 17Z
           M100 49 121 53 143 71 151 97 147 117 134 136 113 149 90 151 67 139 52 118 49 92 60 69 79 54Z"
    fill="url(#tron-detail-alloy-__DISC_SURFACE__)" fill-rule="evenodd" stroke="#645728" stroke-width="1.3"/>
  <path d="M13 76 30 44 53 22 78 15 69 32 58 36 51 57 35 71 40 89 24 102 11 98Z
           M96 11 135 18 159 30 170 41 151 47 136 39 128 47 107 40 96 32Z
           M177 49 188 71 190 90 179 99 183 120 168 141 152 128 157 117 172 117 170 97 158 87 151 66Z
           M185 141 163 171 125 188 102 190 95 174 112 158 129 160 144 140 162 151 171 143Z
           M89 190 52 176 28 156 17 134 30 129 45 135 48 149 63 151 70 165 90 168Z"
    fill="#3b321a" fill-opacity=".92" stroke="#0e0d08" stroke-width="2"/>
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
  <path d="M31 83 45 83 50 73 61 75 M57 91 61 83 77 73 M100 24 115 27 114 34 127 34
           M137 55 144 53 151 60 160 58 M169 104 176 108 176 115
           M111 149 115 143 128 141 137 128 M117 162 105 161 106 154
           M75 145 67 142 63 130 55 126 M37 148 43 157 53 161"
    stroke-width="2.4" stroke-opacity=".83"/>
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
</g>`;
    const yoriDiscSvg = `<g class="disc-yori">
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="74" stroke="#6a3d60" stroke-width="43" stroke-opacity=".36"/>
  <circle cx="100" cy="100" r="96.4" stroke="#d884ac" stroke-width=".8"/>
  <circle cx="100" cy="100" r="87" stroke-width="1.6" stroke-opacity=".65"/>
  <circle cx="100" cy="100" r="57" fill="#140e18" stroke="#7b4368" stroke-width="1.5"/>
  <circle cx="100" cy="100" r="52" stroke-width="2.4" stroke-opacity=".82"/>
  <g stroke-linecap="round">
    <path d="M42 27 A93 93 0 0 1 158 27 M173 42 A93 93 0 0 1 173 158
             M158 173 A93 93 0 0 1 42 173 M27 158 A93 93 0 0 1 27 42"
      stroke-width="3"/>
    <path d="M27 83 C30 52 55 31 86 26 C69 39 64 55 62 65 C45 66 35 73 27 83Z
             M173 117 C170 148 145 169 114 174 C131 161 136 145 138 135 C155 134 165 127 173 117Z"
      fill="#4f284b" stroke="#a65a90" stroke-width="1.5"/>
    <path d="M117 27 C148 30 169 55 174 86 C161 69 145 64 135 62 C134 45 127 35 117 27Z
             M83 173 C52 170 31 145 26 114 C39 131 55 136 65 138 C66 155 73 165 83 173Z"
      fill="#3f233e" stroke="#a65a90" stroke-width="1.5"/>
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
</g>`;
    const machinedDiscSvg = `<defs>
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
    <circle r="3.8" fill="#080d12" stroke="var(--disc-edge-metal)" stroke-width=".8"/>
    <circle r="2.85" stroke="currentColor" stroke-opacity=".42" stroke-width=".65"/>
    <path d="M-3.4 0h.65 M2.75 0h.65 M0-3.4v.65 M0 2.75v.65" stroke="var(--disc-reflection)" stroke-width=".35"/>
    <circle r="2.28" fill="currentColor" stroke="none"/>
    <circle r="1.55" fill="var(--disc-lens)" fill-opacity=".82" stroke="none"/>
  </g>
  <g id="tron-disc-machined-base-__DISC_SURFACE__">
    <circle cx="100" cy="100" r="81" stroke="url(#tron-disc-shell-__DISC_SURFACE__)" stroke-width="26"/>
    <circle cx="100" cy="100" r="58.75" stroke="url(#tron-disc-bore-__DISC_SURFACE__)" stroke-width="19.5"/>
    <g fill="url(#tron-disc-brace-__DISC_SURFACE__)" stroke="#070d13" stroke-opacity=".8" stroke-width=".55">
      <use href="#tron-disc-rib-__DISC_SURFACE__"/>
      <use href="#tron-disc-rib-__DISC_SURFACE__" transform="translate(200 0) scale(-1 1)"/>
      <use href="#tron-disc-rib-__DISC_SURFACE__" transform="translate(0 200) scale(1 -1)"/>
      <use href="#tron-disc-rib-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
    </g>
    <circle cx="100" cy="100" r="93.9" stroke="currentColor" stroke-width="2.1"/>
    <circle cx="100" cy="100" r="92.1" stroke="var(--disc-lens)" stroke-width=".5" stroke-opacity=".52"/>
    <circle cx="100" cy="100" r="90.5" stroke="#03080d" stroke-width="1.1" stroke-opacity=".7"/>
    <circle cx="100" cy="100" r="73.8" stroke="#05080c" stroke-width="1.45"/>
    <circle cx="100" cy="100" r="72.65" stroke="var(--disc-reflection)" stroke-opacity=".46" stroke-width=".65"/>
    <circle cx="100" cy="100" r="64.2" stroke="#05080b" stroke-width="1.05"/>
    <circle cx="100" cy="100" r="62.9" stroke="var(--disc-reflection)" stroke-opacity=".48" stroke-width=".55"/>
    <circle cx="100" cy="100" r="61.5" stroke="var(--disc-reflection)" stroke-opacity=".23" stroke-width=".45"/>
    <circle cx="100" cy="100" r="49.15" stroke="#05080b" stroke-width="1.1"/>
    <circle cx="100" cy="100" r="50.1" stroke="var(--disc-reflection)" stroke-width=".5" stroke-opacity=".6"/>
    <g stroke-linecap="round">
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="#040a10" stroke-width="7.8"/>
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="currentColor" stroke-width="6.1" stroke-opacity=".22"/>
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="currentColor" stroke-width="4.5"/>
      <use href="#tron-disc-light-track-__DISC_SURFACE__" stroke="var(--disc-lens)" stroke-width="2.9"/>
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
  <use href="#tron-disc-machined-base-__DISC_SURFACE__"/>
  <path d="M27 51a88 88 0 0 1 19-21 M154 30a88 88 0 0 1 19 21
           M27 149a88 88 0 0 0 19 21 M154 170a88 88 0 0 0 19-21"
    fill="none" stroke="var(--disc-reflection)" stroke-width="1.3" stroke-opacity=".54"/>
  <path d="M96 38h8 M97 42h6" fill="none" stroke="currentColor" stroke-opacity=".56" stroke-width=".7" stroke-linecap="round"/>
</g>
<g class="disc-quorra">
  <use href="#tron-disc-machined-base-__DISC_SURFACE__"/>
  <path d="M83 16a86 86 0 0 1 34 0 M83 184a86 86 0 0 0 34 0
           M16 83a86 86 0 0 0 0 34 M184 83a86 86 0 0 1 0 34"
    fill="none" stroke="var(--disc-lens)" stroke-width="1.2" stroke-opacity=".82" stroke-linecap="round"/>
  <circle cx="100" cy="100" r="56.8" stroke="var(--disc-reflection)" stroke-width=".75" stroke-opacity=".55"
    stroke-dasharray="24 65.2" transform="rotate(78 100 100)"/>
  <path d="M96 37h8 M98 40h4 M99 43h2" fill="none" stroke="var(--disc-lens)" stroke-opacity=".8" stroke-width=".75" stroke-linecap="round"/>
</g>`;
    const mechanicalDiscSvg = `<defs>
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
    <circle cx="100" cy="100" r="96" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="1.7"/>
    <circle cx="100" cy="100" r="93.6" stroke="#090d14" stroke-width=".8"/>
    <circle cx="100" cy="100" r="57.5" stroke="#090c12" stroke-width="10" stroke-opacity=".64"/>
    <circle cx="100" cy="100" r="54.1" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="1.2"/>
    <circle cx="100" cy="100" r="49.6" stroke="#080b11" stroke-width="1.5"/>
  </g>
  <g id="tron-detail-contact-__DISC_SURFACE__">
    <circle r="3.2" fill="#0b0f16" stroke="#65717d" stroke-width=".7"/>
    <circle r="1.85" fill="currentColor" stroke-width=".35"/>
    <path d="M-1 0H1" stroke="#fff" stroke-opacity=".65" stroke-width=".6"/>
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
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="95.1" stroke-width="1.4" stroke-opacity=".72"/>
  <circle cx="100" cy="100" r="64.5" stroke="#5b4931" stroke-width="1.1"/>
  <path d="M118 25.2 A77 77 0 1 1 82 25.2 M116.5 31 A71 71 0 1 1 83.5 31"
    stroke="#110c08" stroke-width="5.8" stroke-linecap="square"/>
  <path d="M118 25.2 A77 77 0 1 1 82 25.2 M116.5 31 A71 71 0 1 1 83.5 31"
    stroke-width="2.65" stroke-linecap="round"/>
  <path d="M118 25.2 A77 77 0 1 1 82 25.2" stroke="#ffefd1" stroke-width=".8" stroke-opacity=".92"/>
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
  <path d="M90 38h20m-17 3h14 M90 162h20m-17-3h14" stroke="#ffe4b6" stroke-opacity=".64" stroke-width="1"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="21" y="57"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="179" y="57"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="21" y="143"/>
  <use href="#tron-detail-contact-__DISC_SURFACE__" x="179" y="143"/>
</g>
<g class="disc-rinzler">
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="95.3" stroke-width="1.5"/>
  <circle cx="100" cy="100" r="87" stroke="#140b0b" stroke-width="9"/>
  <circle cx="100" cy="100" r="74.5" stroke="#160b0a" stroke-width="8"/>
  <circle cx="100" cy="100" r="87" stroke-width="3.5" stroke-dasharray="123 13.66" transform="rotate(4 100 100)"/>
  <circle cx="100" cy="100" r="74.5" stroke-width="3.3" stroke-dasharray="106 11.02" transform="rotate(46 100 100)"/>
  <circle cx="100" cy="100" r="90.1" stroke="#ffbb83" stroke-width=".7" stroke-dasharray="114 27.53" transform="rotate(8 100 100)"/>
  <circle cx="100" cy="100" r="70.4" stroke="#ffd1a5" stroke-width=".75" stroke-opacity=".86" stroke-dasharray="78 32.58" transform="rotate(54 100 100)"/>
  <circle cx="100" cy="100" r="61" stroke="#963e2b" stroke-width="1.6" stroke-dasharray="41 6.91" transform="rotate(12 100 100)"/>
  <g fill="#363239" stroke="#0b0c11" stroke-width="1.3">
    <use href="#tron-rinzler-lock-__DISC_SURFACE__"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(90 100 100)"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
    <use href="#tron-rinzler-lock-__DISC_SURFACE__" transform="rotate(270 100 100)"/>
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
<g class="disc-sierra">
  <use href="#tron-detail-round-base-__DISC_SURFACE__"/>
  <circle cx="100" cy="100" r="94.7" stroke-width="1.8" stroke-dasharray="57 17.38" transform="rotate(7 100 100)"/>
  <path d="M100 29 150.2 49.8 171 100 150.2 150.2 100 171 49.8 150.2 29 100 49.8 49.8Z"
    stroke="#151522" stroke-width="7.2"/>
  <path d="M100 29 150.2 49.8 171 100 150.2 150.2 100 171 49.8 150.2 29 100 49.8 49.8Z"
    stroke-width="2.2" stroke-opacity=".86" stroke-dasharray="31 23.34"/>
  <circle cx="100" cy="100" r="57.5" stroke="#d2b2ff" stroke-width="1.1"
    stroke-opacity=".82" stroke-dasharray="19 26.16" transform="rotate(13 100 100)"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__" transform="rotate(90 100 100)"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__" transform="rotate(180 100 100)"/>
  <use href="#tron-sierra-segment-__DISC_SURFACE__" transform="rotate(270 100 100)"/>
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
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124"
        stroke="#1c0d10" stroke-width="9" stroke-linecap="round"/>
      <path d="M57 124 78 163Q81 169 88 169H112Q119 169 122 163L143 124"
        stroke="currentColor" stroke-width="4.15" stroke-linecap="round"/>
      <path d="M60 128 81 162Q83 165 89 165H111Q117 165 119 162L140 128"
        stroke="#ffc5b9" stroke-opacity=".72" stroke-width=".85" stroke-linecap="round"/>
      <path d="M86 176H114L111 187H89Z" fill="#23262e" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="1.2"/>
      <path d="M93 179V184 M100 179V184 M107 179V184" stroke-width="1.5" stroke-linecap="square"/>
      <path d="M70 152l3 5m8 9 3 5 M130 152l-3 5m-8 9-3 5" stroke="#c0a6a2" stroke-width=".8" stroke-opacity=".72"/>
      <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(69 146) scale(.73)"/>
      <use href="#tron-detail-contact-__DISC_SURFACE__" transform="translate(131 146) scale(.73)"/>
    </g>
  </defs>
  <path d="M15.6727 77.3561 Q9.7895 67.1661 11.1231 64.8562 L25.1261 40.6023 Q26.4597 38.2924 38.2262 38.2924 L161.7738 38.2924 Q173.5403 38.2924 174.8739 40.6023 L188.8769 64.8562 Q190.2105 67.1661 184.3273 77.3561 L122.5534 184.3515 Q116.6702 194.5415 114.0030 194.5415 L85.9970 194.5415 Q83.3298 194.5415 77.4466 184.3515 Z M53.4443 87.4987 Q50.1963 81.8729 50.9326 80.5977 L58.6634 67.2075 Q59.3996 65.9323 65.8957 65.9323 L134.1043 65.9323 Q140.6004 65.9323 141.3366 67.2075 L149.0674 80.5977 Q149.8037 81.8729 146.5557 87.4987 L112.4514 146.5691 Q109.2034 152.1948 107.7308 152.1948 L92.2692 152.1948 Q90.7966 152.1948 87.5486 146.5691 Z" fill="url(#tron-detail-alloy-__DISC_SURFACE__)" fill-rule="evenodd" stroke="none"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="#030508" stroke-width="7.3"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="url(#tron-detail-bevel-__DISC_SURFACE__)" stroke-width="4.8"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke-width="2.45"/>
  <use href="#tron-ares-hull-__DISC_SURFACE__" stroke="#ffb9a6" stroke-width=".72" stroke-dasharray="1 3"/>
  <g clip-path="url(#__ARES_APERTURE__)">
    <image class="tron-ares-art" x="45" y="45" width="110" height="110" preserveAspectRatio="xMidYMid slice"/>
  </g>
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

.tron-disc {
  padding: 0;
  border: 0;
  background: none;
  box-shadow: none;
}

.tron-rotor {
  background: none;
  box-shadow: none;
  animation: none !important;
  isolation: isolate;
}

.tron-rotor::before {
  content: none;
}

@property --tron-disc-angle {
  syntax: "<angle>";
  inherits: true;
  initial-value: 0deg;
}

@keyframes tron-disc-rotate {
  to {
    --tron-disc-angle: 360deg;
  }
}

.tron-shared-disc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--grid-light, var(--spice-button, #70e8ff));
  filter: drop-shadow(0 0 4px currentColor);
  pointer-events: none;
  animation: tron-disc-rotate 14s linear infinite paused;
  transform: rotate(var(--tron-disc-angle));
  transform-origin: center;
}

.tron-rotor,
.tron-npv-disc,
.tron-pip-disc {
  --tron-disc-art-size: 49%;
  --tron-disc-art-inset: calc((100% - var(--tron-disc-art-size)) / 2);
}

.tron-rotor img,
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
.tron-npv-active > .tron-shared-disc {
  animation-play-state: running;
}

body.tron-idle .tron-shared-disc {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: reduce) {
  .tron-shared-disc {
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
  transform: rotate(calc(0deg - var(--tron-disc-angle)));
  filter: saturate(0.8) contrast(1.1);
}
`;

    const identityDiscSvg =
        '<svg class="tron-shared-disc" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true">' +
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
        '<div class="tron-meter" title="Clique para buscar"><span></span></div><div class="tron-times"><b></b><b></b></div></div></div>' +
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
        Jt = 0,
        Zt = 0;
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
        else if (r) {
            const t = oe(r);
            if (t) t.click();
            else g("Botão indisponível nesta versão do Spotify");
        }
        e.blur();
        scheduleTimeout(ke, 120);
    });
    h(Nt(".tron-meter"), "click", (t) => {
        const e = t.currentTarget.getBoundingClientRect();
        if (Zt) ne().seek(d((t.clientX - e.left) / e.width, 0, 0.999));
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
    const hudControls = 'button, select, a, [role="slider"], .tron-meter';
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
    const ge = Nt(".tron-meter span"),
        me = Ot.querySelectorAll(".tron-times b"),
        ve = Nt(".tron-mode"),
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
            Zt = Number(t.getDuration?.()) || 0;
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
                b(
                    "pct",
                    (t) => {
                        ge.style.width = t;
                    },
                    (Zt ? d((Jt / Zt) * 100, 0, 100) : 0).toFixed(1) + "%"
                );
                b(
                    "t0",
                    (t) => {
                        me[0].textContent = t;
                    },
                    Kt(Jt)
                );
                b(
                    "t1",
                    (t) => {
                        me[1].textContent = t;
                    },
                    Kt(Zt)
                );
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
    function getTrackLyrics(uri) {
        const track = /^spotify:track:([a-z0-9]+)$/i.exec(uri)?.[1];
        if (!track) return Promise.resolve(null);
        const cached = trackLyricsCache.get(uri);
        if (cached) return cached;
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
        if (trackLyricsCache.size >= 30)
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
    }

    function createPictureInPicture() {
        const styles = `.tron-pip-player {
  --pip-accent: var(--grid-light, #70e8ff);
  color-scheme: dark;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(28px, 1fr) auto auto auto;
  gap: 9px;
  width: 100%;
  height: 100dvh;
  padding: 10px;
  overflow: auto;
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
.tron-pip-player input[type="range"] { flex: 1; min-width: 0; margin: 0; accent-color: var(--pip-accent); cursor: pointer; }
.tron-pip-player [data-pip="volume"] { flex: 0 1 64px; }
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
.tron-pip-player button[data-pip="shuffle"][aria-pressed="true"] {
  background: rgba(var(--grid-rgb, 112,232,255), .22);
}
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
  scrollbar-width: thin;
}
.tron-pip-lyrics p { margin: 0; padding: 7px; }
.tron-pip-player .tron-pip-lyric {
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
@media (prefers-reduced-motion: no-preference) {
  .tron-pip-player .tron-pip-lyric[aria-current="true"] {
    animation: tron-pip-lyric-enter 320ms ease-out both;
  }
}
@keyframes tron-pip-lyric-enter {
  from {
    opacity: .62;
    transform: translateX(-4px);
    text-shadow: 0 0 12px var(--pip-accent);
  }
  to {
    opacity: 1;
    transform: translateX(0);
    text-shadow: none;
  }
}
.tron-pip-player .tron-pip-lyric[aria-current="true"] {
  border-left-color: var(--pip-accent);
  background: rgba(var(--grid-rgb, 112,232,255), .13);
  color: var(--spice-text, #dcf9ff);
}`;
        const themeTokens = [
            "--spice-main",
            "--spice-card",
            "--spice-text",
            "--spice-subtext",
            "--grid-light",
            "--grid-edge-hi",
            "--grid-rgb",
            "--tron-display",
            "--tron-body",
            "--tron-mono"
        ];
        let view = null;
        let opening = false;

        function syncButton(open) {
            const button = Nt('[data-act="pip"]');
            button.classList.toggle("on", open);
            button.setAttribute("aria-pressed", String(open));
        }

        function close(windowAlreadyClosing = false) {
            if (!view) return;
            const current = view;
            view = null;
            clearInterval(current.timer);
            current.panel.remove();
            current.style.remove();
            syncButton(false);
            if (!windowAlreadyClosing) current.pipWindow?.close();
        }

        function mount(pipWindow) {
            const doc = pipWindow?.document || document;
            const panel = doc.createElement("section");
            panel.className = pipWindow
                ? "tron-pip-player tron-pip-window"
                : "tron-pip-player tron-pip-inline";
            panel.setAttribute("aria-label", "Miniplayer The Grid");
            panel.innerHTML =
                '<header class="tron-pip-header"><span>THE GRID</span>' +
                Dt(
                    'data-pip="lyrics" aria-pressed="false" aria-controls="tron-pip-lyrics"',
                    Rt.lyrics,
                    "Letras"
                ) +
                Dt('data-pip="close"', "×", "Fechar miniplayer") +
                "</header>" +
                '<div class="tron-pip-visual"><div class="tron-pip-disc">' +
                renderIdentityDisc("pip") +
                '<img class="tron-pip-art" alt="" hidden></div></div>' +
                '<div id="tron-pip-lyrics" class="tron-pip-lyrics" role="region" aria-label="Letra da faixa" tabindex="0" hidden></div>' +
                '<div class="tron-pip-details"><strong><a class="tron-playback-link"></a></strong><span></span></div>' +
                '<div class="tron-pip-progress"><span data-pip="elapsed">0:00</span>' +
                '<input type="range" data-pip="seek" aria-label="Posição da faixa" min="0" max="0" value="0">' +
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
                '<input type="range" data-pip="volume" aria-label="Volume" min="0" max="1" step=".01" value="0"></div>';
            const style = doc.createElement("style");
            const fontImport =
                '@import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;600;700&display=swap");\n';
            style.textContent = pipWindow ? fontImport + identityDiscStyles + styles : styles;
            doc.head.append(style);
            if (pipWindow) {
                doc.title = "The Grid · Miniplayer";
                doc.body.style.margin = "0";
            }
            doc.body.append(panel);
            view = { panel, style, pipWindow };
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
            const seek = find('[data-pip="seek"]');
            const volume = find('[data-pip="volume"]');
            const elapsed = find('[data-pip="elapsed"]');
            const duration = find('[data-pip="duration"]');
            const setText = (element, text) => {
                if (element.textContent !== text) element.textContent = text;
            };
            let scheme = null,
                coverUrl,
                playing,
                muted,
                seeking = false;

            const lyricsButton = find('[data-pip="lyrics"]');
            const lyrics = find(".tron-pip-lyrics");
            let lyricsOpen = false,
                lyricsUri = null,
                lyricsRequest = 0,
                lyricData = null,
                activeLyric = -1;

            function showLyricStatus(message) {
                const status = doc.createElement("p");
                status.setAttribute("role", "status");
                status.textContent = message;
                lyrics.replaceChildren(status);
            }

            function highlightLyric(progress, smooth = true) {
                if (!lyricData?.synced) return;
                const next = lastStartedIndex(lyricData.lines, progress);
                if (next === activeLyric) return;
                lyrics.children[activeLyric]?.removeAttribute("aria-current");
                activeLyric = next;
                const line = lyrics.children[next];
                if (!line) return;
                line.setAttribute("aria-current", "true");
                lyrics.scrollTo({
                    top:
                        line.offsetTop -
                        (lyrics.clientHeight - line.offsetHeight) / 2,
                    behavior: smooth && !H.matches ? "smooth" : "instant"
                });
            }

            async function updatePipLyrics(uri) {
                lyricsUri = uri;
                const request = ++lyricsRequest;
                lyricData = null;
                activeLyric = -1;
                showLyricStatus(
                    uri
                        ? "Carregando letra…"
                        : "Reproduza uma faixa para ver a letra."
                );
                if (!uri) return;
                try {
                    const data = await getTrackLyrics(uri);
                    if (
                        !lyricsOpen ||
                        !panel.isConnected ||
                        request !== lyricsRequest
                    )
                        return;
                    if (!data) {
                        showLyricStatus(
                            "O Spotify não tem a letra desta faixa."
                        );
                        return;
                    }
                    lyricData = data;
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
                        showLyricStatus("Não foi possível carregar a letra.");
                    }
                }
            }

            function toggleLyrics() {
                lyricsOpen = !lyricsOpen;
                lyricsRequest++;
                lyricsUri = null;
                lyricData = null;
                lyricsButton.setAttribute("aria-pressed", String(lyricsOpen));
                panel.classList.toggle("tron-pip-lyrics-mode", lyricsOpen);
                lyrics.hidden = !lyricsOpen;
                refresh();
            }

            lyrics.addEventListener("click", (event) => {
                const row = event.target.closest("[data-lyric-index]");
                const line = row && lyricData?.lines[row.dataset.lyricIndex];
                if (lyricData?.synced && line) ne().seek?.(line.start);
            });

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
                const position = Number(player.getProgress?.()) || 0;
                if (lyricsOpen) {
                    const uri = item?.uri || metadata.uri || "";
                    if (uri !== lyricsUri) updatePipLyrics(uri);
                    highlightLyric(position);
                }
                const length = Number(player.getDuration?.()) || 0;
                seek.max = String(length);
                seek.disabled = !length;
                if (!seeking) {
                    seek.value = String(position);
                    setText(elapsed, Kt(position));
                }
                setText(duration, Kt(length));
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

            panel.addEventListener("click", openPlaybackLink);
            panel.addEventListener("click", (event) => {
                const action = event.target.closest("button")?.dataset.pip;
                if (action === "close") close();
                else if (action === "lyrics") toggleLyrics();
                else if (
                    ["mute", "shuffle", "prev", "play", "next"].includes(action)
                )
                    ae[action]();
            });
            panel.addEventListener("keydown", (event) => {
                if (event.key === "Escape") {
                    event.preventDefault();
                    close();
                }
            });
            seek.addEventListener("input", () => {
                seeking = true;
                setText(elapsed, Kt(seek.value));
            });
            seek.addEventListener("change", () => {
                ne().seek?.(Number(seek.value));
                seeking = false;
            });
            for (const event of ["blur", "pointercancel"]) {
                seek.addEventListener(event, () => {
                    seeking = false;
                });
            }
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
            view.timer = setInterval(refresh, 250);
            refresh();
        }

        async function toggle() {
            if (view) {
                close();
                return;
            }
            if (opening) return;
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

        const nativeSelector = NATIVE.pip.join(", ");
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
                toggle();
            },
            true
        );
        n.push(close);
        return { toggle };
    }

    const pictureInPicture = createPictureInPicture();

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

        function updateText(element, text) {
            if (element.textContent !== text) element.textContent = text;
        }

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
        dt();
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
            x(st, 0.72 + 0.28 * S.beat);
            x(lt, 0.82 + 0.18 * S.bar);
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
            dt();
            document.body.classList.add("tron-js");
        } else {
            document.body.classList.remove("tron-js");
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
        nt?.remove();
        at?.disconnect();
        document.querySelectorAll(".tron-runner").forEach((t) => t.remove());
        a(".Root__top-container")?.style.removeProperty("grid-template-rows");
        document.body.classList.remove(
            "tron-js",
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
        const discStyles = document.createElement("style");
        discStyles.textContent = identityDiscStyles;
        document.head.append(discStyles);
        n.push(() => discStyles.remove());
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
            dt();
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
