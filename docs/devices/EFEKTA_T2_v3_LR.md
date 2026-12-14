---
title: "EfektaLab EFEKTA_T2_v3_LR control via MQTT"
description: "Integrate your EfektaLab EFEKTA_T2_v3_LR via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.658Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# EfektaLab EFEKTA_T2_v3_LR

|     |     |
|-----|-----|
| Model | EFEKTA_T2_v3_LR  |
| Vendor  | [EfektaLab](/supported-devices/#v=EfektaLab)  |
| Description | Temperature smart monitor with two sensors and a signal amplifier, AA batteries |
| Exposes | identify, temperature, resolution, battery, battery_low, lifetime, reading_interval, smart_sleep, tx_radio_power, config_report_enable, comparison_previous_data, enable_temperature, invert_logic_temperature, high_temperature, low_temperature |
| Picture | ![EfektaLab EFEKTA_T2_v3_LR](https://www.zigbee2mqtt.io/images/devices/EFEKTA_T2_v3_LR.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`


## Exposes

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### Temperature (numeric, 1 endpoint)
Measured temperature value.
Value can be found in the published state on the `temperature_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Resolution (enum, 1 endpoint)
Set Bit resolution DS18B20.
Value can be found in the published state on the `resolution_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"resolution_1": "VALUE"}`.
The possible values are: `9 bit`, `10 bit`, `11 bit`, `12 bit`.

### Temperature (numeric, 2 endpoint)
Measured temperature value.
Value can be found in the published state on the `temperature_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Resolution (enum, 2 endpoint)
Set Bit resolution DS18B20.
Value can be found in the published state on the `resolution_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"resolution_2": "VALUE"}`.
The possible values are: `9 bit`, `10 bit`, `11 bit`, `12 bit`.

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Battery low (binary)
Empty battery indicator.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Lifetime (numeric)
Uptime.
Value can be found in the published state on the `lifetime` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `Hours`.

### Reading interval (numeric)
Setting the sensor reading interval in seconds, by default 15 seconds.
Value can be found in the published state on the `reading_interval` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reading_interval": VALUE}`.
The minimal value is `3` and the maximum value is `300`.
The unit of this value is `sec`.

### Smart sleep (binary)
Enable Smart Sleep, short wakeup every 7 seconds.
Value can be found in the published state on the `smart_sleep` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"smart_sleep": "VALUE"}`.
If value equals `ON` smart sleep is ON, if `OFF` OFF.

### Tx radio power (enum)
Set TX Radio Power, dbm.
Value can be found in the published state on the `tx_radio_power` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"tx_radio_power": "VALUE"}`.
The possible values are: `4dbm`, `19dbm`.

### Config report enable (binary)
Enable reporting based on reporting configuration.
Value can be found in the published state on the `config_report_enable` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"config_report_enable": "VALUE"}`.
If value equals `ON` config report enable is ON, if `OFF` OFF.

### Comparison previous data (binary)
Enable сontrol of comparison with previous data.
Value can be found in the published state on the `comparison_previous_data` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"comparison_previous_data": "VALUE"}`.
If value equals `ON` comparison previous data is ON, if `OFF` OFF.

### Enable temperature (binary, 1 endpoint)
Enable Temperature Control.
Value can be found in the published state on the `enable_temperature_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_temperature_1": "VALUE"}`.
If value equals `ON` enable temperature is ON, if `OFF` OFF.

### Invert logic temperature (binary, 1 endpoint)
Invert Logic Temperature Control.
Value can be found in the published state on the `invert_logic_temperature_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_logic_temperature_1": "VALUE"}`.
If value equals `ON` invert logic temperature is ON, if `OFF` OFF.

### High temperature (numeric, 1 endpoint)
Setting High Temperature Border.
Value can be found in the published state on the `high_temperature_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_temperature_1": VALUE}`.
The minimal value is `-40` and the maximum value is `90`.
The unit of this value is `°C`.

### Low temperature (numeric, 1 endpoint)
Setting Low Temperature Border.
Value can be found in the published state on the `low_temperature_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_temperature_1": VALUE}`.
The minimal value is `-40` and the maximum value is `90`.
The unit of this value is `°C`.

### Enable temperature (binary, 2 endpoint)
Enable Temperature Control.
Value can be found in the published state on the `enable_temperature_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_temperature_2": "VALUE"}`.
If value equals `ON` enable temperature is ON, if `OFF` OFF.

### Invert logic temperature (binary, 2 endpoint)
Invert Logic Temperature Control.
Value can be found in the published state on the `invert_logic_temperature_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_logic_temperature_2": "VALUE"}`.
If value equals `ON` invert logic temperature is ON, if `OFF` OFF.

### High temperature (numeric, 2 endpoint)
Setting High Temperature Border.
Value can be found in the published state on the `high_temperature_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_temperature_2": VALUE}`.
The minimal value is `-40` and the maximum value is `90`.
The unit of this value is `°C`.

### Low temperature (numeric, 2 endpoint)
Setting Low Temperature Border.
Value can be found in the published state on the `low_temperature_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_temperature_2": VALUE}`.
The minimal value is `-40` and the maximum value is `90`.
The unit of this value is `°C`.

