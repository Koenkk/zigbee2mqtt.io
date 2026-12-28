---
title: "Heiman SC6 control via MQTT"
description: "Integrate your Heiman SC6 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.678Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Heiman SC6

|     |     |
|-----|-----|
| Model | SC6  |
| Vendor  | [Heiman](/supported-devices/#v=Heiman)  |
| Description | Smart smoke&CO alarm |
| Exposes | battery, identify, temperature, humidity, illuminance, smoke, battery_low, test, co, fault_state, muted, trigger_selftest, temporary_mute, heartbeat_indicator, interconnectable, smoke_level, smoke_unit, chamber_contamination, link_available, siren_for_automation_only, temperature_offset, target_distance, unoccupied_delay, radar_detection_max_range, illuminance_threshold, sensitivity_level, work_mode, radar_learning, radar_learning_reset, radar_learning_state, preheating, endoflife, alarm_state, reported_packages, rejoin_count, reboot_count |
| Picture | ![Heiman SC6](https://www.zigbee2mqtt.io/images/devices/SC6.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `illuminance_calibration`: Calibrates the illuminance value (percentual offset), takes into effect on next report of device. The value must be a number.

* `co_calibration`: Calibrates the co value (absolute offset), takes into effect on next report of device. The value must be a number.

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`

* `illuminance_raw`: Expose the raw illuminance value. The value must be `true` or `false`


## Exposes

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Humidity (numeric)
Measured relative humidity.
Value can be found in the published state on the `humidity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"humidity": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `%`.

### Illuminance (numeric)
Measured illuminance. 0 = too low to be measured.
Value can be found in the published state on the `illuminance` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `lx`.

### Smoke (binary)
Indicates whether the device detected smoke.
Value can be found in the published state on the `smoke` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` smoke is ON, if `false` OFF.

### Battery low (binary)
Indicates whether the battery of the device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Test (binary)
Indicates whether the device is currently performing a test.
Value can be found in the published state on the `test` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` test is ON, if `false` OFF.

### Co (numeric)
The measured CO level.
Value can be found in the published state on the `co` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"co": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `900`.
The unit of this value is `ppm`.

### Fault state (text)
Device fault status (normal or fault types)..
Value can be found in the published state on the `fault_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"fault_state": ""}`.
It's not possible to write (`/set`) this value.

### Muted (text)
Device mute status (normal or mute types)..
Value can be found in the published state on the `muted` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"muted": ""}`.
It's not possible to write (`/set`) this value.

### Trigger selftest (enum)
Trigger alarm self-check..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"trigger_selftest": "VALUE"}`.
The possible values are: `test`.

### Temporary mute (binary)
Silence the alarm temporarily.
Value can be found in the published state on the `temporary_mute` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temporary_mute": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temporary_mute": VALUE}`.
If value equals `true` temporary mute is ON, if `false` OFF.

### Heartbeat indicator (binary)
Enable/disable the indicator on product.
Value can be found in the published state on the `heartbeat_indicator` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"heartbeat_indicator": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"heartbeat_indicator": VALUE}`.
If value equals `true` heartbeat indicator is ON, if `false` OFF.

### Interconnectable (binary)
used for interconnection automation..
Value can be found in the published state on the `interconnectable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"interconnectable": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` interconnectable is ON, if `false` OFF.

### Smoke level (numeric)
smoke level.
Value can be found in the published state on the `smoke_level` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"smoke_level": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `20`.

### Smoke unit (enum)
smoke level unit.
Value can be found in the published state on the `smoke_unit` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"smoke_unit": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `dB/m`, `%ft OBS`.

### Chamber contamination (enum)
it indicates that how serious the smoke chamber get contaminated..
Value can be found in the published state on the `chamber_contamination` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"chamber_contamination": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `normal`, `light_contamination`, `medium_contamination`, `critical_contamination`.

