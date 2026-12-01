---
title: "EARU EAYCBM-Z-1P control via MQTT"
description: "Integrate your EARU EAYCBM-Z-1P via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:15:27.119Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# EARU EAYCBM-Z-1P

|     |     |
|-----|-----|
| Model | EAYCBM-Z-1P  |
| Vendor  | [EARU](/supported-devices/#v=EARU)  |
| Description | Smart circuit breaker with energy metering |
| Exposes | switch (state), energy, power, voltage, current, over_current_breaker, over_current_threshold, over_voltage_breaker, over_voltage_threshold, under_voltage_breaker, under_voltage_threshold, leakage_breaker, leakage_threshold, breaker_id |
| Picture | ![EARU EAYCBM-Z-1P](https://www.zigbee2mqtt.io/images/devices/EAYCBM-Z-1P.png) |
| White-label | EARU EAYCBM-Z-2P |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `energy_calibration`: Calibrates the energy value (percentual offset), takes into effect on next report of device. The value must be a number.

* `energy_precision`: Number of digits after decimal point for energy, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `power_calibration`: Calibrates the power value (percentual offset), takes into effect on next report of device. The value must be a number.

* `power_precision`: Number of digits after decimal point for power, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `voltage_calibration`: Calibrates the voltage value (percentual offset), takes into effect on next report of device. The value must be a number.

* `voltage_precision`: Number of digits after decimal point for voltage, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `current_calibration`: Calibrates the current value (percentual offset), takes into effect on next report of device. The value must be a number.

* `current_precision`: Number of digits after decimal point for current, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Switch 
The current state of this switch is in the published state under the `state` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`.
It's not possible to read (`/get`) this value.

### Energy (numeric)
Sum of consumed energy.
Value can be found in the published state on the `energy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kWh`.

### Power (numeric)
Instantaneous measured power.
Value can be found in the published state on the `power` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `W`.

### Voltage (numeric)
Measured electrical potential value.
Value can be found in the published state on the `voltage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `V`.

### Current (numeric)
Instantaneous measured electrical current.
Value can be found in the published state on the `current` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `A`.

### Over current breaker (binary)
Switch off when current exceeds the threshold.
Value can be found in the published state on the `over_current_breaker` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_breaker": "VALUE"}`.
If value equals `ON` over current breaker is ON, if `OFF` OFF.

### Over current threshold (numeric)
Overcurrent threshold.
Value can be found in the published state on the `over_current_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_current_threshold": VALUE}`.
The minimal value is `1` and the maximum value is `63`.
The unit of this value is `A`.

### Over voltage breaker (binary)
Switch off when voltage exceeds the threshold.
Value can be found in the published state on the `over_voltage_breaker` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_breaker": "VALUE"}`.
If value equals `ON` over voltage breaker is ON, if `OFF` OFF.

### Over voltage threshold (numeric)
Overvoltage threshold.
Value can be found in the published state on the `over_voltage_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"over_voltage_threshold": VALUE}`.
The minimal value is `230` and the maximum value is `300`.
The unit of this value is `V`.

### Under voltage breaker (binary)
Switch off when voltage drops below the threshold.
Value can be found in the published state on the `under_voltage_breaker` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_breaker": "VALUE"}`.
If value equals `ON` under voltage breaker is ON, if `OFF` OFF.

### Under voltage threshold (numeric)
Undervoltage threshold.
Value can be found in the published state on the `under_voltage_threshold` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"under_voltage_threshold": VALUE}`.
The minimal value is `80` and the maximum value is `220`.
The unit of this value is `V`.

### Leakage breaker (binary)
Residual current protection enabled (EAYCBM-Z-2P with RCD only).
Value can be found in the published state on the `leakage_breaker` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `ON` leakage breaker is ON, if `OFF` OFF.

### Leakage threshold (numeric)
Residual current trip threshold (EAYCBM-Z-2P with RCD only).
Value can be found in the published state on the `leakage_threshold` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `mA`.

### Breaker id (text)
Breaker identifier.
Value can be found in the published state on the `breaker_id` property.
It's not possible to read (`/get`) or write (`/set`) this value.

