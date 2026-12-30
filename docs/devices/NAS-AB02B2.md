---
title: "NEO NAS-AB02B2 control via MQTT"
description: "Integrate your NEO NAS-AB02B2 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2022-01-31T17:42:44
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# NEO NAS-AB02B2

|     |     |
|-----|-----|
| Model | NAS-AB02B2  |
| Vendor  | [NEO](/supported-devices/#v=NEO)  |
| Description | Alarm |
| Exposes | battery_low, alarm, melody, duration, volume, battpercentage |
| Picture | ![NEO NAS-AB02B2](https://www.zigbee2mqtt.io/images/devices/NAS-AB02B2.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Melody names

The `melody` values are numbers. They correspond to these sounds:

1. Für Elise
2. Big Ben
3. Ring ring
4. Lone Ranger
5. Turkish March
6. High pitch siren
7. Red alert
8. Cricket
9. Beep beep
10. Dogs barking
11. Police
12. Chime
13. Phone ring
14. Fire truck
15. Clock chime
16. Alarm clock
17. Psycho
18. Doorbell

### Showing the melody names in Home Assistant

To show names instead of numbers in the Home Assistant `melody` dropdown, override the [discovery payload](../guide/usage/integrations/home_assistant.md#overriding-discovery-properties) of this device in `configuration.yaml` and restart Zigbee2MQTT. Automations that select a melody in Home Assistant then have to use the name, while the MQTT payloads of Zigbee2MQTT keep using the number.

```yaml
devices:
    '0x12345678':
        friendly_name: my_siren
        homeassistant:
            melody:
                options:
                    - Für Elise
                    - Big Ben
                    - Ring ring
                    - Lone Ranger
                    - Turkish March
                    - High pitch siren
                    - Red alert
                    - Cricket
                    - Beep beep
                    - Dogs barking
                    - Police
                    - Chime
                    - Phone ring
                    - Fire truck
                    - Clock chime
                    - Alarm clock
                    - Psycho
                    - Doorbell
                value_template: >-
                    {% set n = ['Für Elise','Big Ben','Ring ring','Lone Ranger','Turkish March','High pitch siren','Red alert','Cricket','Beep beep','Dogs barking','Police','Chime','Phone ring','Fire truck','Clock chime','Alarm clock','Psycho','Doorbell'] -%}
                    {% if 'melody' in value_json and value_json['melody'] is not none %}{{ n[value_json['melody'] | int - 1] }}{% endif %}
                command_template: >-
                    {% set n = ['Für Elise','Big Ben','Ring ring','Lone Ranger','Turkish March','High pitch siren','Red alert','Cricket','Beep beep','Dogs barking','Police','Chime','Phone ring','Fire truck','Clock chime','Alarm clock','Psycho','Doorbell'] -%}
                    {{ n.index(value) + 1 }}
```
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `time_start`: Reply to Tuya-specific time synchronization requests: "1970" - Reply with seconds since 1970/01/01 (recommended, should stop the device from asking), "2000" - Reply with seconds since 2000/01/01 (use if the weekday is wrong with 1970), "off" - Don't reply (use if replying causes too much traffic). Default for this device: "off". The value must be one of `1970`, `2000`, `off`


## Exposes

### Battery low (binary)
Indicates if the battery of this device is almost empty.
Value can be found in the published state on the `battery_low` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` battery low is ON, if `false` OFF.

### Alarm (binary)
Value can be found in the published state on the `alarm` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"alarm": VALUE}`.
If value equals `true` alarm is ON, if `false` OFF.

### Melody (enum)
Value can be found in the published state on the `melody` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"melody": "VALUE"}`.
The possible values are: `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`.

### Duration (numeric)
Value can be found in the published state on the `duration` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"duration": VALUE}`.
The minimal value is `0` and the maximum value is `1800`.
The unit of this value is `s`.

### Volume (enum)
Value can be found in the published state on the `volume` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"volume": "VALUE"}`.
The possible values are: `low`, `medium`, `high`.

### Battpercentage (numeric)
Value can be found in the published state on the `battpercentage` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The unit of this value is `%`.

