---
title: "Senoro Vitrum control via MQTT"
description: "Integrate your Senoro Vitrum via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.062Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Senoro Vitrum

|     |     |
|-----|-----|
| Model | Vitrum  |
| Vendor  | [Senoro](/supported-devices/#v=Senoro)  |
| Description | Window sensor with break-in and vibration alarm |
| Exposes | battery, voltage, alarm_1, alarm_2, opening_state, vibration, setup, magnetic, alarm_siren_duration, alarm_duration, vibration_siren_duration, vibration_alarm_duration, close_signal, vibration_limit, alarm_ack |
| Picture | ![Senoro Vitrum](https://www.zigbee2mqtt.io/images/devices/Vitrum.png) |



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

### Voltage (numeric)
Reported battery voltage in millivolts.
Value can be found in the published state on the `voltage` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"voltage": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `mV`.

### Alarm 1 (binary)
alarm_1: break-in (magnet removed while closed), alarm_2: vibration above vibration_limit.
Value can be found in the published state on the `alarm_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` alarm 1 is ON, if `false` OFF.

### Alarm 2 (binary)
alarm_1: break-in (magnet removed while closed), alarm_2: vibration above vibration_limit.
Value can be found in the published state on the `alarm_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` alarm 2 is ON, if `false` OFF.

### Opening state (enum)
Opening state, *_estimated: light barrier blinded, position estimated from accelerometer and magnet.
Value can be found in the published state on the `opening_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"opening_state": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `closed`, `open`, `tilted`, `unknown`, `closed_estimated`, `open_estimated`, `tilted_estimated`.

### Vibration (numeric)
Last vibration event magnitude.
Value can be found in the published state on the `vibration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"vibration": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.

### Setup (binary, mode endpoint)
Device is in setup mode (higher poll frequency).
Value can be found in the published state on the `setup_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"setup_mode": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` setup is ON, if `false` OFF.

### Magnetic (binary, status endpoint)
Magnetic sensor (window-closed reed switch).
Value can be found in the published state on the `magnetic_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"magnetic_status": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` magnetic is ON, if `false` OFF.

### Alarm siren duration (numeric)
Alarm siren duration (0 = off, 5..120 s).
Value can be found in the published state on the `alarm_siren_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"alarm_siren_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"alarm_siren_duration": VALUE}`.
The minimal value is `0` and the maximum value is `120`.
The unit of this value is `s`.

### Alarm duration (numeric)
Alarm state hold duration.
Value can be found in the published state on the `alarm_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"alarm_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"alarm_duration": VALUE}`.
The minimal value is `0` and the maximum value is `600`.
The unit of this value is `s`.

### Vibration siren duration (numeric)
Vibration siren duration (0 = off, 5..120 s).
Value can be found in the published state on the `vibration_siren_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"vibration_siren_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"vibration_siren_duration": VALUE}`.
The minimal value is `0` and the maximum value is `120`.
The unit of this value is `s`.

### Vibration alarm duration (numeric)
Vibration alarm state hold duration.
Value can be found in the published state on the `vibration_alarm_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"vibration_alarm_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"vibration_alarm_duration": VALUE}`.
The minimal value is `0` and the maximum value is `600`.
The unit of this value is `s`.

### Close signal (binary)
Beep when the window is closed.
Value can be found in the published state on the `close_signal` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"close_signal": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"close_signal": VALUE}`.
If value equals `true` close signal is ON, if `false` OFF.

### Vibration limit (numeric)
Vibration alarm threshold (0 = off, 30..100).
Value can be found in the published state on the `vibration_limit` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"vibration_limit": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"vibration_limit": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### Alarm ack (enum)
Acknowledge / silence the currently active alarm.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"alarm_ack": "VALUE"}`.
The possible values are: `ack`.

