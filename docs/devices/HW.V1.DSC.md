---
title: "Loocam HW.V1.DSC control via MQTT"
description: "Integrate your Loocam HW.V1.DSC via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:18.006Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Loocam HW.V1.DSC

|     |     |
|-----|-----|
| Model | HW.V1.DSC  |
| Vendor  | [Loocam](/supported-devices/#v=Loocam)  |
| Description | Door and window sensor |
| Exposes | contact, battery_low |
| Picture | ![Loocam HW.V1.DSC](https://www.zigbee2mqtt.io/images/devices/HW.V1.DSC.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->




## Exposes

### Contact (binary)
Indicates whether the device is opened or closed.
Value can be found in the published state on the `contact` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `false` contact is ON, if `true` OFF.

### Battery low (binary)
Indicates whether the battery of the device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

