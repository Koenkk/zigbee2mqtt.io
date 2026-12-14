---
title: "Heiman HS9MS-E control via MQTT"
description: "Integrate your Heiman HS9MS-E via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-04-30T19:57:27
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Heiman HS9MS-E

|     |     |
|-----|-----|
| Model | HS9MS-E  |
| Vendor  | [Heiman](/supported-devices/#v=Heiman)  |
| Description | Smart motion sensor |
| Exposes | camera_status, occupancy, tamper, battery_low, ambient_light, battery, pir_sensitivity_level, sensor_armed, illuminance_threshold, camera_active_trigger, camera_test_trigger, camera_ready, camera_mode, camera_image_size, camera_video_duration, camera_subtype, camera_capture_method, camera_capture_interval, picture_quantity, picture_quality, zone_capture_mode, camera_init_qp, camera_day_night_mode, camera_flip, camera_mirror, flash_light_brightness, camera_osd_enable, camera_osd_text, camera_video_codec, camera_frame_rate, camera_bit_rate, camera_gop, camera_audio_enable, camera_rtsp_user, camera_rtsp_password, wifi_ssid, wifi_password, wifi_ssid_candidate, wifi_password_candidate, server_url, server_url_candidate, server_port, wifi_status, wifi_candidate_status, wifi_rssi, wifi_provisioning_status, server_status, server_candidate_status, auth_token, mcu_software_version |
| Picture | ![Heiman HS9MS-E](https://www.zigbee2mqtt.io/images/devices/HS9MS-E.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->




## Exposes

### Camera status (text)
Raw 9-byte camera status in hexadecimal.
Value can be found in the published state on the `camera_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_status": ""}`.
It's not possible to write (`/set`) this value.

### Occupancy (binary)
Indicates whether the device detected occupancy.
Value can be found in the published state on the `occupancy` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` occupancy is ON, if `false` OFF.

### Tamper (binary)
Indicates whether the device is tampered.
Value can be found in the published state on the `tamper` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` tamper is ON, if `false` OFF.

### Battery low (binary)
Indicates whether the battery of the device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Ambient light (numeric)
ambient illuminance in lux.
Value can be found in the published state on the `ambient_light` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"ambient_light": ""}`.
It's not possible to write (`/set`) this value.
The unit of this value is `Lx`.

### Battery (numeric)
Remaining battery in %.
Value can be found in the published state on the `battery` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"battery": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Pir sensitivity level (enum)
The sensitivity of PIR Sensor.
Value can be found in the published state on the `pir_sensitivity_level` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"pir_sensitivity_level": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pir_sensitivity_level": "VALUE"}`.
The possible values are: `disabled`, `low`, `medium`, `high`.

### Sensor armed (binary)
armed.
Value can be found in the published state on the `sensor_armed` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"sensor_armed": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"sensor_armed": "VALUE"}`.
If value equals `Armed` sensor armed is ON, if `Disarmed` OFF.

### Illuminance threshold (numeric)
when the illuminance exceeds the threshold, it activates local linkages..
Value can be found in the published state on the `illuminance_threshold` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"illuminance_threshold": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"illuminance_threshold": VALUE}`.
The minimal value is `0` and the maximum value is `1000`.
The unit of this value is `Lx`.

### Camera active trigger (enum)
Trigger the camera to take a picture..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_active_trigger": "VALUE"}`.
The possible values are: `active`.

### Camera test trigger (enum)
Trigger camera and wifi/server connection test..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_test_trigger": "VALUE"}`.
The possible values are: `test`.

### Camera ready (enum)
Camera readiness status.
Value can be found in the published state on the `camera_ready` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_ready": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `unavailable`, `low_power`, `normal`, `advanced`.

### Camera mode (enum)
Camera operating mode.
Value can be found in the published state on the `camera_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_mode": "VALUE"}`.
The possible values are: `capture`, `video`, `ota`.

