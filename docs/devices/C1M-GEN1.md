---
title: "HOBEIAN C1M-GEN1 control via MQTT"
description: "Integrate your HOBEIAN C1M-GEN1 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-30T13:35:36
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# HOBEIAN C1M-GEN1

|     |     |
|-----|-----|
| Model | C1M-GEN1  |
| Vendor  | [HOBEIAN](/supported-devices/#v=HOBEIAN)  |
| Description | C1M Gen1 relay with energy metering and protection |
| Exposes | switch (state), voltage, current, power, ac_frequency, reactive_power, apparent_power, power_factor, energy, protection_status, overload, overvoltage, overcurrent, meter_offline, config_error, trip_save_pending, input_mode, power_on_behavior, overload_protection, power_limit, overvoltage_protection, voltage_limit, overcurrent_protection, current_limit, return_web |
| Picture | ![HOBEIAN C1M-GEN1](https://www.zigbee2mqtt.io/images/devices/C1M-GEN1.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Pairing

Run the Zigbee firmware and enable **Permit join** in Zigbee2MQTT. A device without a network starts searching automatically. The LED flashes three times quickly, pauses for one second and repeats until the device joins.

To clear a previous Zigbee pairing, hold the setup button for 3 seconds while the Zigbee firmware is running. The device leaves its network and starts searching again.

### Setup button and relay

Press the setup button (GPIO2) once to toggle the relay. The input mode only affects the external input (GPIO12). After pairing, the LED normally follows the relay and lights up while the button is pressed.

To control the relay over MQTT, publish `{"state":"ON"}`, `{"state":"OFF"}` or `{"state":"TOGGLE"}` to `zigbee2mqtt/FRIENDLY_NAME/set`. Replace `FRIENDLY_NAME` with the device name. Leave retain disabled for commands. Send configuration changes to an individual device.

### External input and startup behavior

| Firmware value | MQTT value | Action |
| --- | --- | --- |
| 0 | `momentary` | Toggle the relay on each button press. |
| 1 | `follow` | Match the wall switch position. |
| 2 | `edge` | Toggle the relay whenever the wall switch changes position. |
| 3 | `button_detached` | Detach the push button from the relay. |
| 4 | `button_activation` | Turn the relay on when the button is pressed. |
| 5 | `switch_detached` | Detach the wall switch from the relay. |
| 6 | `switch_activation` | Turn the relay on when the wall switch is activated. |

The `follow` startup option requires wall switch mode 1, 2, 5 or 6. Switching to a push-button mode changes `follow` startup behavior to `previous`.

For example, publish `{"input_mode":"follow"}` first. Once the device reports the new mode, send `{"power_on_behavior":"follow"}` to match the wall switch position at startup. Use `{"power_on_behavior":"previous"}` to restore the last relay state instead.

### Meter readings

The device reports electrical measurements automatically. To request a reading, publish `{"energy":""}` to `zigbee2mqtt/FRIENDLY_NAME/get`. Energy is cumulative and reported in kWh. An invalid reading appears as `null`.

### Protection status

Read `protection_status` with `{"protection_status":""}` on the get topic. This read-only bitmask uses attribute `0xD037` in cluster `0xE001`. Zero means no flags are set. Multiple flags can be active at once. The converter also exposes each flag as a Boolean.

| Mask | Flag |
| --- | --- |
| 1 | `overload` |
| 2 | `overvoltage` |
| 4 | `overcurrent` |
| 8 | `meter_offline` |
| 16 | `config_error` |
| 32 | `trip_save_pending` (trip record waiting to be saved) |

### Protection settings

All protection settings use cluster `0xE001`. **Set and verify the threshold before enabling protection.** If the measured value already exceeds the limit, the relay may switch off immediately.

| Protection | Switch (`ON` / `OFF`) | Limit | Range |
| --- | --- | --- | --- |
| Overload | `overload_protection` (0xD031) | `power_limit` (0xD032) | 1–3500 W in 1 W steps |
| Overvoltage | `overvoltage_protection` (0xD033) | `voltage_limit` (0xD034) | 110–265 V in 1 V steps |
| Overcurrent | `overcurrent_protection` (0xD035) | `current_limit` (0xD036) | 1–16 A in 0.001 A steps, converted to mA automatically |

For example, to enable overcurrent protection at 10.5 A, send `{"current_limit":10.5}` to the set topic. Request `{"current_limit":""}` on the get topic. Once the reported limit is 10.5 A, send `{"overcurrent_protection":"ON"}` to the set topic.

When a limit trips, the relay opens. You can switch it on again without clearing a lock. If the measured value still exceeds an enabled limit, the device switches off again.

### Return to Web firmware

Use this only if the other OTA slot contains Web firmware. Press the setup button five times quickly or publish `{"return_web":"RETURN"}` to `zigbee2mqtt/FRIENDLY_NAME/set`. The device reboots and goes offline in Zigbee2MQTT. With Zigbee still installed in the other slot, press the setup button five times quickly in Web mode to return to Zigbee.
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `voltage_calibration`: Calibrates the voltage value (percentual offset), takes into effect on next report of device. The value must be a number.

* `voltage_precision`: Number of digits after decimal point for voltage, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `current_calibration`: Calibrates the current value (percentual offset), takes into effect on next report of device. The value must be a number.

* `current_precision`: Number of digits after decimal point for current, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `power_calibration`: Calibrates the power value (percentual offset), takes into effect on next report of device. The value must be a number.

* `power_precision`: Number of digits after decimal point for power, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `ac_frequency_calibration`: Calibrates the ac_frequency value (absolute offset), takes into effect on next report of device. The value must be a number.

* `ac_frequency_precision`: Number of digits after decimal point for ac_frequency, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
To read the current state of this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the switch will not answer to other on with timed off commands.
Support depends on the switch firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

### Voltage (numeric)
Value can be found in the published state on the `voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `V`.

### Current (numeric)
Value can be found in the published state on the `current` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `A`.

### Power (numeric)
Value can be found in the published state on the `power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `W`.

### Ac frequency (numeric)
Value can be found in the published state on the `ac_frequency` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"ac_frequency": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Hz`.

### Reactive power (numeric)
Value can be found in the published state on the `reactive_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"reactive_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `var`.

### Apparent power (numeric)
Value can be found in the published state on the `apparent_power` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"apparent_power": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `VA`.

### Power factor (numeric)
Value can be found in the published state on the `power_factor` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_factor": ""}`.
It's not possible to write (`/set`) this value.

### Energy (numeric)
Value can be found in the published state on the `energy` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"energy": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `kWh`.

### Protection status (numeric)
Protection bitmask; 0 means clear.
Value can be found in the published state on the `protection_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"protection_status": ""}`.
It's not possible to write (`/set`) this value.

### Overload (binary)
Value can be found in the published state on the `overload` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` overload is ON, if `false` OFF.

### Overvoltage (binary)
Value can be found in the published state on the `overvoltage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` overvoltage is ON, if `false` OFF.

### Overcurrent (binary)
Value can be found in the published state on the `overcurrent` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` overcurrent is ON, if `false` OFF.

### Meter offline (binary)
Value can be found in the published state on the `meter_offline` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` meter offline is ON, if `false` OFF.

### Config error (binary)
Value can be found in the published state on the `config_error` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` config error is ON, if `false` OFF.

### Trip save pending (binary)
Value can be found in the published state on the `trip_save_pending` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` trip save pending is ON, if `false` OFF.

### Input mode (enum)
External switch or button mode (GPIO12).
Value can be found in the published state on the `input_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"input_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"input_mode": NEW_VALUE}`.
The possible values are: `momentary`, `follow`, `edge`, `button_detached`, `button_activation`, `switch_detached`, `switch_activation`.

### Power-on behavior (enum)
Relay state at startup. Follow requires a wall switch..
Value can be found in the published state on the `power_on_behavior` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_behavior": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior": NEW_VALUE}`.
The possible values are: `off`, `on`, `follow`, `previous`.

### Overload protection (binary)
Value can be found in the published state on the `overload_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"overload_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"overload_protection": NEW_VALUE}`.
If value equals `ON` overload protection is ON, if `OFF` OFF.

### Power limit (numeric)
Value can be found in the published state on the `power_limit` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_limit": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_limit": NEW_VALUE}`.
The minimal value is `1` and the maximum value is `3500`.
The unit of this value is `W`.

### Overvoltage protection (binary)
Value can be found in the published state on the `overvoltage_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"overvoltage_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"overvoltage_protection": NEW_VALUE}`.
If value equals `ON` overvoltage protection is ON, if `OFF` OFF.

### Voltage limit (numeric)
Value can be found in the published state on the `voltage_limit` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"voltage_limit": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"voltage_limit": NEW_VALUE}`.
The minimal value is `110` and the maximum value is `265`.
The unit of this value is `V`.

### Overcurrent protection (binary)
Value can be found in the published state on the `overcurrent_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"overcurrent_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"overcurrent_protection": NEW_VALUE}`.
If value equals `ON` overcurrent protection is ON, if `OFF` OFF.

### Current limit (numeric)
Value can be found in the published state on the `current_limit` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"current_limit": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_limit": NEW_VALUE}`.
The minimal value is `1` and the maximum value is `16`.
The unit of this value is `A`.

### Return web (enum)
Reboot into Web firmware. Zigbee will go offline..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"return_web": NEW_VALUE}`.
The possible values are: `RETURN`.

