---
title: "Tesla SV60_TVR control via MQTT"
description: "Integrate your Tesla SV60_TVR via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.087Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Tesla SV60_TVR

|     |     |
|-----|-----|
| Model | SV60_TVR  |
| Vendor  | [Tesla](/supported-devices/#v=Tesla)  |
| Description | Thermostatic radiator valve |
| Exposes | current_temperature, target_temperature, battery, child_lock, window_check, mode, valve_work_state_raw, window_state_raw, upper_temp, lower_temp, temp_correction, mfg_model, motor_thrust_raw, brightness, screen_orientation, valve_open_degree, switch_wrap, motor_data, vacation_duration, boost_duration, comfort_set_temp, eco_set_temp, antifreeze_set_temp, antifreeze_enabled, temporary_start_time, system_mode_raw, support_features, app_features, app_command_timestamp |
| Picture | ![Tesla SV60_TVR](https://www.zigbee2mqtt.io/images/devices/SV60_TVR.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Current temperature (numeric)
Current measured temperature.
Value can be found in the published state on the `current_temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Target temperature (numeric)
Target temperature.
Value can be found in the published state on the `target_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"target_temperature": VALUE}`.
The minimal value is `5` and the maximum value is `35`.
The unit of this value is `°C`.

### Battery (numeric)
Battery percentage.
Value can be found in the published state on the `battery` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Child lock (binary)
Child lock.
Value can be found in the published state on the `child_lock` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": VALUE}`.
If value equals `true` child lock is ON, if `false` OFF.

### Window check (binary)
Window detection enable.
Value can be found in the published state on the `window_check` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"window_check": VALUE}`.
If value equals `true` window check is ON, if `false` OFF.

### Mode (enum)
Operating mode (auto/on not yet tested).
Value can be found in the published state on the `mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode": "VALUE"}`.
The possible values are: `Standby`, `Anti_forst`, `eco`, `Comfort`, `auto`, `on`.

### Valve work state raw (numeric)
DP3 valve work state: raw enum (0 or 1).
Value can be found in the published state on the `valve_work_state_raw` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Window state raw (numeric)
DP15 window state: raw enum (0 or 1).
Value can be found in the published state on the `window_state_raw` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Upper temp (numeric)
Maximum allowed setpoint.
Value can be found in the published state on the `upper_temp` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"upper_temp": VALUE}`.
The minimal value is `20` and the maximum value is `35`.
The unit of this value is `°C`.

### Lower temp (numeric)
Minimum allowed setpoint.
Value can be found in the published state on the `lower_temp` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"lower_temp": VALUE}`.
The minimal value is `5` and the maximum value is `15`.
The unit of this value is `°C`.

### Temp correction (numeric)
Temperature calibration offset.
Value can be found in the published state on the `temp_correction` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temp_correction": VALUE}`.
The minimal value is `-10` and the maximum value is `10`.
The unit of this value is `°C`.

### Mfg model (text)
Manufacturer model identifier.
Value can be found in the published state on the `mfg_model` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Motor thrust raw (numeric)
DP110 motor thrust: raw enum.
Value can be found in the published state on the `motor_thrust_raw` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Brightness (enum)
Display brightness (DP111).
Value can be found in the published state on the `brightness` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"brightness": "VALUE"}`.
The possible values are: `high`, `mid`, `low`.

### Screen orientation (enum)
Display orientation (DP113).
Value can be found in the published state on the `screen_orientation` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"screen_orientation": "VALUE"}`.
The possible values are: `up`, `down`, `left`, `right`.

### Valve open degree (numeric)
Valve opening percentage.
Value can be found in the published state on the `valve_open_degree` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Switch wrap (numeric)
DP115 switch wrap setting, scaled by 10.
Value can be found in the published state on the `switch_wrap` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Motor data (text)
Raw motor diagnostic string.
Value can be found in the published state on the `motor_data` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Vacation duration (numeric)
Vacation duration.
Value can be found in the published state on the `vacation_duration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"vacation_duration": VALUE}`.
The minimal value is `0` and the maximum value is `364`.
The unit of this value is `days`.

### Boost duration (numeric)
Boost duration.
Value can be found in the published state on the `boost_duration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"boost_duration": VALUE}`.
The minimal value is `0` and the maximum value is `120`.
The unit of this value is `min`.

### Comfort set temp (numeric)
Comfort preset temperature.
Value can be found in the published state on the `comfort_set_temp` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"comfort_set_temp": VALUE}`.
The minimal value is `5` and the maximum value is `35`.
The unit of this value is `°C`.

### Eco set temp (numeric)
Eco preset temperature.
Value can be found in the published state on the `eco_set_temp` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"eco_set_temp": VALUE}`.
The minimal value is `5` and the maximum value is `35`.
The unit of this value is `°C`.

### Antifreeze set temp (numeric)
Antifreeze preset temperature.
Value can be found in the published state on the `antifreeze_set_temp` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"antifreeze_set_temp": VALUE}`.
The minimal value is `0.5` and the maximum value is `35`.
The unit of this value is `°C`.

### Antifreeze enabled (binary)
Antifreeze protection enabled.
Value can be found in the published state on the `antifreeze_enabled` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"antifreeze_enabled": VALUE}`.
If value equals `true` antifreeze enabled is ON, if `false` OFF.

### Temporary start time (numeric)
DP124 temporary start time (raw).
Value can be found in the published state on the `temporary_start_time` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### System mode raw (numeric)
DP127 system mode: raw enum.
Value can be found in the published state on the `system_mode_raw` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Support features (numeric)
DP125 supported feature bitmask.
Value can be found in the published state on the `support_features` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### App features (numeric)
DP126 application feature bitmask.
Value can be found in the published state on the `app_features` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### App command timestamp (numeric)
DP112 app command timestamp (raw).
Value can be found in the published state on the `app_command_timestamp` property.
It's not possible to read (`/get`) or write (`/set`) this value.