### Camera image size (numeric)
Image size: 0 640x360, 1 640x480, 2 1280x720, 3 960x1080, 4 1920x1080; takes effect on next start.
Value can be found in the published state on the `camera_image_size` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_image_size": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_image_size": VALUE}`.
The minimal value is `0` and the maximum value is `4`.

### Camera video duration (numeric)
Video runtime; takes effect on next start.
Value can be found in the published state on the `camera_video_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_video_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_video_duration": VALUE}`.
The minimal value is `1` and the maximum value is `600`.
The unit of this value is `s`.

### Camera subtype (numeric)
Subtype: capture 0 JPEG / 1 H.265; video 0 RTSP / 1 HTTP JPEG; OTA 0 APP / 1 firmware.
Value can be found in the published state on the `camera_subtype` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_subtype": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_subtype": VALUE}`.
The minimal value is `0` and the maximum value is `1`.

### Camera capture method (enum)
Capture method (capture mode only).
Value can be found in the published state on the `camera_capture_method` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_capture_method": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_capture_method": "VALUE"}`.
The possible values are: `aov`, `normal`.

### Camera capture interval (numeric)
Capture interval; AOV requires at least 1 second, 0 means no additional wait in Normal or HTTP JPEG mode.
Value can be found in the published state on the `camera_capture_interval` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_capture_interval": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_capture_interval": VALUE}`.
The minimal value is `0` and the maximum value is `2147483`.
The unit of this value is `s`.

### Picture quantity (numeric)
picture quantity.
Value can be found in the published state on the `picture_quantity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"picture_quantity": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"picture_quantity": VALUE}`.
The minimal value is `1` and the maximum value is `20`.

### Picture quality (numeric)
picture quality.
Value can be found in the published state on the `picture_quality` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"picture_quality": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"picture_quality": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### Zone capture mode (numeric)
Zone capture mode.
Value can be found in the published state on the `zone_capture_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"zone_capture_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"zone_capture_mode": VALUE}`.
The minimal value is `0` and the maximum value is `255`.

### Camera init qp (numeric)
Initial QP (capture mode only).
Value can be found in the published state on the `camera_init_qp` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_init_qp": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_init_qp": VALUE}`.
The minimal value is `0` and the maximum value is `100`.

### Camera day night mode (enum)
Camera day/night mode.
Value can be found in the published state on the `camera_day_night_mode` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_day_night_mode": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_day_night_mode": "VALUE"}`.
The possible values are: `day_color`, `day_black_and_white`, `night_color`, `night_black_and_white`.

### Camera flip (binary)
Flip camera image vertically.
Value can be found in the published state on the `camera_flip` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_flip": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_flip": VALUE}`.
If value equals `true` camera flip is ON, if `false` OFF.

### Camera mirror (binary)
Mirror camera image horizontally.
Value can be found in the published state on the `camera_mirror` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_mirror": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_mirror": VALUE}`.
If value equals `true` camera mirror is ON, if `false` OFF.

### Flash light brightness (numeric)
Camera flash brightness.
Value can be found in the published state on the `flash_light_brightness` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"flash_light_brightness": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"flash_light_brightness": VALUE}`.
The minimal value is `0` and the maximum value is `255`.

### Camera osd enable (binary)
Enable camera on-screen display.
Value can be found in the published state on the `camera_osd_enable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_osd_enable": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_osd_enable": VALUE}`.
If value equals `true` camera osd enable is ON, if `false` OFF.

### Camera osd text (text)
OSD text: printable ASCII and newlines, up to 64 bytes; empty when OSD is disabled.
Value can be found in the published state on the `camera_osd_text` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_osd_text": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_osd_text": "VALUE"}`.

### Camera video codec (enum)
Video codec (RTSP only).
Value can be found in the published state on the `camera_video_codec` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_video_codec": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_video_codec": "VALUE"}`.
The possible values are: `h264`, `h265`.

### Camera frame rate (numeric)
Video frame rate (RTSP only; reference value 15).
Value can be found in the published state on the `camera_frame_rate` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_frame_rate": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_frame_rate": VALUE}`.
The minimal value is `1` and the maximum value is `30`.
The unit of this value is `fps`.

