---
title: "HOBEIAN ZG-IR01 control via MQTT"
description: "Integrate your HOBEIAN ZG-IR01 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-05-01T17:24:59
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# HOBEIAN ZG-IR01

|     |     |
|-----|-----|
| Model | ZG-IR01  |
| Vendor  | [HOBEIAN](/supported-devices/#v=HOBEIAN)  |
| Description | Smart IR remote switch |
| Exposes | switch1, switch2, switch3, switch4, switch5, switch6, temperature, humidity, learn_ir_code, learned_ir_code, learned_ir_timings, ir_code_to_send, ir_emitter, switch1_on, switch1_off, switch2_on, switch2_off, switch3_on, switch3_off, switch4_on, switch4_off, switch5_on, switch5_off, switch6_on, switch6_off, temperature_unit, temperature_calibration, humidity_calibration, battery |
| Picture | ![HOBEIAN ZG-IR01](https://www.zigbee2mqtt.io/images/devices/ZG-IR01.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
# Notes
* If you have additional technical problems, please email Technical support at [szalarm@qq.com]

### Learning IR codes stops working
If the device reacts to your remote but `learned_ir_code` doesn't update, check the Zigbee2MQTT log for an error like `Unexpected sequence value (expected: 4041 current: 201)`.

This appears to be a firmware bug. The device keeps a running count that goes up each time it sends or learns an IR code. Once the count goes above 255, the device starts a learning transfer with the full number but continues it with only the low byte (4041 becomes 201). Zigbee2MQTT sees that the numbers don't match and discards the learned code.

To fix it, take the batteries out for about 10 seconds and put them back in, which resets the count. You don't need to pair it again. Learning will stop working again after about 255 more sent or learned codes, so if you send codes often, do this right before learning. Sending IR codes isn't affected.
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`

* `temperature_calibration`: Calibrates the temperature value (absolute offset), takes into effect on next report of device. The value must be a number.

* `temperature_precision`: Number of digits after decimal point for temperature, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`

* `humidity_calibration`: Calibrates the humidity value (absolute offset), takes into effect on next report of device. The value must be a number.

* `humidity_precision`: Number of digits after decimal point for humidity, takes into effect on next report of device. This option can only decrease the precision, not increase it. The value must be a number with a minimum value of `0` and with a maximum value of `3`


## Exposes

### Switch1 (binary)
IR Switch1.
Value can be found in the published state on the `switch1` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch1": "VALUE"}`.
If value equals `ON` switch1 is ON, if `OFF` OFF.

### Switch2 (binary)
IR Switch2.
Value can be found in the published state on the `switch2` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch2": "VALUE"}`.
If value equals `ON` switch2 is ON, if `OFF` OFF.

### Switch3 (binary)
IR Switch3.
Value can be found in the published state on the `switch3` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch3": "VALUE"}`.
If value equals `ON` switch3 is ON, if `OFF` OFF.

### Switch4 (binary)
IR Switch4.
Value can be found in the published state on the `switch4` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch4": "VALUE"}`.
If value equals `ON` switch4 is ON, if `OFF` OFF.

### Switch5 (binary)
IR Switch5.
Value can be found in the published state on the `switch5` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch5": "VALUE"}`.
If value equals `ON` switch5 is ON, if `OFF` OFF.

### Switch6 (binary)
IR Switch6.
Value can be found in the published state on the `switch6` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch6": "VALUE"}`.
If value equals `ON` switch6 is ON, if `OFF` OFF.

### Temperature (numeric)
Measured temperature value.
Value can be found in the published state on the `temperature` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `°C`.

### Humidity (numeric)
Measured relative humidity.
Value can be found in the published state on the `humidity` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

### Learn ir code (binary)
Turn on to learn new IR code .
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"learn_ir_code": "VALUE"}`.
If value equals `ON` learn ir code is ON, if `OFF` OFF.

### Learned ir code (text)
The IR code learned by device.
Value can be found in the published state on the `learned_ir_code` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Learned ir timings (text)
The IR timings learned by device.
Value can be found in the published state on the `learned_ir_timings` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Ir code to send (text)
The IR code to send by device (Firmware ID must be >01062026,Support SmartIR IR code library https://github.com/smartHomeHub/SmartIR/blob/master/docs/CLIMATE.md).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ir_code_to_send": "VALUE"}`.

### Ir emitter (text)
IR emitter feature. IR remote Firmware ID must be Firmware ID>01062026).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"ir_emitter": "VALUE"}`.

### Switch1 on (enum)
Switch 1 on IR code Study and Study status.
Value can be found in the published state on the `switch1_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch1_on": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch1 off (enum)
Switch 1 off IR code Study and Study status.
Value can be found in the published state on the `switch1_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch1_off": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch2 on (enum)
Switch 2 on IR code Study and Study status.
Value can be found in the published state on the `switch2_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch2_on": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch2 off (enum)
Switch 2 off IR code Study and Study status.
Value can be found in the published state on the `switch2_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch2_off": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch3 on (enum)
Switch 3 on IR code Study and Study status.
Value can be found in the published state on the `switch3_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch3_on": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch3 off (enum)
Switch 3 off IR code Study and Study status.
Value can be found in the published state on the `switch3_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch3_off": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch4 on (enum)
Switch 4 on IR code Study and Study status.
Value can be found in the published state on the `switch4_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch4_on": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch4 off (enum)
Switch 4 off IR code Study and Study status.
Value can be found in the published state on the `switch4_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch4_off": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch5 on (enum)
Switch 5 on IR code Study and Study status.
Value can be found in the published state on the `switch5_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch5_on": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch5 off (enum)
Switch 5 off IR code Study and Study status.
Value can be found in the published state on the `switch5_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch5_off": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch6 on (enum)
Switch 6 on IR code Study and Study status.
Value can be found in the published state on the `switch6_on` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch6_on": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Switch6 off (enum)
Switch 6 off IR code Study and Study status.
Value can be found in the published state on the `switch6_off` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"switch6_off": "VALUE"}`.
The possible values are: `study`, `registered`, `unregistered`.

### Temperature unit (enum)
Temperature unit.
Value can be found in the published state on the `temperature_unit` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_unit": "VALUE"}`.
The possible values are: `celsius`, `fahrenheit`.

### Temperature calibration (numeric)
Temperature calibration.
Value can be found in the published state on the `temperature_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"temperature_calibration": VALUE}`.
The minimal value is `-2` and the maximum value is `2`.
The unit of this value is `°C`.

### Humidity calibration (numeric)
Humidity calibration.
Value can be found in the published state on the `humidity_calibration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"humidity_calibration": VALUE}`.
The minimal value is `-30` and the maximum value is `30`.
The unit of this value is `%`.

### Battery (numeric)
Remaining battery in %, can take up to 24 hours before reported.
Value can be found in the published state on the `battery` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

