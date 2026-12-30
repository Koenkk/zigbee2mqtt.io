---
title: "Tuya SPM02 control via MQTT"
description: "Integrate your Tuya SPM02 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2023-08-01T15:13:29
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tuya SPM02

|     |     |
|-----|-----|
| Model | SPM02  |
| Vendor  | [Tuya](/supported-devices/#v=Tuya)  |
| Description | Smart energy monitor for 3P+N system |
| Exposes | voltage_X, voltage_Y, voltage_Z, power_X, power_Y, power_Z, current_X, current_Y, current_Z, energy, produced_energy, energy_reset, over_current_threshold, over_current_alarm, unbalanced_load_threshold, unbalanced_load_alarm, over_voltage_threshold, over_voltage_alarm, under_voltage_threshold, under_voltage_alarm, phase_loss_alarm, reverse_energy_alarm, device_locating, faults |
| Picture | ![Tuya SPM02](https://www.zigbee2mqtt.io/images/devices/SPM02.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Voltage X (numeric)
Measured electrical potential value (phase X).
Value can be found in the published state on the `voltage_X` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `V`.

### Voltage Y (numeric)
Measured electrical potential value (phase Y).
Value can be found in the published state on the `voltage_Y` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `V`.

### Voltage Z (numeric)
Measured electrical potential value (phase Z).
Value can be found in the published state on the `voltage_Z` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `V`.

### Power X (numeric)
Instantaneous measured power (phase X).
Value can be found in the published state on the `power_X` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Power Y (numeric)
Instantaneous measured power (phase Y).
Value can be found in the published state on the `power_Y` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Power Z (numeric)
Instantaneous measured power (phase Z).
Value can be found in the published state on the `power_Z` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Current X (numeric)
Instantaneous measured electrical current (phase X).
Value can be found in the published state on the `current_X` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Current Y (numeric)
Instantaneous measured electrical current (phase Y).
Value can be found in the published state on the `current_Y` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Current Z (numeric)
Instantaneous measured electrical current (phase Z).
Value can be found in the published state on the `current_Z` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Energy (numeric)
Total forward active energy.
Value can be found in the published state on the `energy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Produced energy (numeric)
Total reverse active energy.
Value can be found in the published state on the `produced_energy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Energy reset (enum)
Set the energy measurements to zero.
Value can be found in the published state on the `energy_reset` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"energy_reset": "VALUE"}`.
The possible values are: `RESET`.

### Over current threshold (numeric)
Value can be found in the published state on the `over_current_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_threshold": VALUE}`.
The minimal value is `1` and the maximum value is `63`.
The unit of this value is `A`.

### Over current alarm (binary)
Value can be found in the published state on the `over_current_alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_alarm": "VALUE"}`.
If value equals `ON` over current alarm is ON, if `OFF` OFF.

### Unbalanced load threshold (numeric)
Value can be found in the published state on the `unbalanced_load_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"unbalanced_load_threshold": VALUE}`.
The minimal value is `1` and the maximum value is `100`.
The unit of this value is `%`.

### Unbalanced load alarm (binary)
Value can be found in the published state on the `unbalanced_load_alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"unbalanced_load_alarm": "VALUE"}`.
If value equals `ON` unbalanced load alarm is ON, if `OFF` OFF.

### Over voltage threshold (numeric)
Value can be found in the published state on the `over_voltage_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_threshold": VALUE}`.
The minimal value is `220` and the maximum value is `280`.
The unit of this value is `V`.

### Over voltage alarm (binary)
Value can be found in the published state on the `over_voltage_alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_alarm": "VALUE"}`.
If value equals `ON` over voltage alarm is ON, if `OFF` OFF.

### Under voltage threshold (numeric)
Value can be found in the published state on the `under_voltage_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_threshold": VALUE}`.
The minimal value is `100` and the maximum value is `220`.
The unit of this value is `V`.

### Under voltage alarm (binary)
Value can be found in the published state on the `under_voltage_alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_alarm": "VALUE"}`.
If value equals `ON` under voltage alarm is ON, if `OFF` OFF.

### Phase loss alarm (binary)
Value can be found in the published state on the `phase_loss_alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"phase_loss_alarm": "VALUE"}`.
If value equals `ON` phase loss alarm is ON, if `OFF` OFF.

### Reverse energy alarm (binary)
Value can be found in the published state on the `reverse_energy_alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reverse_energy_alarm": "VALUE"}`.
If value equals `ON` reverse energy alarm is ON, if `OFF` OFF.

### Device locating (binary)
Value can be found in the published state on the `device_locating` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"device_locating": "VALUE"}`.
If value equals `ON` device locating is ON, if `OFF` OFF.

### Faults (list)
List of current faults.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"faults": ["short_circuit", "surge", "overload", "leakage_current", "temperature", "fire", "high_power", "self_test", "over_current", "unbalance", "over_voltage", "under_voltage", "miss_phase", "outage", "magnetism", "credit", "no_balance"]}`

