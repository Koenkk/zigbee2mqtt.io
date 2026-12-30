---
title: "ShinaSystem HPM-300-WZ control via MQTT"
description: "Integrate your ShinaSystem HPM-300-WZ via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:15:27.094Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# ShinaSystem HPM-300-WZ

|     |     |
|-----|-----|
| Model | HPM-300-WZ  |
| Vendor  | [ShinaSystem](/supported-devices/#v=ShinaSystem)  |
| Description | SiHAS mmWave presence sensor |
| Exposes | occupancy, presence_status, movement_hold_time, occupancy_hold_time, leaving_hold_time, entry_sensitivity, movement_sensitivity, occupancy_sensitivity, led_brightness, last_movement_value, last_occupancy_value, peak_movement_value, peak_occupancy_value, peak_clear |
| Picture | ![ShinaSystem HPM-300-WZ](https://www.zigbee2mqtt.io/images/devices/HPM-300-WZ.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `no_occupancy_since`: Sends a message after the last time no occupancy (occupancy: false) was detected. When setting this for example to [10, 60] a `{"no_occupancy_since": 10}` will be sent after 10 seconds and a `{"no_occupancy_since": 60}` after 60 seconds. The value must be a list of numbers.


## Exposes

### Occupancy (binary)
Indicates whether the device detected occupancy.
Value can be found in the published state on the `occupancy` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"occupancy": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` occupancy is ON, if `false` OFF.

### Presence status (enum)
Current presence status.
Value can be found in the published state on the `presence_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"presence_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `inactive`, `leaving`, `occupied`, `moving`, `offline`.

### Movement hold time (numeric)
Duration for which the moving state is maintained.
Value can be found in the published state on the `movement_hold_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"movement_hold_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"movement_hold_time": VALUE}`.
The minimal value is `5` and the maximum value is `60000`.
The unit of this value is `s`.

### Occupancy hold time (numeric)
Duration for which the occupied state is maintained.
Value can be found in the published state on the `occupancy_hold_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"occupancy_hold_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"occupancy_hold_time": VALUE}`.
The minimal value is `5` and the maximum value is `60000`.
The unit of this value is `s`.

### Leaving hold time (numeric)
Duration for which the leaving state is maintained.
Value can be found in the published state on the `leaving_hold_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"leaving_hold_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"leaving_hold_time": VALUE}`.
The minimal value is `5` and the maximum value is `60000`.
The unit of this value is `s`.

### Entry sensitivity (numeric)
Sensitivity of the initial detection while inactive (lower is more sensitive).
Value can be found in the published state on the `entry_sensitivity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"entry_sensitivity": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"entry_sensitivity": VALUE}`.
The minimal value is `15` and the maximum value is `6000`.

### Movement sensitivity (numeric)
Movement detection sensitivity (lower is more sensitive).
Value can be found in the published state on the `movement_sensitivity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"movement_sensitivity": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"movement_sensitivity": VALUE}`.
The minimal value is `10` and the maximum value is `6000`.

### Occupancy sensitivity (numeric)
Occupancy detection sensitivity (lower is more sensitive).
Value can be found in the published state on the `occupancy_sensitivity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"occupancy_sensitivity": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"occupancy_sensitivity": VALUE}`.
The minimal value is `10` and the maximum value is `6000`.

### Led brightness (numeric)
Status LED brightness.
Value can be found in the published state on the `led_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"led_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"led_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Last movement value (numeric)
Last measured movement value.
Value can be found in the published state on the `last_movement_value` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"last_movement_value": ""}`.
It's not possible to write (`/set`) this value.

### Last occupancy value (numeric)
Last measured occupancy value.
Value can be found in the published state on the `last_occupancy_value` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"last_occupancy_value": ""}`.
It's not possible to write (`/set`) this value.

### Peak movement value (numeric)
Peak measured movement value.
Value can be found in the published state on the `peak_movement_value` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"peak_movement_value": ""}`.
It's not possible to write (`/set`) this value.

### Peak occupancy value (numeric)
Peak measured occupancy value.
Value can be found in the published state on the `peak_occupancy_value` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"peak_occupancy_value": ""}`.
It's not possible to write (`/set`) this value.

### Peak clear (enum)
Reset the peak movement and occupancy values.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"peak_clear": "VALUE"}`.
The possible values are: `clear`.

