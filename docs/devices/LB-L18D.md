---
title: "Aqara LB-L18D control via MQTT"
description: "Integrate your Aqara LB-L18D via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-01T14:15:27.081Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Aqara LB-L18D

|     |     |
|-----|-----|
| Model | LB-L18D  |
| Vendor  | [Aqara](/supported-devices/#v=Aqara)  |
| Description | Floor lamp T1 |
| Exposes | identify, light (state, brightness, color_temp, color_temp_startup, color_xy, level_config), power_on_behavior, off_on_duration, on_off_duration, scene, custom_scene, custom_effect, pattern, music_sync, music_sync_effect, music_sync_sensitivity, segment_colors |
| Picture | ![Aqara LB-L18D](https://www.zigbee2mqtt.io/images/devices/LB-L18D.png) |
| White-label | Aqara LB-L18E |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Zone colors
The lamp has 18 zones, zone 1 at the bottom. `segment_colors` sets them in one go; zones that are not listed, or set to black, are switched off:

```json
{"segment_colors": [{"segment": 1, "color": {"r": 255, "g": 0, "b": 0}}, {"segment": 18, "color": {"r": 0, "g": 0, "b": 255}}]}
```

### Scenes
`scene` starts one of the lamp's 48 built-in scenes (0-47); it is empty while none runs, for example after `segment_colors`. The lamp does not report scenes started with its button or the Aqara app. To follow those, set the `scene_poll_interval` option, e.g. to 30 seconds, so Zigbee2MQTT reads the active scene regularly (default -1, disabled).
<!-- Notes END: Do not edit below this line -->


## OTA updates
This device supports OTA updates, for more information see [OTA updates](../guide/usage/ota_updates.md).


## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `identify_timeout`: Sets the duration of the identification procedure in seconds (i.e., how long the device would flash).The value ranges from 1 to 30 seconds (default: 3). The value must be a number with a minimum value of `1` and with a maximum value of `30`

* `transition`: Controls the transition time (in seconds) of on/off, brightness, color temperature (if applicable) and color (if applicable) changes. Defaults to `0` (no transition). The value must be a number with a minimum value of `0`

* `color_sync`: When enabled colors will be synced, e.g. if the light supports both color x/y and color temperature a conversion from color x/y to color temperature will be done when setting the x/y color (default true). The value must be `true` or `false`

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Identify (enum)
Initiate device identification.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"identify": "VALUE"}`.
The possible values are: `identify`.

### Light 
This light supports the following features: `state`, `brightness`, `color_temp`, `color_temp_startup`, `color_xy`, `level_config`.
- `state`: To control the state publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`. To read the state send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.
                
- `brightness`: To control the brightness publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"brightness": VALUE}` where `VALUE` is a number between `0` and `254`. To read the brightness send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"brightness": ""}`.
                
- `color_temp`: To control the color temperature (in reciprocal megakelvin a.k.a. mired scale) publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"color_temp": VALUE}` where `VALUE` is a number between `111` and `500`, the higher the warmer the color. To read the color temperature send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"color_temp": ""}`. Besides the numeric values the following values are accepted: `coolest`, `cool`, `neutral`, `warm`, `warmest`.
                
- `color_temp_startup`: To set the startup color temperature (in reciprocal megakelvin a.k.a. mired scale) publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"color_temp_startup": VALUE}` where `VALUE` is a number between `111` and `500`, the higher the warmer the color. To read the startup color temperature send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"color_temp_startup": ""}`. Besides the numeric values the following values are accepted: `coolest`, `cool`, `neutral`, `warm`, `warmest`, `previous`.
                
- `color_xy`: To control the XY color (CIE 1931 color space) publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"color": {"x": X_VALUE, "y": Y_VALUE}}` (e.g. `{"color":{"x":0.123,"y":0.123}}`). To read the XY color send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"color":{"x":"","y":""}}`. Alternatively it is possible to set the XY color via RGB:
                
  - `{"color": {"r": R, "g": G, "b": B}}` e.g. `{"color":{"r":46,"g":102,"b":150}}`
  - `{"color": {"rgb": "R,G,B"}}` e.g. `{"color":{"rgb":"46,102,150"}}`
  - `{"color": {"hex": HEX}}` e.g. `{"color":{"hex":"#547CFF"}}`

#### On with timed off
When setting the state to ON, it might be possible to specify an automatic shutoff after a certain amount of time. To do this add an additional property `on_time` to the payload which is the time in seconds the state should remain on.
Additionally an `off_wait_time` property can be added to the payload to specify the cooldown time in seconds when the light will not answer to other on with timed off commands.
Support depends on the light firmware. Some devices might require both `on_time` and `off_wait_time` to work
Examples : `{"state" : "ON", "on_time": 300}`, `{"state" : "ON", "on_time": 300, "off_wait_time": 120}`.

#### Transition
For all of the above mentioned features it is possible to do a transition of the value over time. To do this add an additional property `transition` to the payload which is the transition time in seconds.
Examples: `{"brightness":156,"transition":3}`, `{"color_temp":241,"transition":1}`.

#### Moving/stepping
Instead of setting a value (e.g. brightness) directly it is also possible to:
- move: this will automatically move the value over time, to stop send value `stop` or `0`.
- step: this will increment/decrement the current value by the given one.

