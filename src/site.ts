// Every address and fact the site gives out, in one place, edited by hand at
// each release. The app reads `${SITE}/latest.json` once a day
// (src-tauri/src/update.rs: FEED_URL, in github.com/MQKit/app): keep the two in step.

/** The site's address. */
export const SITE = "https://mqkit.com";
export const APP_NAME = "MQKit";
export const REPO = "https://github.com/MQKit/app";

export const LATEST_VERSION = "1.3.0";
/** Release date of LATEST_VERSION (yyyy-mm-dd). */
export const LATEST_DATE = "2026-12-11";
export const INSTALLER_NAME = `MQKit-setup-${LATEST_VERSION}.exe`;
// by tag: the link names the exact file the SHA-256 is for
export const DOWNLOAD = `${REPO}/releases/download/v${LATEST_VERSION}/${INSTALLER_NAME}`;
/** From scripts\package.ps1 -Release; empty until the first release. */
/** The homepage's first download: MQKit's page on dAppCDN (the same installer, mirrored). */
export const DAPPCDN = "https://dappcdn.com/download/utilities/mqkit";
// Product Hunt launch: 9 January 2027 at 00:01 Pacific (08:01 UTC); launch day ends 24 hours later.
// The home page shows its badge from the start of the launch (drawn here, so no request goes to Product Hunt).
export const PRODUCT_HUNT = {
  url: "https://www.producthunt.com/products/mqkit",
  from: "2027-01-09T08:01:00Z",
  launchDayEnd: "2027-01-10T08:00:00Z",
};
export const INSTALLER_SHA256 = "33c656961069b0235d5ddd1ce8c724384bde8cb701a0953195ef5683f434ba3a";
export const INSTALLER_SIZE = "15 MB";
/** Until the first release, the download buttons say "coming soon". */
export const DOWNLOAD_READY = INSTALLER_SHA256 !== "";
export const WINGET_ID = "SoftwareHive.MQKit";
/** Shown on the download page once Microsoft has accepted the package into winget. */
export const WINGET_READY = false;

export const COMPANY = {
  name: "SOFTWARE HIVE S.R.L.",
  site: "https://softwarehive.ro",
  address: "Str. Zorilor 23, Sat Voicești, 247745, Județul Vâlcea, Romania",
  register: "J2026020677006",
  euid: "ROONRC.J2026020677006",
  vat: "RO54366095",
  email: "contact@softwarehive.ro",
};
