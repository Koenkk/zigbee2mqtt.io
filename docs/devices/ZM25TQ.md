---
title: "Zemismart ZM25TQ control via MQTT"
description: "Integrate your Zemismart ZM25TQ via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2024-09-01T12:36:27
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Zemismart ZM25TQ

|     |     |
|-----|-----|
| Model | ZM25TQ  |
| Vendor  | [Zemismart](/supported-devices/#v=Zemismart)  |
| Description | Tubular motor |
| Exposes | cover (state, position), work_state, motor_fault, reverse_direction, motor_working_mode, upper_stroke_limit, middle_stroke_limit, lower_stroke_limit, remote_pairing |
| Picture | ![Zemismart ZM25TQ](https://www.zigbee2mqtt.io/images/devices/ZM25TQ.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `invert_cover`: Inverts the reported cover position and the state derived from it, false: open=100,close=0, true: open=0,close=100 (default false). The value must be `true` or `false`

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Cover 
The current state of this cover is in the published state under the `state` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "OPEN"}`, `{"state": "CLOSE"}`, `{"state": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position": VALUE}` where `VALUE` is a number between `0` and `100`.

### Work state (enum)
Direction of the last movement.
Value can be found in the published state on the `work_state` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `opening`, `closing`.

### Motor fault (binary)
Motor fault, reported while a limit is not set.
Value can be found in the published state on the `motor_fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` motor fault is ON, if `false` OFF.

### Reverse direction (enum)
Reverse the motor direction.
Value can be found in the published state on the `reverse_direction` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reverse_direction": "VALUE"}`.
The possible values are: `forward`, `back`.

### Motor working mode (enum)
Motor operating mode.
Value can be found in the published state on the `motor_working_mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"motor_working_mode": "VALUE"}`.
The possible values are: `continuous`, `intermittently`.

### Upper stroke limit (enum)
Set or Reset the upper stroke limit.
Value can be found in the published state on the `upper_stroke_limit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"upper_stroke_limit": "VALUE"}`.
The possible values are: `SET`, `RESET`.

### Middle stroke limit (enum)
Set or Reset the middle stroke limit.
Value can be found in the published state on the `middle_stroke_limit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"middle_stroke_limit": "VALUE"}`.
The possible values are: `SET`, `RESET`.

### Lower stroke limit (enum)
Set or Reset the lower stroke limit.
Value can be found in the published state on the `lower_stroke_limit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"lower_stroke_limit": "VALUE"}`.
The possible values are: `SET`, `RESET`.

### Remote pairing (enum)
Put the motor in remote pairing mode, then press up on the remote.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"remote_pairing": "VALUE"}`.
The possible values are: `PAIR`.

