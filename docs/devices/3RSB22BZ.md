---
title: "Third Reality 3RSB22BZ control via MQTT"
description: "Integrate your Third Reality 3RSB22BZ via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2022-08-01T15:06:58
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Third Reality 3RSB22BZ

|     |     |
|-----|-----|
| Model | 3RSB22BZ  |
| Vendor  | [Third Reality](/supported-devices/#v=Third%20Reality)  |
| Description | Smart button |
| Exposes | battery, cancel_double_click, action |
| Picture | ![Third Reality 3RSB22BZ](https://www.zigbee2mqtt.io/images/devices/3RSB22BZ.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).



## Exposes

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Cancel double click (binary)
When ON, disables double click detection for faster single click response (default: OFF).
Value can be found in the published state on the `cancel_double_click` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"cancel_double_click": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"cancel_double_click": "VALUE"}`.
If value equals `ON` cancel double click is ON, if `OFF` OFF.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `single`, `double`, `hold`, `release`.

