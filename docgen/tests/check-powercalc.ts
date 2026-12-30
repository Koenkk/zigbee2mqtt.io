import {strict as assert} from 'node:assert';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {loadPowercalcUrlsByModel} from '../powercalc_profiles';

export async function checkPowercalc() {
    console.log('* Test Powercalc snapshot refresh and fallback...');
    const directory = await mkdtemp(join(tmpdir(), 'docgen-powercalc-'));
    const snapshot = join(directory, 'powercalc.json');
    const powercalcUrlsByModel = {'RB 285 C': 'https://library.powercalc.nl/profiles/innr/rb-285-c'};
    try {
        const fresh = await loadPowercalcUrlsByModel(snapshot, async () => Response.json(powercalcUrlsByModel));
        assert.equal(fresh.get('RB 285 C'), powercalcUrlsByModel['RB 285 C']);
        assert.equal(fresh.get('RB_285_C'), undefined);

        const invalid = {...powercalcUrlsByModel, other: 'https://example.com/other'};
        for (const response of [new Response(null, {status: 503}), new Response('invalid'), Response.json({}), Response.json(invalid)]) {
            assert.deepEqual(await loadPowercalcUrlsByModel(snapshot, async () => response), fresh);
        }
        assert.deepEqual(JSON.parse(await readFile(snapshot, 'utf8')), powercalcUrlsByModel);
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
}
