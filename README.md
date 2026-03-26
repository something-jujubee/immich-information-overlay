# Immich Filename & Metadata Overlay <-- Vibe Coded

A lightweight browser extension for **Immich** that adds critical file information directly onto your photo thumbnails in the web gallery.

## Features
- **Filename Overlay**: See the original filename in the bottom right corner.
- **Resolution & Size**: Displays pixel dimensions and file size (MB/KB) in the bottom left.
- **RAW Indicator**: A prominent "RAW" tag in the top right for professional formats (CR2, CR3, ARW, DNG, etc.).
- **Smart Caching**: Minimizes API calls to ensure a smooth, lag-free scrolling experience.

## Installation

### Desktop (Chrome, Edge, Brave)
1. Download or clone this repository to your local machine.
2. Open your browser and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (usually a toggle in the top right).
4. Click **Load unpacked** and select the folder containing these files.

### Mobile (Kiwi, Lemur, or Cromite)
1. Zip the extension files.
2. Open your extension-supported browser and go to the Extensions menu.
3. Enable **Developer mode** and use the **(Load)** or **+ (from .zip)** option to import the file.

## Technical Details
- **Permissions**: Requires host permissions for your Immich instance to fetch asset metadata via the `/api/assets/` endpoint.
- **Performance**: Uses a 2-second polling interval to detect newly loaded images without taxing the browser.




