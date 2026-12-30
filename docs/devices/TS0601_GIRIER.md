---
title: "Girier TS0601_GIRIER control via MQTT"
description: "Integrate your Girier TS0601_GIRIER via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.666Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Girier TS0601_GIRIER

|     |     |
|-----|-----|
| Model | TS0601_GIRIER  |
| Vendor  | [Girier](/supported-devices/#v=Girier)  |
| Description | Ceiling presence sensor |
| Exposes | occupancy, presence, presence_state, presence_delay, detection_distance |
| Picture | ![Girier TS0601_GIRIER](https://www.zigbee2mqtt.io/images/devices/TS0601_GIRIER.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Occupancy (binary)
Indicates whether the device detected occupancy.
Value can be found in the published state on the `occupancy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` occupancy is ON, if `false` OFF.

### Presence (binary)
Indicates whether the device detected presence.
Value can be found in the published state on the `presence` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` presence is ON, if `false` OFF.

### Presence state (enum)
Presence state reported by the sensor.
Value can be found in the published state on the `presence_state` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `absence`, `presence`, `sensor_close`.

### Presence delay (numeric)
Delay before reporting absence.
Value can be found in the published state on the `presence_delay` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"presence_delay": VALUE}`.
The minimal value is `0` and the maximum value is `1800`.
The unit of this value is `s`.

### Detection distance (numeric)
Maximum enabled detection zone in 0.7 m steps; 0 disables all zones.
Value can be found in the published state on the `detection_distance` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"detection_distance": VALUE}`.
The minimal value is `0` and the maximum value is `7`.
The unit of this value is `m`.

