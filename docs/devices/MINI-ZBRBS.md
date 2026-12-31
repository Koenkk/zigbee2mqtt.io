---
title: "SONOFF MINI-ZBRBS control via MQTT"
description: "Integrate your SONOFF MINI-ZBRBS via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2025-09-30T19:37:28
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# SONOFF MINI-ZBRBS

|     |     |
|-----|-----|
| Model | MINI-ZBRBS  |
| Vendor  | [SONOFF](/supported-devices/#v=SONOFF)  |
| Description | Zigbee smart roller shutter switch |
| Exposes | cover (state, position), motor_travel_calibration_action, motor_travel_calibration_status, moving, external_trigger_mode, motor_reversal, manual_calibration_compensation, manual_calibration_compensation_time, single_switch_mode |
| Picture | ![SONOFF MINI-ZBRBS](https://www.zigbee2mqtt.io/images/devices/MINI-ZBRBS.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

- Pairing the device is done by pressing the back button of the device for around 5 seconds. Or in built-in state pressing 5 times rapidly one of the two switches.
- **Automatic calibration** can be triggered via Zigbee2MQTT by setting `motor_travel_calibration_action` to `start_automatic`. Alternatively, it can be initiated physically by holding the device button for around 10 seconds until the LED enters breathing mode; the device will then drive the motor through the full stroke automatically.
- **Manual calibration** via Zigbee2MQTT:
  1. Set `motor_travel_calibration_action` to `start_manual` to begin.
  2. Move the cover to the fully open position, then set `motor_travel_calibration_action` to `manual_2_fully_opened`. The device will automatically start moving the cover toward the closed position.
  3. Once the cover has reached the fully closed (end) position, set `motor_travel_calibration_action` to `manual_3_fully_closed`. Calibration is now complete.
- To reset the calibration, set `motor_travel_calibration_action` to `clear`.
- The current calibration status can be read from `motor_travel_calibration_status` (`Uncalibrated` or `Calibrated`).
- Percentage-based position control (`position`) requires a completed calibration.
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `invert_cover`: Inverts the reported cover position and the state derived from it, false: open=100,close=0, true: open=0,close=100 (default false). The value must be `true` or `false`

* `cover_position_tilt_disable_report`: Do not publish set cover target position as a normal 'position' value (default false). The value must be `true` or `false`


## Exposes

### Cover 
The current state of this cover is in the published state under the `state` property (value is `OPEN` or `CLOSE`).
To control this cover publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "OPEN"}`, `{"state": "CLOSE"}`, `{"state": "STOP"}`.
It's not possible to read (`/get`) this value.
To change the position publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"position": VALUE}` where `VALUE` is a number between `0` and `100`.

### Motor travel calibration action (enum)
Calibrates the motor stroke, or clears the current one..
Value can be found in the published state on the `motor_travel_calibration_action` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"motor_travel_calibration_action": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"motor_travel_calibration_action": "VALUE"}`.
The possible values are: `none`, `start_automatic`, `start_manual`, `clear`, `manual_2_fully_opened`, `manual_3_fully_closed`.

### Motor travel calibration status (enum)
The calibration status of the curtain motor's stroke..
Value can be found in the published state on the `motor_travel_calibration_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"motor_travel_calibration_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `Uncalibrated`, `Calibrated`.

### Moving (enum)
The motor's current operating status, such as forward rotation, reverse rotation, and stop..
Value can be found in the published state on the `moving` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"moving": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `stop`, `forward`, `reverse`.

### External trigger mode (enum)
External trigger mode, which can be one of edge, pulse. The appropriate triggering mode can be selected according to the type of external switch to achieve a better use experience..
Value can be found in the published state on the `external_trigger_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"external_trigger_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"external_trigger_mode": "VALUE"}`.
The possible values are: `edge`, `pulse`.

### Motor reversal (binary)
Reverse the motor direction for both Zigbee commands and external switch controls..
Value can be found in the published state on the `motor_reversal` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"motor_reversal": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"motor_reversal": "VALUE"}`.
If value equals `ON` motor reversal is ON, if `OFF` OFF.

### Manual calibration compensation (binary)
Enable Extra Time in manual calibration mode to add additional runtime when fully opening/closing the blind.
Value can be found in the published state on the `manual_calibration_compensation` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"manual_calibration_compensation": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"manual_calibration_compensation": "VALUE"}`.
If value equals `ON` manual calibration compensation is ON, if `OFF` OFF.

### Manual calibration compensation time (numeric)
Position accuracy with manual calibration may drift slightly over long-term use. Extra Time adds additional runtime to keep the blind opening/closing as expected. When enabled: Actual travel time = Calibrated travel time + Extra time.
Value can be found in the published state on the `manual_calibration_compensation_time` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"manual_calibration_compensation_time": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"manual_calibration_compensation_time": VALUE}`.
The minimal value is `0` and the maximum value is `120`.
The unit of this value is `s`.

### Single switch mode (binary)
Single-button pulse mode: both external switch inputs toggle open/close on a short press, and move the curtain until the switch is released on a long press. Only effective while the external trigger mode is pulse..
Value can be found in the published state on the `single_switch_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"single_switch_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"single_switch_mode": VALUE}`.
If value equals `true` single switch mode is ON, if `false` OFF.