The direction of move and step can be either up or down, provide a negative value to move/step down, a positive value to move/step up.
To do this send a payload like below to `zigbee2mqtt/FRIENDLY_NAME/set`

**NOTE**: brightness move/step will stop at the minimum brightness and won't turn on the light when it's off. In this case use `brightness_move_onoff`/`brightness_step_onoff`
```js
{
  "brightness_move": -40, // Starts moving brightness down at 40 units per second
  "brightness_move": 0, // Stop moving brightness
  "brightness_step": 40 // Increases brightness by 40
  "color_temp_move": 60, // Starts moving color temperature up at 60 units per second
  "color_temp_move": -40, // Starts moving color temperature down at 40 units per second
  "color_temp_move": "stop", // Stop moving color temperature
  "color_temp_move": "release", // Stop moving color temperature
  "color_temp_move": 0, // Stop moving color temperature
  "color_temp_move": "up", // Move to warmer color temperature at default rate
  "color_temp_move": 1, // Move to warmer color temperature at default rate
  "color_temp_move": "down", // Move to cooler color temperature at default rate
  "color_temp_move": {"rate": 30, "minimum": 150, "maximum": 500}, // Move with custom rate and constraints
  "color_temp_step": 99, // Increase color temperature by 99
}
````

### Power-on behavior (enum)
Controls the behavior when the device is powered on after power loss.
Value can be found in the published state on the `power_on_behavior` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"power_on_behavior": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"power_on_behavior": "VALUE"}`.
The possible values are: `off`, `on`, `toggle`, `previous`.

### Off on duration (numeric)
Duration for light to gradually brighten when turning on.
Value can be found in the published state on the `off_on_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"off_on_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"off_on_duration": VALUE}`.
The minimal value is `0` and the maximum value is `10`.
The unit of this value is `s`.

### On off duration (numeric)
Duration for light to gradually dim when turning off.
Value can be found in the published state on the `on_off_duration` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"on_off_duration": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"on_off_duration": VALUE}`.
The minimal value is `0` and the maximum value is `10`.
The unit of this value is `s`.

### Scene (numeric)
Recall a built-in scene.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene": VALUE}`.
The minimal value is `0` and the maximum value is `255`.

### Custom scene (text)
Static colors as JSON, e.g. {"mode":"stretch","colors":["#ff0000","#00ff00"]}. Modes: stretch (spread evenly, max 8), gradient (same, blended), repeat (one color per bulb, repeated, max 6).
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"custom_scene": "VALUE"}`.

### Custom effect (text)
Effect as JSON, e.g. {"effect":"comet","speed":50,"colors":["#ff0000","#0000ff"]}. Effects: breathing, twinkle, rainbow_fade, color_fade, segment_fade, wave, running_wave, hard_switch, marquee, marquee_2, marquee_fast, marquee_reverse, alternating_dim, color_wipe, comet, comet_reverse, fill; speed 1-100; max 8 colors.
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"custom_effect": "VALUE"}`.

### Pattern (composite)
Own pattern: a layout or an effect, and the first `colors` of the color pickers.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pattern": {"mode": "VALUE", "effect": "VALUE", "speed": VALUE, "colors": VALUE, "color_1": VALUE, "color_2": VALUE, "color_3": VALUE, "color_4": VALUE, "color_5": VALUE, "color_6": VALUE, "color_7": VALUE, "color_8": VALUE}}`
- `mode` (enum): Layout when effect is none allowed values: `stretch`, `gradient`, `repeat`
- `effect` (enum): Effect (none = static) allowed values: `none`, `breathing`, `twinkle`, `rainbow_fade`, `color_fade`, `segment_fade`, `wave`, `running_wave`, `hard_switch`, `marquee`, `marquee_2`, `marquee_fast`, `marquee_reverse`, `alternating_dim`, `color_wipe`, `comet`, `comet_reverse`, `fill`
- `speed` (numeric): Effect speed min value is 1, max value is 100
- `colors` (numeric): Number of colors used min value is 1, max value is 8
- `color_hs` (composite) 
- `color_hs` (composite) 
- `color_hs` (composite) 
- `color_hs` (composite) 
- `color_hs` (composite) 
- `color_hs` (composite) 
- `color_hs` (composite) 
- `color_hs` (composite) 

### Music sync (binary)
Music sync using the built-in microphone.
Value can be found in the published state on the `music_sync` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"music_sync": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"music_sync": "VALUE"}`.
If value equals `ON` music sync is ON, if `OFF` OFF.

### Music sync effect (enum)
Music sync effect.
Value can be found in the published state on the `music_sync_effect` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"music_sync_effect": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"music_sync_effect": "VALUE"}`.
The possible values are: `stretch`, `pulse`, `dash`, `flash`.

### Music sync sensitivity (numeric)
Music sync microphone sensitivity.
Value can be found in the published state on the `music_sync_sensitivity` property.
To read (`/get`) the value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"music_sync_sensitivity": ""}`.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"music_sync_sensitivity": VALUE}`.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Segment colors (list)
Set individual segment colors; segments that are not listed are switched off..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"segment_colors": [{"segment": VALUE, "color": VALUE}]}`
- `segment` (numeric): Segment number (1 is the bottom) min value is 1, max value is 18
- `color` (composite): RGB color object 

