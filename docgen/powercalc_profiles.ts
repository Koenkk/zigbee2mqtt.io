import {readFile, rename, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const endpoint = 'https://library.powercalc.nl/integrations/zigbee2mqtt.json';
const profileUrl = /^https:\/\/library\.powercalc\.nl\/profiles\/[a-z0-9%-]+\/[a-z0-9%-]+$/i;

function parsePowercalcUrls(data: unknown) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('Expected a Powercalc model map');
    }
    const powercalcUrlsByModel = new Map<string, string>();
    for (const [model, url] of Object.entries(data)) {
        // These URLs are embedded directly in Markdown.
        if (!model.trim() || typeof url !== 'string' || !profileUrl.test(url)) {
            throw new Error('Invalid Powercalc profile');
        }
        powercalcUrlsByModel.set(model, url);
    }
    if (!powercalcUrlsByModel.size) {
        throw new Error('Empty Powercalc model map');
    }
    return powercalcUrlsByModel;
}

export async function loadPowercalcUrlsByModel(snapshot = join(__dirname, 'powercalc.json'), request = fetch) {
    let powercalcUrlsByModel: Map<string, string>;
    try {
        const response = await request(endpoint, {signal: AbortSignal.timeout(5000)});
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        powercalcUrlsByModel = parsePowercalcUrls(await response.json());
    } catch (error) {
        console.warn(`Using the local Powercalc snapshot: ${error}`);
        return parsePowercalcUrls(JSON.parse(await readFile(snapshot, 'utf8')));
    }

    // Keep the previous snapshot intact if the write is interrupted.
    const temporary = `${snapshot}.${process.pid}.tmp`;
    await writeFile(temporary, JSON.stringify(Object.fromEntries(powercalcUrlsByModel), null, 4) + '\n');
    await rename(temporary, snapshot);
    return powercalcUrlsByModel;
}
