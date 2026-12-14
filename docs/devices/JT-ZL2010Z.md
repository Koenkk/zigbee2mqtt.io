---
title: "Zorro Alert JT-ZL2010Z control via MQTT"
description: "Integrate your Zorro Alert JT-ZL2010Z via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:15:27.121Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Zorro Alert JT-ZL2010Z

|     |     |
|-----|-----|
| Model | JT-ZL2010Z  |
| Vendor  | [Zorro Alert](/supported-devices/#v=Zorro%20Alert)  |
| Description | Combustible gas detector |
| Exposes | gas, preheat, fault_alarm, fault, serious_fault, sensor_fault, probe_fault, power_fault, end_of_life |
| Picture | ![Zorro Alert JT-ZL2010Z](https://www.zigbee2mqtt.io/images/devices/JT-ZL2010Z.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Gas (binary)
Indicates whether the device detected gas.
Value can be found in the published state on the `gas` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` gas is ON, if `false` OFF.

### Preheat (binary)
Indicates sensor preheat is active.
Value can be found in the published state on the `preheat` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` preheat is ON, if `false` OFF.

### Fault alarm (binary)
Indicates whether a fault was detected.
Value can be found in the published state on the `fault_alarm` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` fault alarm is ON, if `false` OFF.

### Fault (binary)
Indicates whether a general fault was detected.
Value can be found in the published state on the `fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` fault is ON, if `false` OFF.

### Serious fault (binary)
Indicates whether a serious fault was detected.
Value can be found in the published state on the `serious_fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` serious fault is ON, if `false` OFF.

### Sensor fault (binary)
Indicates whether a sensor fault was detected.
Value can be found in the published state on the `sensor_fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` sensor fault is ON, if `false` OFF.

### Probe fault (binary)
Indicates whether a probe fault was detected.
Value can be found in the published state on the `probe_fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` probe fault is ON, if `false` OFF.

### Power fault (binary)
Indicates whether a power fault was detected.
Value can be found in the published state on the `power_fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` power fault is ON, if `false` OFF.

### End of life (binary)
Indicates whether the sensor has reached its end of life and should be replaced.
Value can be found in the published state on the `end_of_life` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` end of life is ON, if `false` OFF.

