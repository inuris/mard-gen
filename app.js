(function () {
  "use strict";

  // Comprehensive MARD fuse bead dataset (Series A, B, C, D, E, F, G, H, M)
  const MARD_RAW = [
    // A Series (Yellows & Light Oranges)
    ["A01", "A", "Cream Yellow", "#FAF5CD"],
    ["A02", "A", "Pale Lemon", "#FCF6B1"],
    ["A03", "A", "Light Yellow", "#FFF275"],
    ["A04", "A", "Bright Yellow", "#FFE600"],
    ["A05", "A", "Sunflower Yellow", "#FFD000"],
    ["A06", "A", "Golden Yellow", "#FFB600"],
    ["A07", "A", "Tangerine", "#FF8C00"],
    ["A08", "A", "Mustard Yellow", "#E5B80B"],
    ["A09", "A", "Apricot Orange", "#FF9E44"],
    ["A10", "A", "Bright Orange", "#FF771C"],
    ["A11", "A", "Warm Apricot", "#FFCC70"],
    ["A12", "A", "Peach Orange", "#FFA87A"],
    ["A13", "A", "Marigold", "#FFCE38"],
    ["A14", "A", "Deep Orange", "#F47B20"],
    ["A15", "A", "Pastel Canary", "#FFF799"],
    ["A16", "A", "Vanilla Cream", "#FFF4B8"],
    ["A17", "A", "Butter Yellow", "#FDE073"],
    ["A18", "A", "Honey Gold", "#F7B955"],
    ["A19", "A", "Salmon Orange", "#F28D6B"],
    ["A20", "A", "Ochre Yellow", "#E5C158"],
    ["A21", "A", "Wheat", "#F3E19C"],
    ["A22", "A", "Chartreuse Yellow", "#E3E85A"],
    ["A23", "A", "Sandstone Yellow", "#E8D49E"],
    ["A24", "A", "Soft Flax", "#EFEAA8"],
    ["A25", "A", "Cantaloupe", "#F5C26B"],
    ["A26", "A", "Amber Gold", "#E09F1F"],

    // B Series (Greens)
    ["B01", "B", "Yellow Green", "#DFF280"],
    ["B02", "B", "Lime Green", "#9CE22C"],
    ["B03", "B", "Grass Green", "#7ED357"],
    ["B04", "B", "Leaf Green", "#47B848"],
    ["B05", "B", "Emerald Green", "#2EA149"],
    ["B06", "B", "Mint Emerald", "#48C78E"],
    ["B07", "B", "Teal Green", "#1D9A78"],
    ["B08", "B", "Deep Forest", "#0E7C54"],
    ["B09", "B", "Dark Pine", "#1A4D38"],
    ["B10", "B", "Aqua Mint", "#8EE0BE"],
    ["B11", "B", "Olive Green", "#5E7524"],
    ["B12", "B", "Pine Green", "#1C6944"],
    ["B13", "B", "Spring Bud", "#C5E86C"],
    ["B14", "B", "Apple Green", "#A8D84E"],
    ["B15", "B", "Hunter Green", "#235D3A"],
    ["B16", "B", "Pastel Green", "#B5E6A2"],
    ["B17", "B", "Moss Green", "#779E3D"],
    ["B18", "B", "Fresh Leaf", "#9BD13E"],
    ["B19", "B", "Jade Green", "#25967B"],
    ["B20", "B", "Light Mint", "#A4E0C8"],
    ["B21", "B", "Dark Teal", "#176B5C"],
    ["B22", "B", "Midnight Green", "#104B3E"],
    ["B23", "B", "Deep Olive", "#36491E"],
    ["B24", "B", "Pale Lime", "#E4F5B8"],
    ["B25", "B", "Sage Teal", "#4D8A6E"],
    ["B26", "B", "Army Olive", "#8B9A3B"],
    ["B27", "B", "Soft Pistachio", "#C8E29D"],
    ["B28", "B", "Seafoam", "#80D4BA"],
    ["B29", "B", "Pear Green", "#B4CC48"],
    ["B30", "B", "Ice Mint", "#D4EBD0"],
    ["B31", "B", "Celadon", "#9EC496"],
    ["B32", "B", "Muted Fern", "#799E72"],

    // C Series (Blues & Cyans)
    ["C01", "C", "Ice Blue", "#D9F3F9"],
    ["C02", "C", "Baby Blue", "#9EE2F5"],
    ["C03", "C", "Sky Blue", "#67C7EE"],
    ["C04", "C", "Cerulean", "#2EA7E0"],
    ["C05", "C", "Cobalt Blue", "#0B7DC2"],
    ["C06", "C", "Royal Blue", "#1B65B8"],
    ["C07", "C", "Deep Royal", "#1D449B"],
    ["C08", "C", "Navy Blue", "#162C6E"],
    ["C09", "C", "Indigo Blue", "#4758A8"],
    ["C10", "C", "Turquoise Blue", "#42B6D6"],
    ["C11", "C", "Cyan Teal", "#1498AE"],
    ["C12", "C", "Midnight Navy", "#1E314D"],
    ["C13", "C", "Powder Blue", "#A6D5F7"],
    ["C14", "C", "Mist Blue", "#D2ECFA"],
    ["C15", "C", "Aqua Cyan", "#25B5C7"],
    ["C16", "C", "Ocean Blue", "#0D5E8A"],
    ["C17", "C", "Bright Cyan", "#5AD2E6"],
    ["C18", "C", "Prussian Blue", "#233B5D"],
    ["C19", "C", "Steel Cyan", "#27799E"],
    ["C20", "C", "Denim Blue", "#1E5C8B"],
    ["C21", "C", "Cloud Blue", "#C2DEF5"],
    ["C22", "C", "Slate Sky", "#73A2C6"],
    ["C23", "C", "Light Cornflower", "#8CC3E8"],
    ["C24", "C", "Cornflower", "#5889C7"],
    ["C25", "C", "Pale Aqua", "#A8E4EB"],
    ["C26", "C", "Clear Blue", "#3C8EC4"],
    ["C27", "C", "Periwinkle Mist", "#BFD8EC"],
    ["C28", "C", "Soft Periwinkle", "#9BBCE0"],
    ["C29", "C", "Dark Indigo", "#2A3E75"],

    // D Series (Purples & Violets)
    ["D01", "D", "Lavender", "#C8BFE7"],
    ["D02", "D", "Medium Lavender", "#9E8AD1"],
    ["D03", "D", "Royal Purple", "#6949A6"],
    ["D04", "D", "Deep Plum", "#3D246C"],
    ["D05", "D", "Orchid Purple", "#A44B9E"],
    ["D06", "D", "Violet", "#8B429E"],
    ["D07", "D", "Grape Purple", "#672C82"],
    ["D08", "D", "Pale Lilac", "#E2D4F0"],
    ["D09", "D", "Soft Violet", "#B89EE0"],
    ["D10", "D", "Eggplant", "#442359"],
    ["D11", "D", "Wisteria", "#AE9CD9"],
    ["D12", "D", "Mauve Orchid", "#B668B8"],
    ["D13", "D", "Magenta Violet", "#9E3E96"],
    ["D14", "D", "Mulberry", "#7A2B7E"],
    ["D15", "D", "Dark Violet", "#4E2A78"],
    ["D16", "D", "Iris Mist", "#DED6F2"],
    ["D17", "D", "Periwinkle Purple", "#B4B0E3"],
    ["D18", "D", "Amethyst", "#9C57A8"],
    ["D19", "D", "Pinkish Lilac", "#CE93D8"],
    ["D20", "D", "Bright Plum", "#8E3A96"],
    ["D21", "D", "Rich Purple", "#7B247C"],
    ["D22", "D", "Dusky Purple", "#5B387A"],
    ["D23", "D", "Snow Lavender", "#EAE4F7"],
    ["D24", "D", "Blue Violet", "#7D6BB8"],
    ["D25", "D", "Deep Blue Violet", "#493887"],
    ["D26", "D", "Pastel Orchid", "#C4B3E6"],

    // E Series (Pinks & Corals)
    ["E01", "E", "Blush Pink", "#FCD9D6"],
    ["E02", "E", "Sakura Pink", "#F9B5CD"],
    ["E03", "E", "Bubblegum Pink", "#F589B5"],
    ["E04", "E", "Rose Pink", "#E85493"],
    ["E05", "E", "Hot Pink", "#E63E88"],
    ["E06", "E", "Magenta Rose", "#D4236C"],
    ["E07", "E", "Deep Berry", "#9E1B54"],
    ["E08", "E", "Baby Pink", "#FAD1E0"],
    ["E09", "E", "Orchid Pink", "#E87AB3"],
    ["E10", "E", "Raspberry", "#C7387A"],
    ["E11", "E", "Peach Pink", "#F7C4B8"],
    ["E12", "E", "Carnation Pink", "#F59AB8"],
    ["E13", "E", "Crimson Rose", "#B8256A"],
    ["E14", "E", "Shell Pink", "#F9C9B6"],
    ["E15", "E", "Soft Coral Pink", "#F5B7B1"],
    ["E16", "E", "Pale Rose", "#FDE8E9"],
    ["E17", "E", "Pastel Pink", "#F7C6DC"],
    ["E18", "E", "Sweet Pink", "#F29EC2"],
    ["E19", "E", "Lotus Pink", "#E68AB8"],
    ["E20", "E", "Dusty Rose", "#D988A1"],
    ["E21", "E", "Muted Berry", "#B86B7E"],
    ["E22", "E", "Plum Rose", "#9E4F68"],
    ["E23", "E", "Dark Mauve", "#823B52"],
    ["E24", "E", "Lilac Pink", "#E3A6C4"],

    // F Series (Reds, Rusts & Deep Oranges)
    ["F01", "F", "Coral Red", "#F26D5B"],
    ["F02", "F", "Vermilion", "#E63B2E"],
    ["F03", "F", "Bright Red", "#D42424"],
    ["F04", "F", "Crimson", "#C91F28"],
    ["F05", "F", "Scarlet Red", "#B51922"],
    ["F06", "F", "Rust Red", "#8F2D22"],
    ["F07", "F", "Maroon", "#6E191E"],
    ["F08", "F", "Dark Wine", "#4D1418"],
    ["F09", "F", "Watermelon Red", "#D65A6D"],
    ["F10", "F", "Terracotta Brown", "#7A341C"],
    ["F11", "F", "Dark Mahogany", "#542114"],
    ["F12", "F", "Strawberry Red", "#E04848"],
    ["F13", "F", "Flame Red", "#D64527"],
    ["F14", "F", "Soft Salmon", "#F08A7E"],
    ["F15", "F", "China Red", "#C4252B"],
    ["F16", "F", "Light Coral", "#F5A69B"],
    ["F17", "F", "Terracotta Peach", "#E57A64"],
    ["F18", "F", "Burnt Orange", "#C85A32"],
    ["F19", "F", "Brick Red", "#A63A3A"],
    ["F20", "F", "Rosewood", "#B85D5A"],
    ["F21", "F", "Begonia Pink", "#E88A96"],
    ["F22", "F", "Carmine Rose", "#D46A7E"],
    ["F23", "F", "Poppy Red", "#D94E4E"],
    ["F24", "F", "Hibiscus Red", "#C44D56"],
    ["F25", "F", "Ruby Red", "#B83535"],

    // G Series (Browns, Skin Tones & Beiges)
    ["G01", "G", "Fair Skin", "#FBE5D6"],
    ["G02", "G", "Light Peach Skin", "#F7D1BA"],
    ["G03", "G", "Natural Skin", "#F0BC9C"],
    ["G04", "G", "Warm Tan", "#E3A27B"],
    ["G05", "G", "Caramel", "#D48857"],
    ["G06", "G", "Cinnamon", "#B86B35"],
    ["G07", "G", "Chestnut Brown", "#824926"],
    ["G08", "G", "Dark Coffee", "#4F2B17"],
    ["G09", "G", "Burlywood", "#DEB887"],
    ["G10", "G", "Golden Brown", "#B57C3E"],
    ["G11", "G", "Khaki Tan", "#C9A46B"],
    ["G12", "G", "Bronze", "#A87E46"],
    ["G13", "G", "Saddle Brown", "#9E5E36"],
    ["G14", "G", "Roast Coffee", "#6E4730"],
    ["G15", "G", "Ivory Cream", "#F5EEDB"],
    ["G16", "G", "Oatmeal", "#EAD7C3"],
    ["G17", "G", "Dark Cocoa", "#63483A"],
    ["G18", "G", "Rosy Skin", "#F5D6C1"],
    ["G19", "G", "Amber Tan", "#D68D54"],
    ["G20", "G", "Reddish Brown", "#8C4A27"],
    ["G21", "G", "Hazel Brown", "#A66844"],

    // H Series (Whites, Greys & Blacks)
    ["H01", "H", "Pure White", "#FFFFFF"],
    ["H02", "H", "Snow White", "#F7F7F7"],
    ["H03", "H", "Light Silver", "#DCDCDC"],
    ["H04", "H", "Silver Grey", "#B8B8B8"],
    ["H05", "H", "Medium Grey", "#888888"],
    ["H06", "H", "Charcoal Grey", "#555555"],
    ["H07", "H", "Pure Black", "#181818"],
    ["H08", "H", "Pinkish Grey", "#E8D8DE"],
    ["H09", "H", "Warm Light Grey", "#E3E1DC"],
    ["H10", "H", "Cool Light Grey", "#D4D3D8"],
    ["H11", "H", "Pewter Grey", "#B5B5BA"],
    ["H12", "H", "Milk White", "#F5EFE6"],
    ["H13", "H", "Warm Cream Grey", "#E8DFC8"],
    ["H14", "H", "Blue Grey", "#9DA5AB"],
    ["H15", "H", "Slate Grey", "#7A8288"],
    ["H16", "H", "Off Black", "#333333"],
    ["H17", "H", "Pearl White", "#F0EDE8"],
    ["H18", "H", "Soft Ivory", "#FAF6EE"],
    ["H19", "H", "Alabaster", "#EDE7DC"],
    ["H20", "H", "Sage Grey", "#8E9694"],
    ["H21", "H", "Rice White", "#FAF8F2"],
    ["H22", "H", "Lilac Grey", "#C8C4CE"],
    ["H23", "H", "Taupe Grey", "#8A857C"],

    // M Series (Muted / Morandi Earthy Tones)
    ["M01", "M", "Morandi Sage", "#C8D1C4"],
    ["M02", "M", "Muted Moss", "#96A692"],
    ["M03", "M", "Slate Pine", "#6E7D73"],
    ["M04", "M", "Warm Greige", "#D9CBB8"],
    ["M05", "M", "Muted Sand", "#C2B59B"],
    ["M06", "M", "Earthy Khaki", "#B59E7A"],
    ["M07", "M", "Warm Taupe", "#B0A49E"],
    ["M08", "M", "Dusty Mauve", "#9E827E"],
    ["M09", "M", "Muted Mocha", "#9C846C"],
    ["M10", "M", "Muted Plum", "#A68E9E"],
    ["M11", "M", "Dusky Violet", "#8A7385"],
    ["M12", "M", "Muted Cocoa", "#6E5652"],
    ["M13", "M", "Muted Terracotta", "#C48F7A"],
    ["M14", "M", "Dusty Brick", "#B37466"],
    ["M15", "M", "Morandi Slate", "#7A868E"]
  ];

  // Color Conversion & CIELAB / CIEDE2000 Math
  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function relativeLuminance(r, g, b) {
    const srgb = [r / 255, g / 255, b / 255].map(function (c) {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
  }

  function rgbToLab(r, g, b) {
    let lr = r / 255;
    let lg = g / 255;
    let lb = b / 255;

    lr = lr > 0.04045 ? Math.pow((lr + 0.055) / 1.055, 2.4) : lr / 12.92;
    lg = lg > 0.04045 ? Math.pow((lg + 0.055) / 1.055, 2.4) : lg / 12.92;
    lb = lb > 0.04045 ? Math.pow((lb + 0.055) / 1.055, 2.4) : lb / 12.92;

    const x = (lr * 0.4124564 + lg * 0.3575761 + lb * 0.1804375) * 100;
    const y = (lr * 0.2126729 + lg * 0.7151522 + lb * 0.0721750) * 100;
    const z = (lr * 0.0193339 + lg * 0.1191920 + lb * 0.9503041) * 100;

    // D65 reference white
    let fx = x / 95.047;
    let fy = y / 100.000;
    let fz = z / 108.883;

    const eps = 0.008856;
    const kappa = 903.3;

    fx = fx > eps ? Math.cbrt(fx) : (kappa * fx + 16) / 116;
    fy = fy > eps ? Math.cbrt(fy) : (kappa * fy + 16) / 116;
    fz = fz > eps ? Math.cbrt(fz) : (kappa * fz + 16) / 116;

    return {
      L: 116 * fy - 16,
      a: 500 * (fx - fy),
      b: 200 * (fy - fz)
    };
  }

  // Perceptual CIEDE2000 color difference
  function ciede2000(lab1, lab2) {
    const deg2rad = Math.PI / 180;
    const rad2deg = 180 / Math.PI;

    const C1 = Math.sqrt(lab1.a * lab1.a + lab1.b * lab1.b);
    const C2 = Math.sqrt(lab2.a * lab2.a + lab2.b * lab2.b);
    const Cbar = (C1 + C2) / 2;

    const Cbar7 = Math.pow(Cbar, 7);
    const G = 0.5 * (1 - Math.sqrt(Cbar7 / (Cbar7 + 6103515625))); // 25^7

    const a1p = (1 + G) * lab1.a;
    const a2p = (1 + G) * lab2.a;

    const C1p = Math.sqrt(a1p * a1p + lab1.b * lab1.b);
    const C2p = Math.sqrt(a2p * a2p + lab2.b * lab2.b);

    let h1p = (Math.atan2(lab1.b, a1p) * rad2deg + 360) % 360;
    let h2p = (Math.atan2(lab2.b, a2p) * rad2deg + 360) % 360;
    if (C1p === 0) h1p = 0;
    if (C2p === 0) h2p = 0;

    const dLp = lab2.L - lab1.L;
    const dCp = C2p - C1p;

    let dhp = 0;
    if (C1p * C2p !== 0) {
      if (Math.abs(h2p - h1p) <= 180) {
        dhp = h2p - h1p;
      } else if (h2p - h1p > 180) {
        dhp = h2p - h1p - 360;
      } else {
        dhp = h2p - h1p + 360;
      }
    }

    const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp / 2) * deg2rad);

    const Lbarp = (lab1.L + lab2.L) / 2;
    const Cbarp = (C1p + C2p) / 2;

    let hbarp = h1p + h2p;
    if (C1p * C2p !== 0) {
      if (Math.abs(h1p - h2p) <= 180) {
        hbarp = (h1p + h2p) / 2;
      } else if (h1p + h2p < 360) {
        hbarp = (h1p + h2p + 360) / 2;
      } else {
        hbarp = (h1p + h2p - 360) / 2;
      }
    }

    const T =
      1 -
      0.17 * Math.cos((hbarp - 30) * deg2rad) +
      0.24 * Math.cos((2 * hbarp) * deg2rad) +
      0.32 * Math.cos((3 * hbarp + 6) * deg2rad) -
      0.20 * Math.cos((4 * hbarp - 63) * deg2rad);

    const dTheta = 30 * Math.exp(-Math.pow((hbarp - 275) / 25, 2));
    const Cbarp7 = Math.pow(Cbarp, 7);
    const RC = 2 * Math.sqrt(Cbarp7 / (Cbarp7 + 6103515625));

    const Lbarp50sq = Math.pow(Lbarp - 50, 2);
    const SL = 1 + (0.015 * Lbarp50sq) / Math.sqrt(20 + Lbarp50sq);
    const SC = 1 + 0.045 * Cbarp;
    const SH = 1 + 0.015 * Cbarp * T;
    const RT = -Math.sin((2 * dTheta) * deg2rad) * RC;

    const termL = dLp / SL;
    const termC = dCp / SC;
    const termH = dHp / SH;

    return Math.sqrt(
      termL * termL + termC * termC + termH * termH + RT * termC * termH
    );
  }

  const MARD_PALETTE = MARD_RAW.map(function (item) {
    const rgb = hexToRgb(item[3]);
    return {
      code: item[0],
      series: item[1],
      name: item[2],
      hex: item[3].toUpperCase(),
      rgb: rgb,
      lab: rgbToLab(rgb.r, rgb.g, rgb.b),
      luminance: relativeLuminance(rgb.r, rgb.g, rgb.b)
    };
  });

  const MARD_BY_CODE = new Map();
  MARD_PALETTE.forEach(function (entry) {
    MARD_BY_CODE.set(entry.code, entry);
  });

  const nearestCache = new Map();
  function findNearestMardCode(r, g, b) {
    const key = ((r >> 1) << 14) | ((g >> 1) << 7) | (b >> 1);
    const cached = nearestCache.get(key);
    if (cached) return cached;

    const lab = rgbToLab(r, g, b);
    let bestCode = MARD_PALETTE[0].code;
    let bestDist = Infinity;

    for (let i = 0; i < MARD_PALETTE.length; i++) {
      const d = ciede2000(lab, MARD_PALETTE[i].lab);
      if (d < bestDist) {
        bestDist = d;
        bestCode = MARD_PALETTE[i].code;
      }
    }
    nearestCache.set(key, bestCode);
    return bestCode;
  }

  // Application State
  const state = {
    sourceImage: null,
    aspectRatio: 34 / 48,
    cols: 34,
    rows: 48,
    lockAspect: true,
    contrast: 0,
    saturation: 0,
    brightness: 0,
    ignoreBg: false,
    bgMode: "corner",
    bgCustomColor: "#FFFFFF",
    bgTolerance: 14,
    maxColors: 0,
    guideInterval: 5,
    grid: [], // 2D array [row][col] -> MARD code string or null
    undoStack: [],
    zoom: 1.0,
    activeTool: "paint", // "paint" | "eyedropper" | "erase"
    selectedBrushCode: "H07",
    highlightedCode: null,
    seriesFilter: "ALL",
    paletteSearch: "",
    hoverCell: null,
    isDrawing: false,
    layoutMetrics: null,
    canvasBomHitboxes: []
  };

  // DOM References
  const dom = {
    statusSummary: document.getElementById("statusSummary"),
    zoomOutBtn: document.getElementById("zoomOutBtn"),
    zoomResetBtn: document.getElementById("zoomResetBtn"),
    zoomInBtn: document.getElementById("zoomInBtn"),
    zoomFitBtn: document.getElementById("zoomFitBtn"),
    exportPngBtn: document.getElementById("exportPngBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    dropZone: document.getElementById("dropZone"),
    fileInput: document.getElementById("fileInput"),
    loadSampleBtn: document.getElementById("loadSampleBtn"),
    lockAspect: document.getElementById("lockAspect"),
    gridWidth: document.getElementById("gridWidth"),
    gridHeight: document.getElementById("gridHeight"),
    resetAdjBtn: document.getElementById("resetAdjBtn"),
    contrastSlider: document.getElementById("contrastSlider"),
    contrastVal: document.getElementById("contrastVal"),
    saturationSlider: document.getElementById("saturationSlider"),
    saturationVal: document.getElementById("saturationVal"),
    brightnessSlider: document.getElementById("brightnessSlider"),
    brightnessVal: document.getElementById("brightnessVal"),
    ignoreBg: document.getElementById("ignoreBg"),
    bgMode: document.getElementById("bgMode"),
    bgCustomColor: document.getElementById("bgCustomColor"),
    bgTolSlider: document.getElementById("bgTolSlider"),
    bgTolVal: document.getElementById("bgTolVal"),
    maxColors: document.getElementById("maxColors"),
    guideInterval: document.getElementById("guideInterval"),
    undoBtn: document.getElementById("undoBtn"),
    activeBrushSwatch: document.getElementById("activeBrushSwatch"),
    activeBrushCode: document.getElementById("activeBrushCode"),
    activeBrushHex: document.getElementById("activeBrushHex"),
    activeBrushName: document.getElementById("activeBrushName"),
    seriesTabs: document.getElementById("seriesTabs"),
    paletteSearch: document.getElementById("paletteSearch"),
    paletteGrid: document.getElementById("paletteGrid"),
    bomStrip: document.getElementById("bomStrip"),
    canvasViewport: document.getElementById("canvasViewport"),
    patternCanvas: document.getElementById("patternCanvas"),
    hoverTooltip: document.getElementById("hoverTooltip")
  };

  function clampByte(v) {
    return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
  }

  function applyColorAdjustments(r, g, b, brightness, contrast, saturation) {
    // Brightness (-100 to 100 -> -128 to 128)
    const bOffset = (brightness / 100) * 128;
    r += bOffset;
    g += bOffset;
    b += bOffset;

    // Contrast (-100 to 100)
    const cVal = (contrast / 100) * 255;
    const factor = (259 * (cVal + 255)) / (255 * (259 - cVal));
    r = factor * (r - 128) + 128;
    g = factor * (g - 128) + 128;
    b = factor * (b - 128) + 128;

    // Saturation (-100 to 100)
    const satMult = 1 + saturation / 100;
    const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    r = gray + (r - gray) * satMult;
    g = gray + (g - gray) * satMult;
    b = gray + (b - gray) * satMult;

    return {
      r: clampByte(r),
      g: clampByte(g),
      b: clampByte(b)
    };
  }

  // Multi-step downsampling for crisp pixel averaging
  function sampleImagePixels(img, targetW, targetH) {
    let srcW = img.naturalWidth || img.width;
    let srcH = img.naturalHeight || img.height;

    let currentCanvas = document.createElement("canvas");
    currentCanvas.width = srcW;
    currentCanvas.height = srcH;
    let currentCtx = currentCanvas.getContext("2d");
    currentCtx.imageSmoothingEnabled = true;
    currentCtx.imageSmoothingQuality = "high";
    currentCtx.drawImage(img, 0, 0, srcW, srcH);

    while (srcW * 0.5 > targetW && srcH * 0.5 > targetH) {
      const nextW = Math.max(targetW, Math.floor(srcW * 0.5));
      const nextH = Math.max(targetH, Math.floor(srcH * 0.5));
      const nextCanvas = document.createElement("canvas");
      nextCanvas.width = nextW;
      nextCanvas.height = nextH;
      const nextCtx = nextCanvas.getContext("2d");
      nextCtx.imageSmoothingEnabled = true;
      nextCtx.imageSmoothingQuality = "high";
      nextCtx.drawImage(currentCanvas, 0, 0, srcW, srcH, 0, 0, nextW, nextH);
      currentCanvas = nextCanvas;
      srcW = nextW;
      srcH = nextH;
    }

    const outCanvas = document.createElement("canvas");
    outCanvas.width = targetW;
    outCanvas.height = targetH;
    const outCtx = outCanvas.getContext("2d");
    outCtx.imageSmoothingEnabled = true;
    outCtx.imageSmoothingQuality = "high";
    outCtx.drawImage(currentCanvas, 0, 0, srcW, srcH, 0, 0, targetW, targetH);

    return outCtx.getImageData(0, 0, targetW, targetH).data;
  }

  function createEmptyGrid(rows, cols) {
    const g = new Array(rows);
    for (let r = 0; r < rows; r++) {
      g[r] = new Array(cols).fill(null);
    }
    return g;
  }

  function cloneGrid(grid) {
    return grid.map(function (row) {
      return row.slice();
    });
  }

  function pushUndo() {
    state.undoStack.push(cloneGrid(state.grid));
    if (state.undoStack.length > 40) {
      state.undoStack.shift();
    }
    dom.undoBtn.disabled = state.undoStack.length === 0;
  }

  function undoEdit() {
    if (state.undoStack.length === 0) return;
    state.grid = state.undoStack.pop();
    dom.undoBtn.disabled = state.undoStack.length === 0;
    refreshAllViews();
  }

  function processImageToGrid() {
    const cols = state.cols;
    const rows = state.rows;

    if (!state.sourceImage) {
      state.grid = createEmptyGrid(rows, cols);
      state.undoStack = [];
      dom.undoBtn.disabled = true;
      refreshAllViews();
      return;
    }

    const rawData = sampleImagePixels(state.sourceImage, cols, rows);
    const adjustedPixels = new Array(rows * cols);

    for (let i = 0; i < rows * cols; i++) {
      const idx = i * 4;
      const a = rawData[idx + 3];
      if (a < 128) {
        adjustedPixels[i] = null;
      } else {
        adjustedPixels[i] = applyColorAdjustments(
          rawData[idx],
          rawData[idx + 1],
          rawData[idx + 2],
          state.brightness,
          state.contrast,
          state.saturation
        );
      }
    }

    let bgLab = null;
    if (state.ignoreBg) {
      let bgRgb = { r: 255, g: 255, b: 255 };
      if (state.bgMode === "corner") {
        // Sample top-left non-transparent pixel, fallback to white
        const c0 = adjustedPixels[0];
        if (c0) {
          bgRgb = c0;
        }
      } else if (state.bgMode === "custom") {
        bgRgb = hexToRgb(state.bgCustomColor);
      }
      bgLab = rgbToLab(bgRgb.r, bgRgb.g, bgRgb.b);
    }

    const newGrid = createEmptyGrid(rows, cols);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = adjustedPixels[r * cols + c];
        if (!px) {
          newGrid[r][c] = null;
          continue;
        }
        if (state.ignoreBg && bgLab) {
          const pxLab = rgbToLab(px.r, px.g, px.b);
          if (ciede2000(pxLab, bgLab) <= state.bgTolerance) {
            newGrid[r][c] = null;
            continue;
          }
        }
        newGrid[r][c] = findNearestMardCode(px.r, px.g, px.b);
      }
    }

    // Color reduction: merge lowest-count colors into nearest active MARD code
    if (state.maxColors > 0) {
      const counts = new Map();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const code = newGrid[r][c];
          if (code) {
            counts.set(code, (counts.get(code) || 0) + 1);
          }
        }
      }

      while (counts.size > state.maxColors) {
        let minCode = null;
        let minCount = Infinity;
        counts.forEach(function (cnt, code) {
          if (cnt < minCount || (cnt === minCount && code > minCode)) {
            minCount = cnt;
            minCode = code;
          }
        });

        const minEntry = MARD_BY_CODE.get(minCode);
        let nearestActive = null;
        let nearestDist = Infinity;

        counts.forEach(function (_cnt, otherCode) {
          if (otherCode === minCode) return;
          const d = ciede2000(minEntry.lab, MARD_BY_CODE.get(otherCode).lab);
          if (d < nearestDist) {
            nearestDist = d;
            nearestActive = otherCode;
          }
        });

        if (!nearestActive) break;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (newGrid[r][c] === minCode) {
              newGrid[r][c] = nearestActive;
            }
          }
        }

        counts.set(nearestActive, counts.get(nearestActive) + minCount);
        counts.delete(minCode);
      }
    }

    state.grid = newGrid;
    state.undoStack = [];
    dom.undoBtn.disabled = true;

    if (state.highlightedCode) {
      const stillExists = computeBom().items.some(function (item) {
        return item.code === state.highlightedCode;
      });
      if (!stillExists) {
        state.highlightedCode = null;
      }
    }

    refreshAllViews();
  }

  function computeBom() {
    const counts = new Map();
    let totalBeads = 0;

    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        const code = state.grid[r] ? state.grid[r][c] : null;
        if (code) {
          counts.set(code, (counts.get(code) || 0) + 1);
          totalBeads++;
        }
      }
    }

    const items = [];
    counts.forEach(function (count, code) {
      const entry = MARD_BY_CODE.get(code);
      if (entry) {
        items.push({
          code: code,
          series: entry.series,
          name: entry.name,
          hex: entry.hex,
          luminance: entry.luminance,
          count: count
        });
      }
    });

    items.sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      return a.code.localeCompare(b.code);
    });

    return {
      items: items,
      totalBeads: totalBeads
    };
  }

  // Render full pattern chart + 1-indexed coordinates + bottom BOM legend on Canvas
  function renderPatternCanvas(canvas, cellSize, isExport) {
    const cols = state.cols;
    const rows = state.rows;
    const bom = computeBom();

    const pad = Math.max(14, Math.round(cellSize * 0.65));
    const gutter = Math.max(24, Math.round(cellSize * 1.15));
    const gridW = cols * cellSize;
    const gridH = rows * cellSize;

    const minChartWidth = Math.max(gridW + gutter * 2, 540);
    const extraSide = Math.max(0, Math.floor((minChartWidth - (gridW + gutter * 2)) / 2));

    const gridLeft = pad + extraSide + gutter;
    const gridTop = pad + gutter;

    // Legend layout calculations
    const legendTop = gridTop + gridH + gutter + Math.round(cellSize * 0.45);
    const legendLeft = pad;
    const legendWidth = minChartWidth;
    const legendHeaderH = Math.max(28, Math.round(cellSize * 0.9));

    const itemMinW = Math.max(118, Math.round(cellSize * 3.6));
    const legendCols = Math.max(1, Math.floor(legendWidth / itemMinW));
    const legendColW = legendWidth / legendCols;
    const legendRowH = Math.max(24, Math.round(cellSize * 0.78));
    const legendRows = bom.items.length > 0 ? Math.ceil(bom.items.length / legendCols) : 1;

    const totalCanvasW = pad * 2 + minChartWidth;
    const totalCanvasH = legendTop + legendHeaderH + legendRows * legendRowH + pad;

    const dpr = isExport ? 1 : (window.devicePixelRatio || 1);
    canvas.width = Math.round(totalCanvasW * dpr);
    canvas.height = Math.round(totalCanvasH * dpr);

    if (!isExport) {
      canvas.style.width = totalCanvasW + "px";
      canvas.style.height = totalCanvasH + "px";
    }

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Crisp white canvas background
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, totalCanvasW, totalCanvasH);

    // 1-indexed Axis Coordinates (Top, Bottom, Left, Right)
    const coordFontSize = Math.max(9, Math.min(14, Math.floor(cellSize * 0.36)));
    ctx.font = "600 " + coordFontSize + "px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillStyle = "#3F3F46";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let c = 0; c < cols; c++) {
      const cx = gridLeft + c * cellSize + cellSize / 2;
      const label = String(c + 1);
      ctx.fillText(label, cx, gridTop - gutter / 2);
      ctx.fillText(label, cx, gridTop + gridH + gutter / 2);
    }

    for (let r = 0; r < rows; r++) {
      const cy = gridTop + r * cellSize + cellSize / 2;
      const label = String(r + 1);
      ctx.textAlign = "right";
      ctx.fillText(label, gridLeft - Math.round(gutter * 0.28), cy);
      ctx.textAlign = "left";
      ctx.fillText(label, gridLeft + gridW + Math.round(gutter * 0.28), cy);
    }

    // Draw Bead Cells & Centered MARD Labels
    const codeFontSize = Math.max(7, Math.floor(cellSize * 0.33));
    ctx.font = "700 " + codeFontSize + "px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const activeHighlight = !isExport ? state.highlightedCode : null;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = gridLeft + c * cellSize;
        const y = gridTop + r * cellSize;
        const code = state.grid[r] ? state.grid[r][c] : null;

        if (!code) {
          ctx.fillStyle = "#F5F5F3";
          ctx.fillRect(x, y, cellSize, cellSize);
          // Subtle peg hole dot
          ctx.fillStyle = "#CCCCCC";
          const dotR = Math.max(1, cellSize * 0.06);
          ctx.beginPath();
          ctx.arc(x + cellSize / 2, y + cellSize / 2, dotR, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        const entry = MARD_BY_CODE.get(code);
        ctx.fillStyle = entry.hex;
        ctx.fillRect(x, y, cellSize, cellSize);

        // Automatic black/white label based on background luminance
        ctx.fillStyle = entry.luminance > 0.179 ? "#000000" : "#FFFFFF";
        ctx.fillText(entry.code, x + cellSize / 2, y + cellSize / 2 + 0.5);

        if (activeHighlight && code !== activeHighlight) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.74)";
          ctx.fillRect(x, y, cellSize, cellSize);
        }
      }
    }

    // Subtle cell borders
    ctx.strokeStyle = "#C8C8C4";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let c = 1; c < cols; c++) {
      const x = Math.round(gridLeft + c * cellSize) + 0.5;
      ctx.moveTo(x, gridTop);
      ctx.lineTo(x, gridTop + gridH);
    }
    for (let r = 1; r < rows; r++) {
      const y = Math.round(gridTop + r * cellSize) + 0.5;
      ctx.moveTo(gridLeft, y);
      ctx.lineTo(gridLeft + gridW, y);
    }
    ctx.stroke();

    // Bolder guide lines every 5 or 10 beads
    const step = state.guideInterval;
    for (let c = step; c < cols; c += step) {
      const x = Math.round(gridLeft + c * cellSize) + 0.5;
      const isTen = c % 10 === 0;
      ctx.strokeStyle = isTen ? "#18181B" : "#6E6E6A";
      ctx.lineWidth = isTen ? 2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(x, gridTop);
      ctx.lineTo(x, gridTop + gridH);
      ctx.stroke();
    }
    for (let r = step; r < rows; r += step) {
      const y = Math.round(gridTop + r * cellSize) + 0.5;
      const isTen = r % 10 === 0;
      ctx.strokeStyle = isTen ? "#18181B" : "#6E6E6A";
      ctx.lineWidth = isTen ? 2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(gridLeft, y);
      ctx.lineTo(gridLeft + gridW, y);
      ctx.stroke();
    }

    // Outer Grid Frame
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 2;
    ctx.strokeRect(gridLeft, gridTop, gridW, gridH);

    // Highlight outline on matching beads (interactive view)
    if (activeHighlight) {
      ctx.strokeStyle = "#1D4ED8";
      ctx.lineWidth = 2.5;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (state.grid[r][c] === activeHighlight) {
            ctx.strokeRect(
              gridLeft + c * cellSize + 1,
              gridTop + r * cellSize + 1,
              cellSize - 2,
              cellSize - 2
            );
          }
        }
      }
    }

    // Hover outline (interactive view)
    if (!isExport && state.hoverCell) {
      const hc = state.hoverCell.col;
      const hr = state.hoverCell.row;
      if (hc >= 0 && hc < cols && hr >= 0 && hr < rows) {
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 2;
        ctx.strokeRect(
          gridLeft + hc * cellSize + 1,
          gridTop + hr * cellSize + 1,
          cellSize - 2,
          cellSize - 2
        );
      }
    }

    // Bottom Legend / Bill of Materials
    ctx.strokeStyle = "#18181B";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(legendLeft, legendTop - 6);
    ctx.lineTo(legendLeft + legendWidth, legendTop - 6);
    ctx.stroke();

    const titleFont = Math.max(12, Math.round(cellSize * 0.42));
    ctx.font = "700 " + titleFont + "px -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif";
    ctx.fillStyle = "#18181B";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("BILL OF MATERIALS (MARD)", legendLeft, legendTop + legendHeaderH * 0.42);

    ctx.textAlign = "right";
    ctx.fillText(
      "Total Beads: " + bom.totalBeads + " (" + bom.items.length + " colors)",
      legendLeft + legendWidth,
      legendTop + legendHeaderH * 0.42
    );

    const hitboxes = [];
    const itemFont = Math.max(11, Math.round(cellSize * 0.36));
    const swatchSize = Math.max(14, Math.round(cellSize * 0.48));
    ctx.font = "700 " + itemFont + "px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "left";

    if (bom.items.length === 0) {
      ctx.fillStyle = "#52525B";
      ctx.fillText("No beads placed. Upload an image or paint cells on the grid.", legendLeft, legendTop + legendHeaderH + legendRowH * 0.5);
    } else {
      for (let i = 0; i < bom.items.length; i++) {
        const item = bom.items[i];
        const lCol = i % legendCols;
        const lRow = Math.floor(i / legendCols);
        const ix = legendLeft + lCol * legendColW;
        const iy = legendTop + legendHeaderH + lRow * legendRowH;

        if (!isExport && activeHighlight === item.code) {
          ctx.fillStyle = "#DBEAFE";
          ctx.fillRect(ix, iy + 1, legendColW - 6, legendRowH - 2);
        }

        const sy = iy + Math.round((legendRowH - swatchSize) / 2);
        ctx.fillStyle = item.hex;
        ctx.fillRect(ix + 2, sy, swatchSize, swatchSize);
        ctx.strokeStyle = "#18181B";
        ctx.lineWidth = 1;
        ctx.strokeRect(ix + 2, sy, swatchSize, swatchSize);

        ctx.fillStyle = "#18181B";
        ctx.fillText(
          item.code + " (" + item.count + ")",
          ix + swatchSize + 8,
          iy + legendRowH / 2 + 0.5
        );

        hitboxes.push({
          code: item.code,
          x: ix,
          y: iy,
          w: legendColW,
          h: legendRowH
        });
      }
    }

    if (!isExport) {
      state.layoutMetrics = {
        gridLeft: gridLeft,
        gridTop: gridTop,
        gridW: gridW,
        gridH: gridH,
        cellSize: cellSize,
        cols: cols,
        rows: rows
      };
      state.canvasBomHitboxes = hitboxes;
    }
  }

  function updateBomUI() {
    const bom = computeBom();
    dom.statusSummary.textContent =
      state.cols + "x" + state.rows + " | " + bom.totalBeads + " beads | " + bom.items.length + " colors";

    dom.bomStrip.innerHTML = "";
    const label = document.createElement("span");
    label.className = "bom-strip-label";
    label.textContent = "Legend:";
    dom.bomStrip.appendChild(label);

    if (state.highlightedCode) {
      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.textContent = "Clear Highlight (" + state.highlightedCode + ")";
      clearBtn.className = "btn-accent";
      clearBtn.addEventListener("click", function () {
        state.highlightedCode = null;
        refreshAllViews();
      });
      dom.bomStrip.appendChild(clearBtn);
    }

    if (bom.items.length === 0) {
      const emptyNote = document.createElement("span");
      emptyNote.style.color = "var(--text-muted)";
      emptyNote.style.fontSize = "11px";
      emptyNote.textContent = "No active beads";
      dom.bomStrip.appendChild(emptyNote);
      return;
    }

    bom.items.forEach(function (item) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "bom-chip" + (state.highlightedCode === item.code ? " highlighted" : "");
      chip.title = item.code + " - " + item.name + " (" + item.hex + ") - Click to highlight";

      const box = document.createElement("span");
      box.className = "bom-chip-box";
      box.style.backgroundColor = item.hex;

      const txt = document.createElement("span");
      txt.textContent = item.code + " (" + item.count + ")";

      chip.appendChild(box);
      chip.appendChild(txt);

      chip.addEventListener("click", function () {
        state.highlightedCode = state.highlightedCode === item.code ? null : item.code;
        setActiveBrush(item.code);
        refreshAllViews();
      });

      dom.bomStrip.appendChild(chip);
    });
  }

  function refreshAllViews() {
    const baseCellSize = Math.max(16, Math.round(28 * state.zoom));
    renderPatternCanvas(dom.patternCanvas, baseCellSize, false);
    updateBomUI();
  }

  function setActiveBrush(code) {
    const entry = MARD_BY_CODE.get(code);
    if (!entry) return;
    state.selectedBrushCode = entry.code;
    dom.activeBrushSwatch.style.backgroundColor = entry.hex;
    dom.activeBrushCode.textContent = entry.code;
    dom.activeBrushHex.textContent = entry.hex;
    dom.activeBrushName.textContent = entry.name;
    renderPaletteGrid();
  }

  function setActiveTool(tool) {
    state.activeTool = tool;
    document.querySelectorAll(".tool-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tool") === tool);
    });
  }

  function renderPaletteGrid() {
    const query = state.paletteSearch.trim().toLowerCase();
    const series = state.seriesFilter;

    dom.paletteGrid.innerHTML = "";
    const filtered = MARD_PALETTE.filter(function (entry) {
      if (series !== "ALL" && entry.series !== series) return false;
      if (query) {
        return (
          entry.code.toLowerCase().includes(query) ||
          entry.name.toLowerCase().includes(query)
        );
      }
      return true;
    });

    filtered.forEach(function (entry) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (entry.code === state.selectedBrushCode ? " selected" : "");
      btn.style.backgroundColor = entry.hex;
      btn.style.color = entry.luminance > 0.179 ? "#000000" : "#FFFFFF";
      btn.textContent = entry.code;
      btn.title = entry.code + " - " + entry.name + " (" + entry.hex + ")";
      btn.addEventListener("click", function () {
        setActiveBrush(entry.code);
        if (state.activeTool !== "paint") {
          setActiveTool("paint");
        }
      });
      dom.paletteGrid.appendChild(btn);
    });
  }

  // Image Loading Helpers
  function loadImageFromUrl(url) {
    const img = new Image();
    img.onload = function () {
      state.sourceImage = img;
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      if (w > 0 && h > 0) {
        state.aspectRatio = w / h;
        if (state.lockAspect) {
          const newH = Math.max(4, Math.min(200, Math.round(state.cols / state.aspectRatio)));
          state.rows = newH;
          dom.gridHeight.value = newH;
        }
      }
      processImageToGrid();
    };
    img.src = url;
  }

  function handleFileObject(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      loadImageFromUrl(ev.target.result);
    };
    reader.readAsDataURL(file);
  }

  // Built-in Sample Sprite Generator
  function loadBuiltInSample() {
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = 34;
    sampleCanvas.height = 48;
    const ctx = sampleCanvas.getContext("2d");

    // Soft sky background
    ctx.fillStyle = "#D9F3F9";
    ctx.fillRect(0, 0, 34, 48);

    // Pixel-art cat mascot
    const art = [
      "..................................",
      "..................................",
      ".......OO................OO.......",
      "......OSSO..............OSSO......",
      ".....OSSSSO............OSSSSO.....",
      ".....OSSSSSO..........OSSSSSO.....",
      "....OSSSSSSSOOOOOOOOOOSSSSSSSO....",
      "....OSSSSSSSSSSSSSSSSSSSSSSSSO....",
      "...OSSSSSSSSSSSSSSSSSSSSSSSSSSO...",
      "...OSSSSSSSSSSSSSSSSSSSSSSSSSSO...",
      "..OSSSSSSSSSSSSSSSSSSSSSSSSSSSSO..",
      "..OSSSSSOOOSSSSSSSSSSSSOOOSSSSSO..",
      "..OSSSSOOWOOSSSSSSSSSSOOWOOSSSSO..",
      "..OSSSSOOOOOSSSSSSSSSSOOOOOSSSSO..",
      "..OSSSSSSSSSSSSSSSSSSSSSSSSSSSSO..",
      "..OSSSSPPSSSSSSSSSSSSSSSSPPSSSSO..",
      "..OSSSSPPSSSSSSSOOSSSSSSSPPSSSSO..",
      "...OSSSSSSSSSSSSPPSSSSSSSSSSSSO...",
      "...OSSSSSSSSSSSOOOSSSSSSSSSSSSO...",
      "....OSSSSSSSSSSSSSSSSSSSSSSSSO....",
      ".....OOOOOOOOSSSSSSSSOOOOOOOO.....",
      "............OSSSSSSSSO............",
      "...........ORRRRRRRRRRO...........",
      "..........ORRRYYYYYYRRRO..........",
      ".........OSSSSRRRRRRSSSSO.........",
      "........OSSSSSSRRRRSSSSSSO........",
      "........OSSSSSSSSSSSSSSSSO........",
      "........OSSSSSSSSSSSSSSSSO........",
      ".........OSSSSSSSSSSSSSSO.........",
      "..........OSSSSSSSSSSSSO..........",
      "..........OSSSSSOOSSSSSO..........",
      "..........OSSSSO..OSSSSO..........",
      "..........OOOOO....OOOOO..........",
      ".................................."
    ];

    const colors = {
      "O": "#181818",
      "S": "#FFD000",
      "W": "#FFFFFF",
      "P": "#F589B5",
      "R": "#D42424",
      "Y": "#FFE600"
    };

    const offsetY = 7;
    for (let r = 0; r < art.length; r++) {
      for (let c = 0; c < art[r].length; c++) {
        const ch = art[r][c];
        if (colors[ch]) {
          ctx.fillStyle = colors[ch];
          ctx.fillRect(c, r + offsetY, 1, 1);
        }
      }
    }

    loadImageFromUrl(sampleCanvas.toDataURL("image/png"));
  }

  // Grid Coordinate Hit-Testing & Painting
  function getCanvasCoords(evt) {
    const rect = dom.patternCanvas.getBoundingClientRect();
    return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top
    };
  }

  function hitTestGrid(cx, cy) {
    const m = state.layoutMetrics;
    if (!m) return null;
    if (cx < m.gridLeft || cx >= m.gridLeft + m.gridW) return null;
    if (cy < m.gridTop || cy >= m.gridTop + m.gridH) return null;
    const col = Math.floor((cx - m.gridLeft) / m.cellSize);
    const row = Math.floor((cy - m.gridTop) / m.cellSize);
    if (col < 0 || col >= m.cols || row < 0 || row >= m.rows) return null;
    return { col: col, row: row };
  }

  function hitTestCanvasBom(cx, cy) {
    for (let i = 0; i < state.canvasBomHitboxes.length; i++) {
      const b = state.canvasBomHitboxes[i];
      if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
        return b.code;
      }
    }
    return null;
  }

  function applyToolAtCell(cell, isFirstStroke) {
    if (!cell) return;
    const { col, row } = cell;
    const currentCode = state.grid[row][col];

    if (state.activeTool === "eyedropper") {
      if (currentCode) {
        setActiveBrush(currentCode);
        setActiveTool("paint");
      }
      return;
    }

    if (state.activeTool === "paint") {
      if (currentCode !== state.selectedBrushCode) {
        if (isFirstStroke) pushUndo();
        state.grid[row][col] = state.selectedBrushCode;
        refreshAllViews();
      }
      return;
    }

    if (state.activeTool === "erase") {
      if (currentCode !== null) {
        if (isFirstStroke) pushUndo();
        state.grid[row][col] = null;
        refreshAllViews();
      }
    }
  }

  // Export Handlers
  function exportHighResPng() {
    const offCanvas = document.createElement("canvas");
    renderPatternCanvas(offCanvas, 44, true);
    offCanvas.toBlob(function (blob) {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mard-pattern-" + state.cols + "x" + state.rows + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
    }, "image/png");
  }

  function exportCsvShoppingList() {
    const bom = computeBom();
    const lines = ["MARD_Code,Series,Color_Name,Hex,Bead_Count,Percentage"];
    bom.items.forEach(function (item) {
      const pct = bom.totalBeads > 0 ? ((item.count / bom.totalBeads) * 100).toFixed(2) + "%" : "0.00%";
      lines.push(
        [
          item.code,
          item.series,
          '"' + item.name.replace(/"/g, '""') + '"',
          item.hex,
          item.count,
          pct
        ].join(",")
      );
    });
    lines.push(["TOTAL", "", '"All Series"', "", bom.totalBeads, "100.00%"].join(","));

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mard-shopping-list-" + state.cols + "x" + state.rows + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  // Event Bindings
  function bindEvents() {
    // Upload via click, drag-and-drop, and Ctrl+V paste
    dom.dropZone.addEventListener("click", function () {
      dom.fileInput.click();
    });

    dom.fileInput.addEventListener("change", function (e) {
      if (e.target.files && e.target.files[0]) {
        handleFileObject(e.target.files[0]);
      }
    });

    ["dragenter", "dragover"].forEach(function (evtName) {
      dom.dropZone.addEventListener(evtName, function (e) {
        e.preventDefault();
        dom.dropZone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach(function (evtName) {
      dom.dropZone.addEventListener(evtName, function (e) {
        e.preventDefault();
        dom.dropZone.classList.remove("dragover");
      });
    });

    dom.dropZone.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileObject(e.dataTransfer.files[0]);
      }
    });

    dom.canvasViewport.addEventListener("dragover", function (e) {
      e.preventDefault();
    });

    dom.canvasViewport.addEventListener("drop", function (e) {
      e.preventDefault();
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileObject(e.dataTransfer.files[0]);
      }
    });

    window.addEventListener("paste", function (e) {
      if (!e.clipboardData || !e.clipboardData.items) return;
      const items = e.clipboardData.items;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleFileObject(file);
            break;
          }
        }
      }
    });

    dom.loadSampleBtn.addEventListener("click", loadBuiltInSample);

    // Grid size controls
    dom.lockAspect.addEventListener("change", function () {
      state.lockAspect = dom.lockAspect.checked;
      if (state.lockAspect && state.sourceImage) {
        const w = state.sourceImage.naturalWidth || state.sourceImage.width;
        const h = state.sourceImage.naturalHeight || state.sourceImage.height;
        if (w > 0 && h > 0) {
          state.aspectRatio = w / h;
        }
      } else if (state.lockAspect) {
        state.aspectRatio = state.cols / state.rows;
      }
    });

    dom.gridWidth.addEventListener("change", function () {
      let w = parseInt(dom.gridWidth.value, 10);
      if (isNaN(w)) w = 34;
      w = Math.max(4, Math.min(200, w));
      state.cols = w;
      dom.gridWidth.value = w;

      if (state.lockAspect) {
        const h = Math.max(4, Math.min(200, Math.round(w / state.aspectRatio)));
        state.rows = h;
        dom.gridHeight.value = h;
      }
      processImageToGrid();
    });

    dom.gridHeight.addEventListener("change", function () {
      let h = parseInt(dom.gridHeight.value, 10);
      if (isNaN(h)) h = 48;
      h = Math.max(4, Math.min(200, h));
      state.rows = h;
      dom.gridHeight.value = h;

      if (state.lockAspect) {
        const w = Math.max(4, Math.min(200, Math.round(h * state.aspectRatio)));
        state.cols = w;
        dom.gridWidth.value = w;
      }
      processImageToGrid();
    });

    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const w = parseInt(btn.getAttribute("data-w"), 10);
        const h = parseInt(btn.getAttribute("data-h"), 10);
        state.cols = w;
        state.rows = h;
        state.aspectRatio = w / h;
        dom.gridWidth.value = w;
        dom.gridHeight.value = h;
        processImageToGrid();
      });
    });

    // Adjustments & Background controls
    dom.contrastSlider.addEventListener("input", function () {
      state.contrast = parseInt(dom.contrastSlider.value, 10);
      dom.contrastVal.textContent = state.contrast;
      processImageToGrid();
    });

    dom.saturationSlider.addEventListener("input", function () {
      state.saturation = parseInt(dom.saturationSlider.value, 10);
      dom.saturationVal.textContent = state.saturation;
      processImageToGrid();
    });

    dom.brightnessSlider.addEventListener("input", function () {
      state.brightness = parseInt(dom.brightnessSlider.value, 10);
      dom.brightnessVal.textContent = state.brightness;
      processImageToGrid();
    });

    dom.resetAdjBtn.addEventListener("click", function () {
      state.contrast = 0;
      state.saturation = 0;
      state.brightness = 0;
      dom.contrastSlider.value = 0;
      dom.saturationSlider.value = 0;
      dom.brightnessSlider.value = 0;
      dom.contrastVal.textContent = "0";
      dom.saturationVal.textContent = "0";
      dom.brightnessVal.textContent = "0";
      processImageToGrid();
    });

    dom.ignoreBg.addEventListener("change", function () {
      state.ignoreBg = dom.ignoreBg.checked;
      processImageToGrid();
    });

    dom.bgMode.addEventListener("change", function () {
      state.bgMode = dom.bgMode.value;
      if (state.ignoreBg) processImageToGrid();
    });

    dom.bgCustomColor.addEventListener("input", function () {
      state.bgCustomColor = dom.bgCustomColor.value.toUpperCase();
      if (state.ignoreBg && state.bgMode === "custom") {
        processImageToGrid();
      }
    });

    dom.bgTolSlider.addEventListener("input", function () {
      state.bgTolerance = parseInt(dom.bgTolSlider.value, 10);
      dom.bgTolVal.textContent = state.bgTolerance;
      if (state.ignoreBg) processImageToGrid();
    });

    // Color reduction & guide interval
    dom.maxColors.addEventListener("change", function () {
      let val = parseInt(dom.maxColors.value, 10);
      if (isNaN(val) || val < 0) val = 0;
      if (val > 231) val = 231;
      state.maxColors = val;
      dom.maxColors.value = val;
      processImageToGrid();
    });

    dom.guideInterval.addEventListener("change", function () {
      state.guideInterval = parseInt(dom.guideInterval.value, 10);
      refreshAllViews();
    });

    // Tool buttons & Undo
    document.querySelectorAll(".tool-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setActiveTool(btn.getAttribute("data-tool"));
      });
    });

    dom.undoBtn.addEventListener("click", undoEdit);

    // Palette filter & search
    dom.seriesTabs.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        dom.seriesTabs.querySelectorAll("button").forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        state.seriesFilter = btn.getAttribute("data-series");
        renderPaletteGrid();
      });
    });

    dom.paletteSearch.addEventListener("input", function () {
      state.paletteSearch = dom.paletteSearch.value;
      renderPaletteGrid();
    });

    // Zoom controls
    dom.zoomOutBtn.addEventListener("click", function () {
      state.zoom = Math.max(0.4, Math.round((state.zoom - 0.15) * 100) / 100);
      dom.zoomResetBtn.textContent = Math.round(state.zoom * 100) + "%";
      refreshAllViews();
    });

    dom.zoomInBtn.addEventListener("click", function () {
      state.zoom = Math.min(2.5, Math.round((state.zoom + 0.15) * 100) / 100);
      dom.zoomResetBtn.textContent = Math.round(state.zoom * 100) + "%";
      refreshAllViews();
    });

    dom.zoomResetBtn.addEventListener("click", function () {
      state.zoom = 1.0;
      dom.zoomResetBtn.textContent = "100%";
      refreshAllViews();
    });

    dom.zoomFitBtn.addEventListener("click", function () {
      const availW = dom.canvasViewport.clientWidth - 90;
      const targetCell = Math.max(16, Math.floor(availW / (state.cols + 2)));
      state.zoom = Math.max(0.4, Math.min(2.5, targetCell / 28));
      dom.zoomResetBtn.textContent = Math.round(state.zoom * 100) + "%";
      refreshAllViews();
    });

    // Canvas Mouse Interaction
    dom.patternCanvas.addEventListener("mousedown", function (e) {
      if (e.button !== 0) return;
      const pt = getCanvasCoords(e);

      // Check bottom canvas legend click first
      const clickedBomCode = hitTestCanvasBom(pt.x, pt.y);
      if (clickedBomCode) {
        state.highlightedCode = state.highlightedCode === clickedBomCode ? null : clickedBomCode;
        setActiveBrush(clickedBomCode);
        refreshAllViews();
        return;
      }

      const cell = hitTestGrid(pt.x, pt.y);
      if (cell) {
        state.isDrawing = true;
        applyToolAtCell(cell, true);
      }
    });

    dom.patternCanvas.addEventListener("mousemove", function (e) {
      const pt = getCanvasCoords(e);
      const cell = hitTestGrid(pt.x, pt.y);
      const bomCode = !cell ? hitTestCanvasBom(pt.x, pt.y) : null;

      if (bomCode) {
        dom.patternCanvas.style.cursor = "pointer";
      } else if (state.activeTool === "eyedropper") {
        dom.patternCanvas.style.cursor = "copy";
      } else {
        dom.patternCanvas.style.cursor = "crosshair";
      }

      if (cell) {
        const changedHover =
          !state.hoverCell ||
          state.hoverCell.col !== cell.col ||
          state.hoverCell.row !== cell.row;

        state.hoverCell = cell;

        if (state.isDrawing) {
          applyToolAtCell(cell, false);
        } else if (changedHover) {
          refreshAllViews();
        }

        const code = state.grid[cell.row][cell.col];
        let infoText = "Col " + (cell.col + 1) + ", Row " + (cell.row + 1) + " | ";
        if (code) {
          const entry = MARD_BY_CODE.get(code);
          infoText += entry.code + " - " + entry.name + " (" + entry.hex + ")";
        } else {
          infoText += "Empty";
        }
        dom.hoverTooltip.textContent = infoText;
        dom.hoverTooltip.style.display = "block";
        dom.hoverTooltip.style.left = (e.clientX + 14) + "px";
        dom.hoverTooltip.style.top = (e.clientY + 14) + "px";
      } else {
        if (state.hoverCell) {
          state.hoverCell = null;
          refreshAllViews();
        }
        dom.hoverTooltip.style.display = "none";
      }
    });

    window.addEventListener("mouseup", function () {
      state.isDrawing = false;
    });

    dom.patternCanvas.addEventListener("mouseleave", function () {
      state.hoverCell = null;
      dom.hoverTooltip.style.display = "none";
      refreshAllViews();
    });

    // Export Buttons
    dom.exportPngBtn.addEventListener("click", exportHighResPng);
    dom.exportCsvBtn.addEventListener("click", exportCsvShoppingList);

    // Keyboard Shortcuts
    window.addEventListener("keydown", function (e) {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undoEdit();
      } else if (e.key.toLowerCase() === "b") {
        setActiveTool("paint");
      } else if (e.key.toLowerCase() === "i") {
        setActiveTool("eyedropper");
      } else if (e.key.toLowerCase() === "e") {
        setActiveTool("erase");
      } else if (e.key === "Escape" && state.highlightedCode) {
        state.highlightedCode = null;
        refreshAllViews();
      }
    });
  }

  // Initialize App
  setActiveBrush("H07");
  bindEvents();
  loadBuiltInSample();
})();
