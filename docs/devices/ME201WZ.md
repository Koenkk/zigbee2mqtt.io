---
title: "Tuya ME201WZ control via MQTT"
description: "Integrate your Tuya ME201WZ via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2024-11-30T20:27:20
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tuya ME201WZ

|     |     |
|-----|-----|
| Model | ME201WZ  |
| Vendor  | [Tuya](/supported-devices/#v=Tuya)  |
| Description | Water level sensor |
| Exposes | liquid_state, liquid_level_percent, liquid_depth, voltage, max_set, min_set, liquid_depth_max, relay_switch, pump_mode, pump_control, version |
| Picture | ![Tuya ME201WZ](https://www.zigbee2mqtt.io/images/devices/ME201WZ.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
Observations after installing the device (based on [Sigalou's documentation](https://www.sigalou-domotique.fr/je-teste-le-capteur-de-niveau-zigbee-par-ultrasons-me201wz-de-chez-moray))
- "Liquid depth max" is the actual max liquid level (distance from the bottom of the tank to the max level). The comment "Height from sensor to liquid level" is incorrect.
- "Liquid Level %" is relative to "Liquid depth max".
- "Mini set" and "Max set" are both relative to "Installation height".

Example:
- Sensor installation height: 1.70 m (from bottom of tank)
- Max water level: 1.65 m
- Settings:
  - Max set = 97%
  - Mini set = 5%
  - Installation Height = 1.70 m
  - Liquid Max Depth = 1.65 m
- Liquid state = "low" below 0.085 m (8.5 cm) → 1.70 × 0.05
- Liquid state = "high" above 1.65 m → 1.70 × 0.97 (prevents overflow)
- Example reading: water level 1.42 m → sensor reports 1.42 m, 86% (1.65 × 0.86 = 1.419 → 1.42), liquid state = "normal"
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `filter_level_jumps`: Ignore false echoes by dropping levels jumping more than 5 cm, unless read steadily for 12 hours. Leave disabled for small or fast-changing tanks (e.g. filled by a pump) where the level would get stuck. Levels below zero, or above an exposed installation height, are always dropped (default false). The value must be `true` or `false`

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `voltage_calibration`: Calibrates the voltage value (percentual offset), takes into effect on next report of device. The value must be a number.

* `voltage_precision`: Number of digits after decimal point for voltage, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Liquid state (enum)
Liquid level status.
Value can be found in the published state on the `liquid_state` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `low`, `normal`, `high`.

### Liquid level percent (numeric)
Liquid level ratio.
Value can be found in the published state on the `liquid_level_percent` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Liquid depth (numeric)
Liquid depth.
Value can be found in the published state on the `liquid_depth` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `m`.

### Voltage (numeric)
Power supply voltage.
Value can be found in the published state on the `voltage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `V`.

### Max set (numeric)
Liquid maximum percentage.
Value can be found in the published state on the `max_set` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"max_set": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Min set (numeric)
Liquid minimum percentage.
Value can be found in the published state on the `min_set` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"min_set": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Liquid depth max (numeric)
Maximum liquid depth, from the tank bottom up to the full level (the level percentage is relative to it).
Value can be found in the published state on the `liquid_depth_max` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"liquid_depth_max": VALUE}`.
The minimal value is `0.1` and the maximum value is `10`.
The unit of this value is `m`.

### Relay switch (binary)
Value can be found in the published state on the `relay_switch` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"relay_switch": "VALUE"}`.
If value equals `ON` relay switch is ON, if `OFF` OFF.

### Pump mode (enum)
Value can be found in the published state on the `pump_mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pump_mode": "VALUE"}`.
The possible values are: `supply`, `drainage`.

### Pump control (enum)
Value can be found in the published state on the `pump_control` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pump_control": "VALUE"}`.
The possible values are: `auto`, `manual`.

### Version (text)
Value can be found in the published state on the `version` property.
It's not possible to read (`/get`) or write (`/set`) this value.

