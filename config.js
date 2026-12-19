/**
 * CATTERY WEBSITE CONFIGURATION
 * ------------------------------------------------------------------
 * Edit ONLY this file to connect your Google Drive folder and photos.
 *
 * HOW TO GET A GOOGLE DRIVE FILE ID:
 * Share link: https://drive.google.com/file/d/1ABC123xyz.../view?usp=sharing
 * The FILE ID is the part between /d/ and /view -> "1ABC123xyz..."
 *
 * LOCAL PHOTOS: any slot also accepts a file in the images folder, e.g. "images/photo.jpg"
 *
 * IMPORTANT (Drive only): Set the Google Drive folder and files to:
 * "Anyone with the link" -> "Viewer"
 */

window.CATTERY_CONFIG = {
  // Basic site details
  brandName: "Parva & Galaxy Cattery",
  lastUpdated: "19 December 2026", // shown in the hero and footer; change on every update
  contactEmail: "julija.stukane@gmail.com",

  // Optional: Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx")
  // If left empty, the contact form will open the visitor's email client via mailto:
  formspreeEndpoint: "",

  // Google Sheets: URL of the Google Apps Script web app that adds each inquiry as a row
  // (e.g. "https://script.google.com/macros/s/XXXX/exec"). Used before Formspree/mailto when set.
  sheetsEndpoint: "https://script.google.com/macros/s/AKfycbwbUO8eoifv2y5WwxcJtHYhx7WRBocYsHwctKUCRupvsabgWd_cuNt3JHoKvdp5DLXZ/exec",

  // ------------------------------------------------------------------
  // OPTION A: Direct Google Drive File IDs (no API key needed)
  // Paste the Google Drive FILE ID (or full share URL) for each slot.
  // ------------------------------------------------------------------
  heroImage: "images/Litter_basket.jpg",

  parents: {
    henryImage: "images/family/Henry_portrait.jpg",
    henryPedigree: "images/Henry_pedigree.jpeg",
    galaxyImage: "images/family/Galaxy_cat_tree.jpg",
    galaxyPedigree: "images/family/Galaxy_pedigree.jpg"
  },

  // Henry's ancestors: relation as described by the breeder, details from the WCF pedigrees
  family: [
    { name: "Deny de Parva Panthera", title: "IC", relation: "Father", image: "images/family/Deny_father.jpg",
      breed: "Scottish Straight Longhair", colour: "SFL71 a 02", born: "01.10.2024", health: "PKD, PRA N/N",
      pedigree: "images/family/Deny_pedigree.jpg", note: "The scan is his original pedigree; code 21 was removed from his colour after genetic testing." },
    { name: "Amanda de Parva Panthera", title: "GIC", relation: "Mother", image: "images/family/Amanda_mother.jpg",
      breed: "Scottish Straight Shorthair", colour: "SFS71 f 03", born: "14.06.2023", health: "PKD, HCM, PRA negative",
      pedigree: "images/family/Amanda_pedigree.jpg" },
    { name: "Zirkove sayivo Nectarines", title: "GIC", relation: "Grandfather", image: "images/family/Nectarines_grandfather.jpg",
      colour: "SFL71 ds 02", born: "27.02.2019", health: "PKD negative" },
    { name: "Vita de Parva Panthera", title: "EC", relation: "Grandmother", image: "images/family/Vita_grandmother.jpg",
      colour: "SFL71 hs 02 61", born: "17.03.2022", health: "PKD, PRA, HCM negative" },
    { name: "Lycia de Parva Panthera", title: "GEC", relation: "Great-grandmother", image: "images/family/Lycia_great_grandmother.jpg",
      colour: "SCL f 03", born: "25.09.2018", health: "HCM, PKD, PRA negative" },
    { name: "Freya de Parva Panthera", title: "GIC", relation: "Great-great-grandmother", image: "images/family/Freya.jpg",
      colour: "SCL d", born: "27.06.2016" },
    { name: "Salvador's Elina", title: "GIC", relation: "Great-great-great-grandmother", image: "images/family/Elina.jpg",
      colour: "SCL d 03", born: "23.11.2014", health: "HCM, PKD negative" }
  ],

  // Henry and his litter brother Harry as kittens
  henryKittenPhotos: [
    { image: "images/family/Henry_and_Harry.jpg", caption: "Henry & Harry" },
    { image: "images/family/Henry_kitten_4.jpg", caption: "Henry" },
    { image: "images/family/Henry_kitten_2.jpg", caption: "Henry" },
    { image: "images/family/Henry_kitten_3.jpg", caption: "Henry" },
    { image: "images/family/Henry_kitten_1.jpg", caption: "Henry" },
    { image: "images/family/Harry_4.jpg", caption: "Harry, Henry's brother" },
    { image: "images/family/Harry_1.jpg", caption: "Harry, Henry's brother" },
    { image: "images/family/Harry_2.jpg", caption: "Harry, Henry's brother" },
    { image: "images/family/Harry_3.jpg", caption: "Harry, Henry's brother" }
  ],

  litter: [
    {
      name: "Archi — Black Ears",
      breed: "Scottish Straight",
      sex: "Male",
      coat: "White body, black ears and nose",
      status: "Available",
      driveImageId: "images/studio/Archi_studio.jpg"
    },
    {
      name: "Alfy — White Ears",
      breed: "Scottish Straight Longhair (SFL 71)",
      sex: "Male",
      coat: "White body, pink nose",
      status: "Available",
      driveImageId: "images/studio/Alfy_studio.jpg"
    },
    {
      name: "Apollo — Grey Tabby",
      breed: "Scottish Fold",
      sex: "Male",
      coat: "Silver/grey tabby with white",
      status: "Available",
      driveImageId: "images/studio/Apollo_studio.jpg"
    }
  ],

  // ------------------------------------------------------------------
  // OPTION B: Automatic Google Drive FOLDER Gallery
  // Set your public Google Drive Folder ID + a restricted Google Drive API key
  // to automatically load ALL images inside that folder into the Gallery.
  // ------------------------------------------------------------------
  googleDriveFolderId: "",
  googleDriveApiKey: "",

  // Fallback manual list of Google Drive image IDs for the Gallery
  // (used when googleDriveFolderId or googleDriveApiKey is empty)
  galleryDriveIds: [
    "images/Litter_3_kittens_1.jpg",
    "images/Galaxy_nursing_litter.jpg",
    "images/family/Galaxy_portrait.jpg",
    "images/Kitten_1_silver_fold_portrait.jpg",
    "images/Kitten_1_silver_fold_side.jpg",
    "images/Kitten_2_white_pointed_front.jpg",
    "images/Kitten_2_white_pointed_full.jpg",
    "images/Kitten_2_white_pointed_portrait.jpg",
    "images/Kitten_3_white_front.jpg",
    "images/Kitten_3_white_side.jpg"
  ]
};
