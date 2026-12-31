---
title: "Loocam HW.V1.SBC control via MQTT"
description: "Integrate your Loocam HW.V1.SBC via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:18.006Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Loocam HW.V1.SBC

|     |     |
|-----|-----|
| Model | HW.V1.SBC  |
| Vendor  | [Loocam](/supported-devices/#v=Loocam)  |
| Description | Smart button |
| Exposes | battery_low, action |
| Picture | ![Loocam HW.V1.SBC](https://www.zigbee2mqtt.io/images/devices/HW.V1.SBC.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->




## Exposes

### Battery low (binary)
Indicates if the battery of this device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `single`, `double`, `long`.

