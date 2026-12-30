---
title: "EFEKTA EFEKTA_TH_DUO_Max_LR control via MQTT"
description: "Integrate your EFEKTA EFEKTA_TH_DUO_Max_LR via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.659Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# EFEKTA EFEKTA_TH_DUO_Max_LR

|     |     |
|-----|-----|
| Model | EFEKTA_TH_DUO_Max_LR  |
| Vendor  | [EFEKTA](/supported-devices/#v=EFEKTA)  |
| Description | Smart device with internal and external temperature and humidity sensor, АА batteries |
| Exposes | identify, temperature, humidity, dew_point, air_enthalpy, vpd, temperature_offset, humidity_offset, battery, voltage, battery_low, reading_interval, tx_radio_power, smart_sleep, uptime, config_report_enable, comparison_previous_data, enable_temperature, switching_temperature_sensor, invert_logic_temperature, high_temperature, low_temperature, enable_humidity, switching_humidity_sensor, invert_logic_humidity, high_humidity, low_humidity |
| Picture | ![EFEKTA EFEKTA_TH_DUO_Max_LR](https://www.zigbee2mqtt.io/images/devices/EFEKTA_TH_DUO_Max_LR.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`


## Exposes

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### Temperature (numeric, 1 endpoint)
Temperature measured by the built-in sensor.
Value can be found in the published state on the `temperature_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Humidity (numeric, 1 endpoint)
Humidity measured by the built-in sensor.
Value can be found in the published state on the `humidity_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Dew point (numeric, 1 endpoint)
Dew point calculated from built-in sensor data.
Value can be found in the published state on the `dew_point_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Air enthalpy (numeric, 1 endpoint)
Air enthalpy derived from built-in sensor.
Value can be found in the published state on the `air_enthalpy_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kJ/kg`.

### Vpd (numeric, 1 endpoint)
Vapor Pressure Deficit (VPD) from built-in sensor.
Value can be found in the published state on the `vpd_1` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kPa`.

### Temperature offset (numeric, 1 endpoint)
Offset calibration for the built-in temperature sensor.
Value can be found in the published state on the `temperature_offset_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset_1": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `°C`.

### Humidity offset (numeric, 1 endpoint)
Offset calibration for the built-in humidity sensor.
Value can be found in the published state on the `humidity_offset_1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"humidity_offset_1": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `%`.

### Temperature (numeric, 2 endpoint)
Temperature measured by the external sensor.
Value can be found in the published state on the `temperature_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Humidity (numeric, 2 endpoint)
Humidity measured by the external sensor.
Value can be found in the published state on the `humidity_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Dew point (numeric, 2 endpoint)
Dew point calculated from external sensor data.
Value can be found in the published state on the `dew_point_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Air enthalpy (numeric, 2 endpoint)
Air enthalpy derived from external sensor.
Value can be found in the published state on the `air_enthalpy_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kJ/kg`.

### Vpd (numeric, 2 endpoint)
Vapor Pressure Deficit (VPD) from external sensor.
Value can be found in the published state on the `vpd_2` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `kPa`.

### Temperature offset (numeric, 2 endpoint)
Offset calibration for the external temperature sensor.
Value can be found in the published state on the `temperature_offset_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_offset_2": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `°C`.

### Humidity offset (numeric, 2 endpoint)
Offset calibration for the external humidity sensor.
Value can be found in the published state on the `humidity_offset_2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"humidity_offset_2": VALUE}`.
The minimal value is `-50` and the maximum value is `50`.
The unit of this value is `%`.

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

### Battery low (binary)
Empty battery indicator.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Reading interval (numeric)
Sensor reading interval in seconds (default: 30s).
Value can be found in the published state on the `reading_interval` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"reading_interval": VALUE}`.
The minimal value is `10` and the maximum value is `360`.
The unit of this value is `sec`.

### Tx radio power (enum)
Transmit radio power level (4 dBm or 19 dBm).
Value can be found in the published state on the `tx_radio_power` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"tx_radio_power": "VALUE"}`.
The possible values are: `4dbm`, `19dbm`.

### Smart sleep (binary)
Enable Smart Sleep mode (wake up every 7 seconds).
Value can be found in the published state on the `smart_sleep` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"smart_sleep": "VALUE"}`.
If value equals `ON` smart sleep is ON, if `OFF` OFF.

### Uptime (numeric)
Device uptime in hours.
Value can be found in the published state on the `uptime` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `Hours`.

### Config report enable (binary)
Enable/disable reporting according to the configured intervals.
Value can be found in the published state on the `config_report_enable` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"config_report_enable": "VALUE"}`.
If value equals `ON` config report enable is ON, if `OFF` OFF.

### Comparison previous data (binary)
Enable comparison with previous sensor readings before reporting.
Value can be found in the published state on the `comparison_previous_data` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"comparison_previous_data": "VALUE"}`.
If value equals `ON` comparison previous data is ON, if `OFF` OFF.

### Enable temperature (binary)
Enable temperature monitoring and control logic.
Value can be found in the published state on the `enable_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_temperature": "VALUE"}`.
If value equals `ON` enable temperature is ON, if `OFF` OFF.

### Switching temperature sensor (binary)
Switch between internal and external temperature sensor for control.
Value can be found in the published state on the `switching_temperature_sensor` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switching_temperature_sensor": "VALUE"}`.
If value equals `ON` switching temperature sensor is ON, if `OFF` OFF.

### Invert logic temperature (binary)
Invert the logic for temperature control (e.g., for heating/cooling modes).
Value can be found in the published state on the `invert_logic_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_logic_temperature": "VALUE"}`.
If value equals `ON` invert logic temperature is ON, if `OFF` OFF.

### High temperature (numeric)
High temperature threshold for control actions.
Value can be found in the published state on the `high_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_temperature": VALUE}`.
The minimal value is `-40` and the maximum value is `90`.
The unit of this value is `°C`.

### Low temperature (numeric)
Low temperature threshold for control actions.
Value can be found in the published state on the `low_temperature` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_temperature": VALUE}`.
The minimal value is `-40` and the maximum value is `90`.
The unit of this value is `°C`.

### Enable humidity (binary)
Enable humidity monitoring and control logic.
Value can be found in the published state on the `enable_humidity` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"enable_humidity": "VALUE"}`.
If value equals `ON` enable humidity is ON, if `OFF` OFF.

### Switching humidity sensor (binary)
Switch between internal and external humidity sensor for control.
Value can be found in the published state on the `switching_humidity_sensor` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switching_humidity_sensor": "VALUE"}`.
If value equals `ON` switching humidity sensor is ON, if `OFF` OFF.

### Invert logic humidity (binary)
Invert the logic for humidity control (e.g., for humidifier/dehumidifier modes).
Value can be found in the published state on the `invert_logic_humidity` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"invert_logic_humidity": "VALUE"}`.
If value equals `ON` invert logic humidity is ON, if `OFF` OFF.

### High humidity (numeric)
High humidity threshold for control actions.
Value can be found in the published state on the `high_humidity` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"high_humidity": VALUE}`.
The minimal value is `0` and the maximum value is `99`.
The unit of this value is `%`.

### Low humidity (numeric)
Low humidity threshold for control actions.
Value can be found in the published state on the `low_humidity` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"low_humidity": VALUE}`.
The minimal value is `0` and the maximum value is `99`.
The unit of this value is `%`.

