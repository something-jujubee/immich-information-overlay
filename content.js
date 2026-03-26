console.log("--- IMMICH DEBUGGED OVERLAY: STARTING ---");

const nameCache = new Map();

function formatBytes(bytes) {
    // Immich API uses 'fileSizeInByte' (singular) inside the exifInfo object
    if (!bytes || bytes === 0) return 'Size ?';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

async function getAssetData(assetId) {
    if (nameCache.has(assetId)) return nameCache.get(assetId);
    try {
        const response = await fetch(`${window.location.origin}/api/assets/${assetId}`);
        if (!response.ok) return null;
        const data = await response.json();
        nameCache.set(assetId, data);
        return data;
    } catch (e) { return null; }
}

async function inject() {
    const containers = document.querySelectorAll('div[data-asset-id]');

    for (const el of containers) {
        if (el.querySelector('.immich-plus-wrapper') || el.offsetWidth < 50) continue;

        const assetId = el.getAttribute('data-asset-id');
        const data = await getAssetData(assetId);

        if (data) {
            const wrapper = document.createElement('div');
            wrapper.className = 'immich-plus-wrapper';

            // 1. DATA CHECK: Try top-level then try exifInfo sub-level
            const rawSize = data.fileSizeInByte || data.exifInfo?.fileSizeInByte || 0;

            // 2. RAW Indicator (Top Right)
            const ext = data.originalPath?.split('.').pop().toUpperCase();
            if (['CR2', 'CR3', 'ARW', 'DNG', 'NEF'].includes(ext)) {
                const rb = document.createElement('div');
                rb.className = 'immich-badge immich-raw';
                rb.innerText = 'RAW';
                wrapper.appendChild(rb);
            }

            // 3. File Size (Bottom Left)
            const sb = document.createElement('div');
            sb.className = 'immich-badge immich-size';
            sb.innerText = formatBytes(rawSize);
            wrapper.appendChild(sb);

            // 4. Filename (Bottom Right)
            const nb = document.createElement('div');
            nb.className = 'immich-badge immich-name';
            nb.innerText = data.originalFileName || "Unknown";
            wrapper.appendChild(nb);

            el.appendChild(wrapper);
        }
    }
}

setInterval(inject, 2000);