### Link available (enum)
used for interconnection automation..
Value can be found in the published state on the `link_available` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"link_available": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `inactive`, `smoke_active`, `co_active`, `gas_active`, `heat_active`.

### Siren for automation only (enum)
siren effect.
Value can be found in the published state on the `siren_for_automation_only` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"siren_for_automation_only": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"siren_for_automation_only": "VALUE"}`.
The possible values are: `stop`, `smoke_siren`, `co_siren`.

### Temperature offset (numeric)
used for temperature offset, unit: ℃.
Value can be found in the published state on the `temperature_offset` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_offset": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset": VALUE}`.
The minimal value is `-15` and the maximum value is `15`.

### Target distance (numeric)
The distance of target.
Value can be found in the published state on the `target_distance` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"target_distance": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `1` and the maximum value is `10`.
The unit of this value is `m`.

### Unoccupied delay (numeric)
occupied to unoccupied delay.
Value can be found in the published state on the `unoccupied_delay` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"unoccupied_delay": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"unoccupied_delay": VALUE}`.
The minimal value is `5` and the maximum value is `3600`.
The unit of this value is `s`.

### Radar detection max range (numeric)
The maximum detection range of the radar.
Value can be found in the published state on the `radar_detection_max_range` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"radar_detection_max_range": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"radar_detection_max_range": VALUE}`.
The minimal value is `0` and the maximum value is `6`.
The unit of this value is `m`.

### Illuminance threshold (numeric)
when the illuminance exceeds the threshold, it activates local linkages..
Value can be found in the published state on the `illuminance_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance_threshold": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_threshold": VALUE}`.
The minimal value is `0` and the maximum value is `1000`.
The unit of this value is `lx`.

### Sensitivity level (enum)
The sensitivity of Sensor.
Value can be found in the published state on the `sensitivity_level` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"sensitivity_level": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"sensitivity_level": "VALUE"}`.
The possible values are: `low`, `medium`, `high`.

### Work mode (enum)
occupany sensor work mode.
Value can be found in the published state on the `work_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"work_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"work_mode": "VALUE"}`.
The possible values are: `pir`, `radar`, `pir_and_radar`.

### Radar learning (binary)
Radar learning. Please keep it unoccupied..
Value can be found in the published state on the `radar_learning` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"radar_learning": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"radar_learning": "VALUE"}`.
If value equals `start` radar learning is ON, if `idle` OFF.

### Radar learning reset (binary)
Reset radar learning and restore default parameters..
Value can be found in the published state on the `radar_learning_reset` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"radar_learning_reset": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"radar_learning_reset": "VALUE"}`.
If value equals `reset` radar learning reset is ON, if `idle` OFF.

### Radar learning state (enum)
radar learning state.
Value can be found in the published state on the `radar_learning_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"radar_learning_state": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `normal`, `learning`, `completed`, `failed`.

### Preheating (enum)
It indicates if the sensor is under preheating status.
Value can be found in the published state on the `preheating` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"preheating": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `normal`, `preheating`.

### Endoflife (enum)
It indicates if the sensor expired.
Value can be found in the published state on the `endoflife` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"endoflife": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `normal`, `expires_soon`, `expired`.

### Alarm state (enum)
It indicates the level of alarm states.
Value can be found in the published state on the `alarm_state` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"alarm_state": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `normal`, `prealarm`, `warning_alarm`, `critical_alarm`.

### Reported packages (numeric)
for diagnostic purpose, how many zigbee packages has the reported in a day..
Value can be found in the published state on the `reported_packages` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"reported_packages": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `60000`.

### Rejoin count (numeric)
for diagnostic purpose, how many times has the product rejoined to zigbee network..
Value can be found in the published state on the `rejoin_count` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rejoin_count": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `60000`.

### Reboot count (numeric)
for diagnostic purpose, how many times has the product rebooted..
Value can be found in the published state on the `reboot_count` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"reboot_count": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `60000`.

