---
title: "AsteroID Sensor Unit T1 Z control via MQTT"
description: "Integrate your AsteroID Sensor Unit T1 Z via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.606Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# AsteroID Sensor Unit T1 Z

|     |     |
|-----|-----|
| Model | Sensor Unit T1 Z  |
| Vendor  | [AsteroID](/supported-devices/#v=AsteroID)  |
| Description | Temperature sensor |
| Exposes | temperature, sensor_status, temperature_offset, reset_pairing |
| Picture | ![AsteroID Sensor Unit T1 Z](https://www.zigbee2mqtt.io/images/devices/Sensor-Unit-T1-Z.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Sensor status (binary)
DS18B20 connection status.
Value can be found in the published state on the `sensor_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"sensor_status": ""}`.
It's not possible to write (`/set`) this value.
If value equals `OK` sensor status is ON, if `ERROR` OFF.

### Temperature offset (numeric)
Temperature offset.
Value can be found in the published state on the `temperature_offset` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_offset": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset": VALUE}`.
The minimal value is `-10` and the maximum value is `10`.
The unit of this value is `°C`.

### Reset pairing (enum)
Reset Zigbee pairing (device leaves the network).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reset_pairing": "VALUE"}`.
The possible values are: `RESET`.

