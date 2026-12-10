---
title: "Coselig H2-ZB-SW-V1 control via MQTT"
description: "Integrate your Coselig H2-ZB-SW-V1 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:10:59.627Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Coselig H2-ZB-SW-V1

|     |     |
|-----|-----|
| Model | H2-ZB-SW-V1  |
| Vendor  | [Coselig](/supported-devices/#v=Coselig)  |
| Description | Four-channel switch |
| Exposes | mode, action |
| Picture | ![Coselig H2-ZB-SW-V1](https://www.zigbee2mqtt.io/images/devices/H2-ZB-SW-V1.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).



## Exposes

### Mode (enum, ch1 endpoint)
Input mode of the channel.
Value can be found in the published state on the `mode_ch1` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"mode_ch1": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_ch1": "VALUE"}`.
The possible values are: `button_multi`, `button_toggle`, `button_scene`, `rocker_toggle`, `rocker_follow`, `rocker_reverse`.

### Mode (enum, ch2 endpoint)
Input mode of the channel.
Value can be found in the published state on the `mode_ch2` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"mode_ch2": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_ch2": "VALUE"}`.
The possible values are: `button_multi`, `button_toggle`, `button_scene`, `rocker_toggle`, `rocker_follow`, `rocker_reverse`.

### Mode (enum, ch3 endpoint)
Input mode of the channel.
Value can be found in the published state on the `mode_ch3` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"mode_ch3": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_ch3": "VALUE"}`.
The possible values are: `button_multi`, `button_toggle`, `button_scene`, `rocker_toggle`, `rocker_follow`, `rocker_reverse`.

### Mode (enum, ch4 endpoint)
Input mode of the channel.
Value can be found in the published state on the `mode_ch4` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"mode_ch4": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"mode_ch4": "VALUE"}`.
The possible values are: `button_multi`, `button_toggle`, `button_scene`, `rocker_toggle`, `rocker_follow`, `rocker_reverse`.

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `toggle_ch1`, `toggle_ch2`, `toggle_ch3`, `toggle_ch4`, `brightness_move_up_ch1`, `brightness_move_up_ch2`, `brightness_move_up_ch3`, `brightness_move_up_ch4`, `brightness_move_down_ch1`, `brightness_move_down_ch2`, `brightness_move_down_ch3`, `brightness_move_down_ch4`, `brightness_stop_ch1`, `brightness_stop_ch2`, `brightness_stop_ch3`, `brightness_stop_ch4`, `color_temperature_cool_ch1`, `color_temperature_cool_ch2`, `color_temperature_cool_ch3`, `color_temperature_cool_ch4`, `color_temperature_warm_ch1`, `color_temperature_warm_ch2`, `color_temperature_warm_ch3`, `color_temperature_warm_ch4`, `color_temperature_move_cooler_ch1`, `color_temperature_move_cooler_ch2`, `color_temperature_move_cooler_ch3`, `color_temperature_move_cooler_ch4`, `color_temperature_move_warmer_ch1`, `color_temperature_move_warmer_ch2`, `color_temperature_move_warmer_ch3`, `color_temperature_move_warmer_ch4`, `color_temperature_stop_ch1`, `color_temperature_stop_ch2`, `color_temperature_stop_ch3`, `color_temperature_stop_ch4`, `on_ch1`, `on_ch2`, `on_ch3`, `on_ch4`, `off_ch1`, `off_ch2`, `off_ch3`, `off_ch4`, `scene_ch1`, `scene_ch2`, `scene_ch3`, `scene_ch4`.