### Camera bit rate (numeric)
Video bit rate (RTSP only; reference value 2048).
Value can be found in the published state on the `camera_bit_rate` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_bit_rate": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_bit_rate": VALUE}`.
The minimal value is `1` and the maximum value is `65535`.
The unit of this value is `kbps`.

### Camera gop (numeric)
GOP length in frames (RTSP only; reference value 15).
Value can be found in the published state on the `camera_gop` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_gop": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_gop": VALUE}`.
The minimal value is `1` and the maximum value is `65535`.

### Camera audio enable (binary)
Enable camera audio.
Value can be found in the published state on the `camera_audio_enable` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_audio_enable": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_audio_enable": VALUE}`.
If value equals `true` camera audio enable is ON, if `false` OFF.

### Camera rtsp user (text)
Camera RTSP user name (1–32 bytes).
Value can be found in the published state on the `camera_rtsp_user` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_rtsp_user": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_rtsp_user": "VALUE"}`.

### Camera rtsp password (text)
Camera RTSP password (1–64 bytes).
Value can be found in the published state on the `camera_rtsp_password` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"camera_rtsp_password": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"camera_rtsp_password": "VALUE"}`.

### Wifi ssid (text)
Name of the current Wi-Fi network (SSID; up to 32 bytes).
Value can be found in the published state on the `wifi_ssid` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_ssid": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wifi_ssid": "VALUE"}`.

### Wifi password (text)
Password for the current Wi-Fi network (up to 64 bytes).
Value can be found in the published state on the `wifi_password` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_password": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wifi_password": "VALUE"}`.

### Wifi ssid candidate (text)
Name of the candidate Wi-Fi network (SSID; up to 32 bytes).
Value can be found in the published state on the `wifi_ssid_candidate` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_ssid_candidate": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wifi_ssid_candidate": "VALUE"}`.

### Wifi password candidate (text)
Password for the candidate Wi-Fi network (up to 32 bytes).
Value can be found in the published state on the `wifi_password_candidate` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_password_candidate": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wifi_password_candidate": "VALUE"}`.

### Server url (text)
URL of the current camera server (up to 251 bytes).
Value can be found in the published state on the `server_url` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"server_url": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"server_url": "VALUE"}`.

### Server url candidate (text)
URL of the candidate camera server (up to 251 bytes).
Value can be found in the published state on the `server_url_candidate` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"server_url_candidate": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"server_url_candidate": "VALUE"}`.

### Server port (numeric)
Port of the camera server (0–65535).
Value can be found in the published state on the `server_port` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"server_port": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"server_port": VALUE}`.
The minimal value is `0` and the maximum value is `65535`.

### Wifi status (enum)
wifi status.
Value can be found in the published state on the `wifi_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `unconfigurated`, `unconnected`, `connected`, `connection_timeout`.

### Wifi candidate status (enum)
wifi candidate status.
Value can be found in the published state on the `wifi_candidate_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_candidate_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `unconfigurated`, `unconnected`, `connected`, `connection_timeout`.

### Wifi rssi (numeric)
wifi rssi.
Value can be found in the published state on the `wifi_rssi` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_rssi": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wifi_rssi": VALUE}`.
The minimal value is `-128` and the maximum value is `127`.
The unit of this value is `dBm`.

### Wifi provisioning status (numeric)
Wi-Fi provisioning status.
Value can be found in the published state on the `wifi_provisioning_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"wifi_provisioning_status": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"wifi_provisioning_status": VALUE}`.
The minimal value is `0` and the maximum value is `255`.

### Server status (enum)
server status.
Value can be found in the published state on the `server_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"server_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `unconfigurated`, `unconnected`, `connected`, `api_timeout`.

### Server candidate status (enum)
server candidate status.
Value can be found in the published state on the `server_candidate_status` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"server_candidate_status": ""}`.
It's not possible to write (`/set`) this value.
The possible values are: `unconfigurated`, `unconnected`, `connected`, `api_timeout`.

### Auth token (text)
Camera server authentication token.
Value can be found in the published state on the `auth_token` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"auth_token": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"auth_token": "VALUE"}`.

### Mcu software version (numeric)
version of mcu.
Value can be found in the published state on the `mcu_software_version` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"mcu_software_version": ""}`.
It's not possible to write (`/set`) this value.
The minimal value is `0` and the maximum value is `255`.

