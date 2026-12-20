// Complete Eaglercraft Version Rules (Official, Legacy, Backports, Modern & Custom Clients)
const VERSION_RULES = {
  "b1.3": {
    label: "Eaglercraft Beta 1.3",
    allowedExtensions: [".zip", ".epk"],
    description: "Classic Beta 1.3 web port. Accepts legacy terrain.png .zip texture packs or .epk bundles."
  },
  "b1.7.3": {
    label: "Eaglercraft Beta 1.7.3",
    allowedExtensions: [".zip", ".epk"],
    description: "Golden-age Beta 1.7.3 port. Uses .zip texture packs (pack.txt) or .epk archives."
  },
  "1.2.5": {
    label: "Eaglercraft 1.2.5",
    allowedExtensions: [".zip", ".epk"],
    description: "Release 1.2.5 port. Supports classic .zip texture packs and .epk resource bundles."
  },
  "1.5.2": {
    label: "Eaglercraft 1.5.2",
    allowedExtensions: [".zip", ".epk"],
    description: "Legacy stitched-texture WebGL build. Requires .zip packs or .epk archives."
  },
  "1.6.4": {
    label: "Eaglercraft 1.6.4",
    allowedExtensions: [".zip"],
    description: "First version introducing pack.mcmeta (pack_format 1) .zip resource packs."
  },
  "1.7.10": {
    label: "Eaglercraft 1.7.10",
    allowedExtensions: [".zip", ".js"],
    description: "1.7.10 PvP/modded web port. Accepts .zip resource packs (pack_format 1) and .js scripts."
  },
  "1.8.8": {
    label: "EaglercraftX 1.8.8",
    allowedExtensions: [".js", ".zip"],
    description: "EaglerForge & ModAPI build. Mods must be .js scripts or .zip bundles (pack_format 1)."
  },
  "1.9.4": {
    label: "Eaglercraft 1.9.4",
    allowedExtensions: [".js", ".zip"],
    description: "1.9 combat update port. Uses pack_format 2 .zip resource packs and .js ModAPI scripts."
  },
  "1.12.2": {
    label: "Eaglercraft 1.12.2",
    allowedExtensions: [".js", ".jar", ".zip"],
    description: "1.12 runtime build (pack_format 3). Accepts .js ModAPI scripts, .jar mods, or .zip resource packs."
  },
  "1.16.5": {
    label: "Eaglercraft 1.16.5",
    allowedExtensions: [".zip", ".js"],
    description: "Nether Update port (pack_format 6). Supports .zip resource packs and .js client mods."
  },
  "1.20.4": {
    label: "Eaglercraft 1.20.4",
    allowedExtensions: [".zip", ".js"],
    description: "Trails & Tales port (pack_format 22). Accepts .zip resource packs and .js scripts."
  },
  "26.4": {
    label: "Eaglercraft 26.4 (Zeus)",
    allowedExtensions: [".lua", ".zip"],
    description: "Modern Zeus Lua Mod System. Accepts standalone .lua scripts or .zip mod/resource archives."
  },
  "clients": {
    label: "Custom Clients (Resent / Astra / Precision)",
    allowedExtensions: [".js", ".zip"],
    description: "Modified PvP & utility clients (Resent 4.0, Astra, Precision, DragonX). Accepts .js scripts & .zip packs."
  }
};

