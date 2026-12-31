---
title: "Aqara DSKDJ11LM control via MQTT"
description: "Integrate your Aqara DSKDJ11LM via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-12T02:00:00Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Aqara DSKDJ11LM

|     |     |
|-----|-----|
| Model | DSKDJ11LM  |
| Vendor  | [Aqara](/supported-devices/#v=Aqara)  |
| Description | Curtain motor C4 |
| Exposes | cover (state, position), limits_calibration, motor_state, manual_open_close, curtain_speed, calibrated, swap_sides |
| Picture | ![Aqara DSKDJ11LM](https://www.zigbee2mqtt.io/images/devices/DSKDJ11LM.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Pairing
Press and hold the reset button on the motor for about 5 seconds, until the indicator flashes, then release. Permit joining in Zigbee2MQTT before the reset. The Bluetooth remote is paired separately and is not affected by joining a Zigbee network.

### Two sides
The motor drives the left and right panels on their own. There is no combined control, because the two sides can have different travel. In Home Assistant, add a cover group helper with the left and right covers.

100 on a position slider is fully open. 0 is fully closed.

### Calibration
Use this when the window is not in the middle of the wall and the panels should meet at the middle of the window.

1. On that side's limits calibration, choose reset.
2. Move the panel to its outer end of the track. That is fully open. Choose start.
3. Move the panel until its edge is at the middle of the window. That is fully closed. Choose end.

In Home Assistant, reset keeps Open and Close enabled until both ends are saved. Home Assistant otherwise disables Open at 100% and Close at 0%, which blocks calibration while the position is still unknown. Zigbee2MQTT does not disable those buttons.

### Swap sides
Choose swap to exchange which curtain the left and right endpoints drive. Choose swap again to put them back.

The travel limits stay with the endpoint. After one swap, a panel runs the other side's travel and stops in the wrong place. Calibrate both sides again if the swap is kept. Swapping once more puts each panel back on the limits it already had. The action does not keep an on or off state, so Home Assistant will not swap the curtains again on restart.
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `invert_cover`: Inverts the reported cover position and the state derived from it, false: open=100,close=0, true: open=0,close=100 (default false). The value must be `true` or `false`

* `cover_position_tilt_disable_report`: Do not publish set cover target position as a normal 'position' value (default false). The value must be `true` or `false`


## Exposes

### Cover (left endpoint)
The current state of this cover is in the published state under the `state_left` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_left": "OPEN"}`, `{"state_left": "CLOSE"}`, `{"state_left": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position_left": VALUE}` where `VALUE` is a number between `0` and `100`.

### Cover (right endpoint)
The current state of this cover is in the published state under the `state_right` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state_right": "OPEN"}`, `{"state_right": "CLOSE"}`, `{"state_right": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position_right": VALUE}` where `VALUE` is a number between `0` and `100`.

### Limits calibration (enum, left endpoint)
Calibrate the position limits: start = fully open, end = fully closed.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"limits_calibration_left": "VALUE"}`.
The possible values are: `start`, `end`, `reset`.

### Limits calibration (enum, right endpoint)
Calibrate the position limits: start = fully open, end = fully closed.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"limits_calibration_right": "VALUE"}`.
The possible values are: `start`, `end`, `reset`.

### Motor state (enum, left endpoint)
Current status of the curtain (Opening, Closing, Stopped, Blocked).
Value can be found in the published state on the `motor_state_left` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `closing`, `opening`, `stopped`, `blocked`.

### Motor state (enum, right endpoint)
Current status of the curtain (Opening, Closing, Stopped, Blocked).
Value can be found in the published state on the `motor_state_right` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `closing`, `opening`, `stopped`, `blocked`.

### Manual open close (binary)
Gently pull to open/close the curtain automatically.
Value can be found in the published state on the `manual_open_close` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"manual_open_close": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"manual_open_close": "VALUE"}`.
If value equals `ON` manual open close is ON, if `OFF` OFF.

### Curtain speed (numeric)
Speed of curtain movement.
Value can be found in the published state on the `curtain_speed` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"curtain_speed": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"curtain_speed": VALUE}`.
The minimal value is `1` and the maximum value is `100`.
The unit of this value is `%`.

### Calibrated (binary, left endpoint)
Indicates if this device is calibrated.
Value can be found in the published state on the `calibrated_left` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` calibrated is ON, if `false` OFF.

### Calibrated (binary, right endpoint)
Indicates if this device is calibrated.
Value can be found in the published state on the `calibrated_right` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` calibrated is ON, if `false` OFF.

### Swap sides (enum)
Swap the left and right curtain, the limits are not swapped so both sides have to be calibrated again.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"swap_sides": "VALUE"}`.
The possible values are: `swap`.

