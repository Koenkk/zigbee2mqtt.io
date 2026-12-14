---
title: "Fontastic _TYST11_yfmeg60f control via MQTT"
description: "Integrate your Fontastic _TYST11_yfmeg60f via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.664Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Fontastic _TYST11_yfmeg60f

|     |     |
|-----|-----|
| Model | _TYST11_yfmeg60f  |
| Vendor  | [Fontastic](/supported-devices/#v=Fontastic)  |
| Description | Thermostat radiator valve |
| Exposes | battery_low, anti_scaling, child_lock, switch (state), schedule_mode, window_detection, climate (local_temperature_calibration, local_temperature, current_heating_setpoint, system_mode), frost_protection, schedule_monday, schedule_tuesday, schedule_wednesday, schedule_thursday, schedule_friday, schedule_saturday, schedule_sunday |
| Picture | ![Fontastic _TYST11_yfmeg60f](https://www.zigbee2mqtt.io/images/devices/_TYST11_yfmeg60f.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "2000". The value must be one of `1970`, `2000`, `off`


## Exposes

### Battery low (binary)
Indicates if the battery of this device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Anti scaling (binary)
Enables/disables bi-weekly anti-scaling feature.
Value can be found in the published state on the `anti_scaling` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"anti_scaling": "VALUE"}`.
If value equals `ON` anti scaling is ON, if `OFF` OFF.

### Child lock (binary)
Enables/disables physical input on the device.
Value can be found in the published state on the `child_lock` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"child_lock": "VALUE"}`.
If value equals `LOCK` child lock is ON, if `UNLOCK` OFF.

### Away mode (switch)
The current state of this switch is in the published state under the `away_mode` property (value is `ON` or `OFF`).
To control this switch publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"away_mode": "ON"}`, `{"away_mode": "OFF"}` or `{"away_mode": "undefined"}`.
It's not possible to read (`/get`) this value.

### Schedule mode (binary)
Enable/disable the heating schedule.
Value can be found in the published state on the `schedule_mode` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"schedule_mode": VALUE}`.
If value equals `true` schedule mode is ON, if `false` OFF.

### Window detection (binary)
Enables/disables window detection.
Value can be found in the published state on the `window_detection` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"window_detection": "VALUE"}`.
If value equals `ON` window detection is ON, if `OFF` OFF.

### Climate 
This climate device supports the following features: `local_temperature_calibration`, `local_temperature`, `current_heating_setpoint`, `system_mode`.
- `current_heating_setpoint`: Temperature setpoint. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"current_heating_setpoint": VALUE}` where `VALUE` is the °C between `5` and `30`. Reading (`/get`) this attribute is not possible.
- `local_temperature`: Current temperature measured on the device (in °C). Reading (`/get`) this attribute is not possible.
- `system_mode`: Mode of this device. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"system_mode": "VALUE"}` where `VALUE` is one of: `off`, `heat`. Reading (`/get`) this attribute is not possible.
- `local_temperature_calibration`: Offset to add/subtract to the local temperature. To control publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"local_temperature_calibration": VALUE}.`The minimal value is `-6` and the maximum value is `6` with a step size of `1`.

### Frost protection (binary)
When Anti-Freezing function is activated, the temperature in the house is kept at 8 °C.When anti-freezing is active, the temperature is kept at 8 °C and the display shows "AF". Press the pair button to cancel..
Value can be found in the published state on the `frost_protection` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"frost_protection": "VALUE"}`.
If value equals `ON` frost protection is ON, if `OFF` OFF.

### Schedule monday (text)
Schedule for monday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_monday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule tuesday (text)
Schedule for tuesday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_tuesday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule wednesday (text)
Schedule for wednesday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_wednesday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule thursday (text)
Schedule for thursday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_thursday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule friday (text)
Schedule for friday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_friday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule saturday (text)
Schedule for saturday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_saturday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Schedule sunday (text)
Schedule for sunday, example: "00:00/20.0 08:00/16.0 18:00/20.0 22:00/16.0".
Value can be found in the published state on the `schedule_sunday` property.
It's not possible to read (`/get`) or write (`/set`) this value.

