---
title: "HOBEIAN ZG-223Z-z control via MQTT"
description: "Integrate your HOBEIAN ZG-223Z-z via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:50.144Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# HOBEIAN ZG-223Z-z

|     |     |
|-----|-----|
| Model | ZG-223Z-z  |
| Vendor  | [HOBEIAN](/supported-devices/#v=HOBEIAN)  |
| Description | Rain and light sensor (pvvx/ZigbeeTLc) |
| Exposes | battery, voltage, rain_level, rain, rain_threshold, rain_hysteresis, rain_remote_control, illuminance, light_level, illuminance_threshold, illuminance_offset, illuminance_maximum, temperature, temperature_calibration, rain_level_calibration, measurement_interval, action |
| Picture | ![HOBEIAN ZG-223Z-z](https://www.zigbee2mqtt.io/images/devices/ZG-223Z-z.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `illuminance_calibration`: Calibrates the illuminance value (percentual offset), takes into effect on next report of device. The value must be a number.

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `illuminance_raw`: Expose the raw illuminance value. The value must be `true` or `false`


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

### Rain level (numeric)
Wetness of the rain sensor plate.
Value can be found in the published state on the `rain_level` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rain_level": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `%`.

### Rain (binary)
Indicates whether rain is detected.
Value can be found in the published state on the `rain` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rain": ""}`.
It's not possible to write (`/set`) this value.
If value equals `true` rain is ON, if `false` OFF.

### Rain threshold (numeric)
Rain level at which rain is detected. Firmware default 50%..
Value can be found in the published state on the `rain_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rain_threshold": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"rain_threshold": VALUE}`.
The minimal value is `30` and the maximum value is `100`.
The unit of this value is `%`.

### Rain hysteresis (numeric)
Rain is detected above threshold + hysteresis and cleared below threshold - hysteresis. Firmware default 2%..
Value can be found in the published state on the `rain_hysteresis` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rain_hysteresis": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"rain_hysteresis": VALUE}`.
The minimal value is `2` and the maximum value is `20`.
The unit of this value is `%`.

### Rain remote control (binary)
Send "on" to bound devices when rain is detected and "off" when it stops. OFF also disables rain detection. Firmware default OFF..
Value can be found in the published state on the `rain_remote_control` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rain_remote_control": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"rain_remote_control": "VALUE"}`.
If value equals `ON` rain remote control is ON, if `OFF` OFF.

### Illuminance (numeric)
Measured illuminance. 0 = too low to be measured.
Value can be found in the published state on the `illuminance` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `lx`.

### Light level (enum)
Illuminance relative to the illuminance threshold.
Value can be found in the published state on the `light_level` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"light_level": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `on_target`, `below_target`, `above_target`, `unknown`.

### Illuminance threshold (numeric)
Illuminance threshold for light_level, 0 disables the check.
Value can be found in the published state on the `illuminance_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance_threshold": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_threshold": VALUE}`.
The minimal value is `0` and the maximum value is `3576000`.
The unit of this value is `lx`.

### Illuminance offset (numeric)
Illuminance sensor zero calibration in raw ADC units.
Value can be found in the published state on the `illuminance_offset` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance_offset": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_offset": VALUE}`.
The minimal value is `0` and the maximum value is `65535`.

### Illuminance maximum (numeric)
Reported illuminance at full scale.
Value can be found in the published state on the `illuminance_maximum` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance_maximum": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_maximum": VALUE}`.
The minimal value is `0` and the maximum value is `65535`.
The unit of this value is `lx`.

### Temperature (numeric)
Temperature of the chip, not of the environment.
Value can be found in the published state on the `temperature` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `°C`.

### Temperature calibration (numeric)
Offset to add/subtract to the reported temperature (default 0°C)..
Value can be found in the published state on the `temperature_calibration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"temperature_calibration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_calibration": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `°C`.

### Rain level calibration (numeric)
Offset to add/subtract to the reported rain level (default 0%)..
Value can be found in the published state on the `rain_level_calibration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"rain_level_calibration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"rain_level_calibration": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `%`.

### Measurement interval (numeric)
Configure sensor measurement interval (default 30 seconds)..
Value can be found in the published state on the `measurement_interval` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"measurement_interval": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"measurement_interval": VALUE}`.
The minimal value is `3` and the maximum value is `60`.
The unit of this value is `s`.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `on`, `off`, `toggle`.

