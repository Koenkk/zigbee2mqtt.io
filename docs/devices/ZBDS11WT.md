---
title: "Nedis ZBDS11WT control via MQTT"
description: "Integrate your Nedis ZBDS11WT via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:18.018Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Nedis ZBDS11WT

|     |     |
|-----|-----|
| Model | ZBDS11WT  |
| Vendor  | [Nedis](/supported-devices/#v=Nedis)  |
| Description | Smart Zigbee smoke sensor |
| Exposes | smoke, battery_state, device_fault |
| Picture | ![Nedis ZBDS11WT](https://www.zigbee2mqtt.io/images/devices/ZBDS11WT.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Smoke (binary)
Indicates whether the device detected smoke.
Value can be found in the published state on the `smoke` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` smoke is ON, if `false` OFF.

### Battery state (enum)
State of the battery.
Value can be found in the published state on the `battery_state` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `low`, `high`.

### Device fault (binary)
Indicates a fault with the device.
Value can be found in the published state on the `device_fault` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` device fault is ON, if `false` OFF.