// Resource Packs Included Across Every Version
const BUILTIN_RESOURCES = [
  {
    id: "pack-b13-nostalgia",
    name: "Beta 1.3 Original Cobble & Neon Grass",
    kind: "pack",
    version: "b1.3",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Authentic 2011 Beta 1.3 terrain.png and classic GUI textures packaged for Eaglercraft b1.3."
  },
  {
    id: "pack-b173-painterly",
    name: "Painterly Beta 1.7.3 Pack",
    kind: "pack",
    version: "b1.7.3",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Classic Beta 1.7.3 community textures with warm lighting and custom piston sprites."
  },
  {
    id: "pack-125-sphax",
    name: "PureBDcraft 32x (1.2.5)",
    kind: "pack",
    version: "1.2.5",
    resolution: "32x32",
    fileExt: ".zip",
    description: "Comic-style textures formatted with legacy single-sheet terrain.png for 1.2.5."
  },
  {
    id: "pack-classic-15",
    name: "Alpha Nostalgia Pack (1.5.2)",
    kind: "pack",
    version: "1.5.2",
    resolution: "16x16",
    fileExt: ".epk",
    description: "Neon green grass and classic cobblestone packaged in legacy 1.5.2 .epk format."
  },
  {
    id: "pack-152-faithful",
    name: "Faithful 32x Legacy (1.5.2)",
    kind: "pack",
    version: "1.5.2",
    resolution: "32x32",
    fileExt: ".zip",
    description: "Double-resolution vanilla textures stitched for Eaglercraft 1.5.2."
  },
  {
    id: "pack-164-faithful",
    name: "Horse Update Faithful 32x (1.6.4)",
    kind: "pack",
    version: "1.6.4",
    resolution: "32x32",
    fileExt: ".zip",
    description: "Early pack_format 1 resource pack featuring custom horse armor and hardened clay textures."
  },
  {
    id: "pack-1710-huahwi",
    name: "Huahwi Infinite 16x (1.7.10)",
    kind: "pack",
    version: "1.7.10",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Iconic 1.7.10 PvP pack with low-fire, clear water, and clean bow charge indicators."
  },
  {
    id: "pack-faithful-18",
    name: "Faithful 32x PvP (1.8.8)",
    kind: "pack",
    version: "1.8.8",
    resolution: "32x32",
    fileExt: ".zip",
    description: "Crisp double-resolution vanilla textures with low-fire and clear GUI for 1.8.8 PvP."
  },
  {
    id: "pack-fpsboost-18",
    name: "8x8 Chromebook FPS Booster (1.8.8)",
    kind: "pack",
    version: "1.8.8",
    resolution: "8x8",
    fileExt: ".zip",
    description: "Ultra-lightweight textures designed to maximize frame rates on school Chromebooks."
  },
  {
    id: "pack-194-shield",
    name: "1.9.4 Clean Shield & Cooldown UI",
    kind: "pack",
    version: "1.9.4",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Low-profile shields and high-visibility attack cooldown indicators for Eaglercraft 1.9.4."
  },
  {
    id: "pack-modern-112",
    name: "Jappa Modernized 1.12.2",
    kind: "pack",
    version: "1.12.2",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Backports modern smoothed block and item textures into Eaglercraft 1.12.2 (pack_format 3)."
  },
  {
    id: "pack-1165-netherite",
    name: "Crimson Netherite 16x (1.16.5)",
    kind: "pack",
    version: "1.16.5",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Glowing netherite tools, low-fire, and clear soul-sand valley fog for 1.16.5."
  },
  {
    id: "pack-1204-staytrue",
    name: "Stay True Vanilla+ (1.20.4)",
    kind: "pack",
    version: "1.20.4",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Bushy leaves, varied grass, and refined cherry grove textures for Eaglercraft 1.20.4."
  },
  {
    id: "pack-barebones-26",
    name: "Bare Bones Trailer Pack (26.4)",
    kind: "pack",
    version: "26.4",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Vibrant, simplified plastic-style textures tailored for Eaglercraft 26.4."
  },
  {
    id: "pack-darkui-26",
    name: "Obsidian Dark HUD (26.4)",
    kind: "pack",
    version: "26.4",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Sleek dark-mode inventory, hotbar, and pause screens for Eaglercraft 26.4."
  },
  {
    id: "pack-clients-resent",
    name: "Resent & Astra Crystal PvP Pack",
    kind: "pack",
    version: "clients",
    resolution: "16x16",
    fileExt: ".zip",
    description: "Low-shield, small totems, and borderless obsidian built for Resent, Astra, and Precision clients."
  }
];
