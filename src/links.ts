/**
 * Cinebook's App Store ID: the app's Apple ID in App Store Connect (the app
 * repo's eas.json `ascAppId`). The HTML files' `apple-itunes-app` meta tags
 * repeat it, since they can't import it.
 */
export const APP_STORE_ID = "6843361607";

/**
 * The app on the App Store. Without a country in the path, Apple opens the
 * visitor's own storefront.
 */
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
