---
title: "Nova Digital MS-TRI-ZB control via MQTT"
description: "Integrate your Nova Digital MS-TRI-ZB via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.737Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Nova Digital MS-TRI-ZB

|     |     |
|-----|-----|
| Model | MS-TRI-ZB  |
| Vendor  | [Nova Digital](/supported-devices/#v=Nova%20Digital)  |
| Description | Smart single-phase 3-channel bidirectional energy meter |
| Exposes | switch (state), voltage, power, energy, produced_energy, temperature, current, power_factor, power_setting, power_alarm |
| Picture | ![Nova Digital MS-TRI-ZB](https://www.zigbee2mqtt.io/images/devices/MS-TRI-ZB.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `voltage_calibration`: Calibrates the voltage value (percentual offset), takes into effect on next report of device. The value must be a number.

* `voltage_precision`: Number of digits after decimal point for voltage, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `power_calibration`: Calibrates the power value (percentual offset), takes into effect on next report of device. The value must be a number.

* `power_precision`: Number of digits after decimal point for power, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `current_calibration`: Calibrates the current value (percentual offset), takes into effect on next report of device. The value must be a number.

* `current_precision`: Number of digits after decimal point for current, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Voltage (numeric)
Measured electrical potential value.
Value can be found in the published state on the `voltage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `V`.

### Power (numeric)
Instantaneous measured power.
Value can be found in the published state on the `power` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Energy (numeric)
Sum of consumed energy.
Value can be found in the published state on the `energy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Produced energy (numeric)
Sum of produced energy.
Value can be found in the published state on the `produced_energy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Current (numeric, l1 endpoint)
Instantaneous measured electrical current.
Value can be found in the published state on the `current_l1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Power (numeric, l1 endpoint)
Instantaneous measured power.
Value can be found in the published state on the `power_l1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Power factor (numeric, l1 endpoint)
Instantaneous measured power factor.
Value can be found in the published state on the `power_factor_l1` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Energy (numeric, l1 endpoint)
Sum of consumed energy.
Value can be found in the published state on the `energy_l1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Produced energy (numeric, l1 endpoint)
Sum of produced energy.
Value can be found in the published state on the `produced_energy_l1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Current (numeric, l2 endpoint)
Instantaneous measured electrical current.
Value can be found in the published state on the `current_l2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Power (numeric, l2 endpoint)
Instantaneous measured power.
Value can be found in the published state on the `power_l2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Power factor (numeric, l2 endpoint)
Instantaneous measured power factor.
Value can be found in the published state on the `power_factor_l2` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Energy (numeric, l2 endpoint)
Sum of consumed energy.
Value can be found in the published state on the `energy_l2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Produced energy (numeric, l2 endpoint)
Sum of produced energy.
Value can be found in the published state on the `produced_energy_l2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Current (numeric, l3 endpoint)
Instantaneous measured electrical current.
Value can be found in the published state on the `current_l3` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Power (numeric, l3 endpoint)
Instantaneous measured power.
Value can be found in the published state on the `power_l3` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Power factor (numeric, l3 endpoint)
Instantaneous measured power factor.
Value can be found in the published state on the `power_factor_l3` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Energy (numeric, l3 endpoint)
Sum of consumed energy.
Value can be found in the published state on the `energy_l3` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Produced energy (numeric, l3 endpoint)
Sum of produced energy.
Value can be found in the published state on the `produced_energy_l3` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Power setting (numeric, l1 endpoint)
Value can be found in the published state on the `power_setting_l1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_setting_l1": VALUE}`.
The minimal value is `0` and the maximum value is `3680`.
The unit of this value is `W`.

### Power setting (numeric, l2 endpoint)
Value can be found in the published state on the `power_setting_l2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_setting_l2": VALUE}`.
The minimal value is `0` and the maximum value is `3680`.
The unit of this value is `W`.

### Power setting (numeric, l3 endpoint)
Value can be found in the published state on the `power_setting_l3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_setting_l3": VALUE}`.
The minimal value is `0` and the maximum value is `3680`.
The unit of this value is `W`.

### Power alarm (binary, l1 endpoint)
Value can be found in the published state on the `power_alarm_l1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` power alarm is ON, if `false` OFF.

### Power alarm (binary, l2 endpoint)
Value can be found in the published state on the `power_alarm_l2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` power alarm is ON, if `false` OFF.

### Power alarm (binary, l3 endpoint)
Value can be found in the published state on the `power_alarm_l3` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` power alarm is ON, if `false` OFF.

