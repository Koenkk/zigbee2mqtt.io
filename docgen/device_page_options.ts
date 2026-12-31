import {strict as assert} from 'assert';
import {Definition, Option} from 'zigbee-herdsman-converters';

function addTrailingDot(text: string) {
    text = text.trim();
    return text.endsWith('.') || text.endsWith('`') ? text : text + '.';
}

export function generateOptions(definition: Definition) {
    if (!definition.options || definition.options.length == 0) return '';
    return `
## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

${definition.options.map((e) => getOptionDocs(e)).join('\n\n')}
`;
}

function getOptionDocs(option: Option) {
    let extra: string | undefined;

    if (option.type === 'numeric') {
        extra = 'The value must be a number';
        if (option.value_min != null) extra += ` with a minimum value of \`${option.value_min}\``;
        if (option.value_min != null && option.value_max != null) extra += ` and`;
        if (option.value_max != null) extra += ` with a maximum value of \`${option.value_max}\``;
    } else if (option.type === 'binary') {
        extra = `The value must be \`${option.value_on}\` or \`${option.value_off}\``;
    } else if (option.type === 'enum') {
        extra = `The value must be one of ${option.values.map((v) => `\`${v}\``).join(', ')}`;
    } else if (option.type === 'list') {
        if (option.item_type.type === 'enum') {
            extra = `The value must be a list of ${option.item_type.values.map((v) => `\`${v}\``).join(', ')}`;
        } else if (option.property === 'software_zones') {
            extra = `Example:
\`\`\`yaml
software_zones:
  - x_min: -100 # in cm, negative = left of the sensor
    x_max: 100
    y_min: 0 # in cm, distance ahead of the sensor
    y_max: 200
\`\`\`
`;
        } else {
            assert(option.item_type.type === 'numeric');
            extra = `The value must be a list of numbers`;
        }
    } else if (option.type === 'text') {
        extra = `The value must be textual`;
    } else if (option.type === 'composite' && option.property === 'simulated_brightness') {
        extra = `Example:
\`\`\`yaml
simulated_brightness:
  delta: 20 # delta per interval, default = 20
  interval: 200 # interval in milliseconds, default = 200
\`\`\`
`;
    } else if (option.type === 'composite' && option.property === 'identity_effect') {
        extra = `Example:
\`\`\`yaml
identity_effect:
  effect: blink 3 # allowed: 'blink 3', 'fixed', 'blink green', 'blink blue'
  color: red # allowed: 'default', 'red', 'green', 'blue', 'lightblue', 'yellow', 'pink', 'white'
\`\`\`
`;
    } else if (option.type === 'composite' && option.property === 'simulated_brightness') {
        extra = `Example:
\`\`\`yaml
simulated_brightness:
  delta: 20 # delta per interval, default = 20
  interval: 200 # interval in milliseconds, default = 200
\`\`\`
`;
    } else if (option.type === 'composite' && option.property === 'battery_voltage_range') {
        extra = `Example:
\`\`\`yaml
battery_voltage_range:
  min: 2850 # 0% voltage threshold in mV
  max: 3000 # 100% voltage threshold in mV
\`\`\`
`;
    } else if (option.type === 'composite' && option.property === 'switch_actions') {
        extra = `Example:
\`\`\`yaml
switch_actions:
  sceneid: 1 # Scene id to recall. Set to 0 to recall none (0-255).
  sceneturnoffrelay: 3 # Relay id which set sceneid will change to off when scene is recalled. Set to 0 if no relay is affected by the scene. (0-4)
  relaynumber: 3 # Relay number to act on. Set to 0 to act on none. (0-4)
  relayaction: 2 # Relay operation to execute. 0 = OFF, 1 = ON, 2 = TOGGLE. (0-2)
\`\`\`
`;
    }

    assert(extra !== undefined, `No option doc generator for '${JSON.stringify(option)}'`);

    return `* \`${option.property}\`: ${addTrailingDot((option.description ?? '').replace(/<(?=[a-z/])/gi, '&lt;'))} ${addTrailingDot(extra)}`;
}
