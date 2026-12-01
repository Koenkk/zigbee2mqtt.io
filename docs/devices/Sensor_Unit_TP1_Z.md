---
title: "AsteroID Sensor Unit TP1 Z control via MQTT"
description: "Integrate your AsteroID Sensor Unit TP1 Z via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.606Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# AsteroID Sensor Unit TP1 Z

|     |     |
|-----|-----|
| Model | Sensor Unit TP1 Z  |
| Vendor  | [AsteroID](/supported-devices/#v=AsteroID)  |
| Description | Temperature and pressure sensor with display |
| Exposes | temperature, pressure, sensor_status, temperature_offset, pressure_offset, display, reset_pairing |
| Picture | ![AsteroID Sensor Unit TP1 Z](https://www.zigbee2mqtt.io/images/devices/Sensor-Unit-TP1-Z.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `pressure_calibration`: Calibrates the pressure value (absolute offset), takes into effect on next report of device. The value must be a number.

* `pressure_precision`: Number of digits after decimal point for pressure, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Pressure (numeric)
The measured liquid pressure.
Value can be found in the published state on the `pressure` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"pressure": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `hPa`.

### Sensor status (binary)
XDB401 connection status.
Value can be found in the published state on the `sensor_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"sensor_status": ""}`.
It's not possible to write (`/set`) this value.
If value equals `OK` sensor status is ON, if `ERROR` OFF.

### Temperature offset (numeric, 1 endpoint)
Temperature offset.
Value can be found in the published state on the `temperature_offset_1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_offset_1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset_1": VALUE}`.
The minimal value is `-10` and the maximum value is `10`.
The unit of this value is `°C`.

### Pressure offset (numeric, 2 endpoint)
Pressure offset.
Value can be found in the published state on the `pressure_offset_2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"pressure_offset_2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pressure_offset_2": VALUE}`.
The minimal value is `-0.5` and the maximum value is `0.5`.
The unit of this value is `bar`.

### Display (binary, 1 endpoint)
Display on/off.
Value can be found in the published state on the `display_1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"display_1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"display_1": "VALUE"}`.
If value equals `ON` display is ON, if `OFF` OFF.

### Reset pairing (enum, 2 endpoint)
Reset Zigbee pairing (device leaves the network).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reset_pairing_2": "VALUE"}`.
The possible values are: `RESET`.

