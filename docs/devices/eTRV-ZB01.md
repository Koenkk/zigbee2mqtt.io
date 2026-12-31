---
title: "Rti-Tek eTRV-ZB01 control via MQTT"
description: "Integrate your Rti-Tek eTRV-ZB01 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.054Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Rti-Tek eTRV-ZB01

|     |     |
|-----|-----|
| Model | eTRV-ZB01  |
| Vendor  | [Rti-Tek](/supported-devices/#v=Rti-Tek)  |
| Description | Thermostatic radiator valve |
| Exposes | battery, climate (local_temperature, local_temperature_calibration, occupied_heating_setpoint, system_mode), child_lock, open_window_detection, open_window_status, frost_protection, valve_opening, temperature_control_mode, valve_switching_difference, holiday_duration, boost_duration, screen_direction, screen_brightness, screen_display_duration, low_battery_valve_state, calibrate_valve |
| Picture | ![Rti-Tek eTRV-ZB01](https://www.zigbee2mqtt.io/images/devices/eTRV-ZB01.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `thermostat_unit`: Controls the temperature unit of the thermostat (default celsius). The value must be one of `celsius`, `fahrenheit`


## Exposes

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Climate 
This climate device supports the following features: `local_temperature`, `local_temperature_calibration`, `occupied_heating_setpoint`, `system_mode`.
- `occupied_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"occupied_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `30`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"occupied_heating_setpoint": ""}`.
- `local_temperature`: Current temperature measured on the device (in °C). To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_temperature": ""}`.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `off`, `auto`, `heat`. To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"system_mode": ""}`.
- `local_temperature_calibration`: Offset to add/subtract to the local temperature. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"local_temperature_calibration": VALUE}.`To read send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"local_temperature": ""}`.The minimal value is `-10` and the maximum value is `10` with a step size of `0.1`.

### Child lock (binary)
Child lock.
Value can be found in the published state on the `child_lock` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"child_lock": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": "VALUE"}`.
If value equals `LOCK` child lock is ON, if `UNLOCK` OFF.

### Open window detection (binary)
Open window detection.
Value can be found in the published state on the `open_window_detection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"open_window_detection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"open_window_detection": "VALUE"}`.
If value equals `ON` open window detection is ON, if `OFF` OFF.

### Open window status (enum)
Open window detection state.
Value can be found in the published state on the `open_window_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"open_window_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `not_detected`, `detected`.

### Frost protection (binary)
Frost protection.
Value can be found in the published state on the `frost_protection` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"frost_protection": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_protection": "VALUE"}`.
If value equals `ON` frost protection is ON, if `OFF` OFF.

### Valve opening (numeric)
Current valve opening.
Value can be found in the published state on the `valve_opening` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_opening": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `%`.

### Temperature control mode (enum)
Temperature control algorithm.
Value can be found in the published state on the `temperature_control_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_control_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_control_mode": "VALUE"}`.
The possible values are: `pid`, `on_off`.

### Valve switching difference (numeric)
Valve switching temperature difference (only used in on_off temperature control mode).
Value can be found in the published state on the `valve_switching_difference` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"valve_switching_difference": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"valve_switching_difference": VALUE}`.
The minimal value is `0.5` and the maximum value is `5`.
The unit of this value is `°C`.

### Holiday duration (numeric)
Holiday duration.
Value can be found in the published state on the `holiday_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"holiday_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"holiday_duration": VALUE}`.
The minimal value is `0` and the maximum value is `60`.
The unit of this value is `days`.

### Boost duration (enum)
Boost duration in minutes.
Value can be found in the published state on the `boost_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"boost_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"boost_duration": "VALUE"}`.
The possible values are: `0`, `30`, `60`, `90`, `120`.

### Screen direction (enum)
Screen orientation in degrees (90 and 270 are only supported by the eTRV-602).
Value can be found in the published state on the `screen_direction` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"screen_direction": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"screen_direction": "VALUE"}`.
The possible values are: `0`, `90`, `180`, `270`.

### Screen brightness (enum)
Screen brightness.
Value can be found in the published state on the `screen_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"screen_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"screen_brightness": "VALUE"}`.
The possible values are: `high`, `medium`, `low`.

### Screen display duration (numeric)
Screen display duration.
Value can be found in the published state on the `screen_display_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"screen_display_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"screen_display_duration": VALUE}`.
The minimal value is `5` and the maximum value is `15`.
The unit of this value is `s`.

### Low battery valve state (enum)
Valve opening when the battery is low.
Value can be found in the published state on the `low_battery_valve_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"low_battery_valve_state": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_battery_valve_state": "VALUE"}`.
The possible values are: `0%`, `30%`.

### Calibrate valve (enum)
Start valve travel calibration.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"calibrate_valve": "VALUE"}`.
The possible values are: `start`.

