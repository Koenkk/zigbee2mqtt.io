import throat from 'throat';
import generateDevice from './generate_device';
import {allDefinitions} from './utils';
import generate_supportedDevices from './generate_supported-devices';
import {removeObsoleteDevices} from './remove-obsolete-devices';
import generate_settings from './generate_settings';
import {DefinitionWithWhiteLabelOf} from './types';
import {loadPowercalcUrlsByModel} from './powercalc_profiles';

async function generateDevices() {
    const powercalcUrlsByModel = await loadPowercalcUrlsByModel();
    const genDevThrottled = throat(20, (device: DefinitionWithWhiteLabelOf) => generateDevice(device, powercalcUrlsByModel.get(device.model)));
    await Promise.all(allDefinitions.map(genDevThrottled));
    console.log('Generated device-pages');
}

(async function () {
    await removeObsoleteDevices(allDefinitions);
    await Promise.all([generateDevices(), generate_supportedDevices(), generate_settings()]);
    console.log('Done');
})();
