// Everview website settings — the only file you need to edit for a release.
// Empty values are fine: the page shows a "coming soon" state or hides that bit.
window.EVERVIEW_CONFIG = {
  // Link to the signed .dmg (e.g. a GitHub Releases asset). Empty = "Coming soon for Mac".
  downloadURL: "https://github.com/csonwuka/everview/releases/latest/download/Everview.dmg",
  version: "0.1.0",
  minMacOS: "14",
  sizeMB: "1.4",

  // Windows installer. Empty = "Coming soon for Windows", and the Windows steps and FAQ stay hidden.
  // When v0.2.0 is released: "https://github.com/csonwuka/everview/releases/latest/download/Everview-Setup.exe"
  windowsURL: "",
  windowsVersion: "",
  windowsSizeMB: "",

  // "Buy a coffee": your tip page (Buy Me a Coffee, Ko-fi, Stripe link…). Empty = button disabled.
  coffeeURL: "",
  // Prices shown on the three coffee cards, e.g. ["$3", "$9", "$15"]. Empty strings are hidden.
  coffeePrices: ["", "", ""],

  // Contact address for the footer. Empty = the Contact link is hidden.
  contactEmail: ""
};
