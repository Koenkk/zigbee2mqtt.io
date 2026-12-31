---
title: "Tuya TS0601_cover_4 control via MQTT"
description: "Integrate your Tuya TS0601_cover_4 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2023-04-27T17:39:26
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tuya TS0601_cover_4

|     |     |
|-----|-----|
| Model | TS0601_cover_4  |
| Vendor  | [Tuya](/supported-devices/#v=Tuya)  |
| Description | Cover |
| Exposes | cover (state, position), motor_direction, motor_speed, moving, opening_mode, set_upper_limit, set_bottom_limit, factory_reset |
| Picture | ![Tuya TS0601_cover_4](https://www.zigbee2mqtt.io/images/devices/TS0601_cover_4.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Cover 
The current state of this cover is in the published state under the `state` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "OPEN"}`, `{"state": "CLOSE"}`, `{"state": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position": VALUE}` where `VALUE` is a number between `0` and `100`.

### Motor direction (enum)
Motor rotation direction.
Value can be found in the published state on the `motor_direction` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"motor_direction": "VALUE"}`.
The possible values are: `normal`, `reversed`.

### Motor speed (numeric)
Motor speed.
Value can be found in the published state on the `motor_speed` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"motor_speed": VALUE}`.
The minimal value is `0` and the maximum value is `255`.
The unit of this value is `rpm`.

### Moving (enum)
Motor movement, also when using the physical button.
Value can be found in the published state on the `moving` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `UP`, `STOP`, `DOWN`.

### Opening mode (enum)
Opening mode.
Value can be found in the published state on the `opening_mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"opening_mode": "VALUE"}`.
The possible values are: `tilt`, `lift`.

### Set upper limit (enum)
Set the upper limit, to reset limits use factory_reset.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"set_upper_limit": "VALUE"}`.
The possible values are: `SET`.

### Set bottom limit (enum)
Set the bottom limit, to reset limits use factory_reset.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"set_bottom_limit": "VALUE"}`.
The possible values are: `SET`.

### Factory reset (binary)
Factory reset the device.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"factory_reset": VALUE}`.
If value equals `true` factory reset is ON, if `false` OFF.

