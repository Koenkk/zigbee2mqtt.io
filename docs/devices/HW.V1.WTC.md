---
title: "Loocam HW.V1.WTC control via MQTT"
description: "Integrate your Loocam HW.V1.WTC via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:18.006Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Loocam HW.V1.WTC

|     |     |
|-----|-----|
| Model | HW.V1.WTC  |
| Vendor  | [Loocam](/supported-devices/#v=Loocam)  |
| Description | Water leak detector |
| Exposes | water_leak |
| Picture | ![Loocam HW.V1.WTC](https://www.zigbee2mqtt.io/images/devices/HW.V1.WTC.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->




## Exposes

### Water leak (binary)
Indicates whether the device detected a water leak.
Value can be found in the published state on the `water_leak` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` water leak is ON, if `false` OFF.

