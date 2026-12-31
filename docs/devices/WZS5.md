---
title: "Skydance WZS5 control via MQTT"
description: "Integrate your Skydance WZS5 via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-04T09:40:07.594Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# Skydance WZS5

|     |     |
|-----|-----|
| Model | WZS5  |
| Vendor  | [Skydance](/supported-devices/#v=Skydance)  |
| Description | Zigbee 3.0 RGB+CCT LED controller |
| Exposes | light (state, brightness, color_temp, color_hs, level_config), effect, scene_data |
| Picture | ![Skydance WZS5](https://www.zigbee2mqtt.io/images/devices/WZS5.png) |
| White-label | Skydance WZ5_dim_2 |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->
## Notes

### Effects
The controller plays effects (Tuya scenes) on its own, Zigbee2MQTT only starts them. Available effects: `rainbow`, `rgb_fade`, `rgb_jump`, `party`, `sunset`, `ocean`, `fireplace`, `police`, `breathe_color`, `breathe_white`, `warm_cold_fade`, `candle_flicker`, `flash_white`.

```json
{"effect": "fireplace"}
```

`{"effect": "stop"}` returns to the static light, setting a color or color temperature also ends the effect.

### Custom effects (`scene_data`)
A custom effect is a hex string in the Tuya cloud scene format: 1 byte scene id, followed by up to 8 steps of 13 bytes each. Spaces are allowed. The scene id is the number of the scene in the Tuya app, the controller does not use it, so any value works (e.g. `06`).

| Bytes | Field | Range |
|---|---|---|
| 1 | speed | 0-100, higher is faster |
| 1 | duration | 0-100 |
| 1 | mode | `01` jump, `02` gradient (`00` static is ignored by the controller) |
| 2 | H (hue) | 0-360 |
| 2 | S (saturation) | 0-1000 |
| 2 | V (color brightness) | 0-1000 |
| 2 | B (white brightness) | 0-1000 |
| 2 | T (white temperature) | 0-1000, 0 = warm |

A color step sets H, S and V and has B = T = 0. A white step has H = S = V = 0 and sets B and T. Gradients look smooth up to a speed of about 50.

Example, red, green and blue fading into each other:

```json
{"scene_data": "06 1e1e02 0000 03e8 03e8 0000 0000 1e1e02 0078 03e8 03e8 0000 0000 1e1e02 00f0 03e8 03e8 0000 0000"}
```

Scenes can also be designed in the Tuya app on a virtual device and copied from the Tuya IoT Platform (device debugging, `scene_data` property).

### Power on behavior
The controller always restores its previous state after a power cut, this can't be changed.
<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `color_sync`: When enabled colors will be synced, e.g. if the light supports both color x/y and color temperature a conversion from color x/y to color temperature will be done when setting the x/y color (default true). The value must be `true` or `false`

* `transition`: Controls the transition time (in seconds) of on/off, brightness, color temperature (if applicable) and color (if applicable) changes. Defaults to `0` (no transition). The value must be a number with a minimum value of `0`

* `state_action`: State actions will also be published as 'action' when true (default false). The value must be `true` or `false`


## Exposes

### Light 
This light supports the following features: `state`, `brightness`, `color_temp`, `color_hs`, `level_config`.
- `state`: To control the state publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "ON"}`, `{"state": "OFF"}` or `{"state": "TOGGLE"}`. To read the state send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"state": ""}`.
                
- `brightness`: To control the brightness publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"brightness": VALUE}` where `VALUE` is a number between `0` and `254`. To read the brightness send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"brightness": ""}`.
                
- `color_temp`: To control the color temperature (in reciprocal megakelvin a.k.a. mired scale) publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"color_temp": VALUE}` where `VALUE` is a number between `153` and `500`, the higher the warmer the color. To read the color temperature send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"color_temp": ""}`. Besides the numeric values the following values are accepted: `coolest`, `cool`, `neutral`, `warm`, `warmest`.
                
- `color_hs`: To control the hue/saturation (color) publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"color": {"hue": HUE, "saturation": SATURATION}}` (e.g. `{"color":{"hue":360,"saturation":100}}`). To read the hue/saturation send a message to `zigbee2mqtt/FRIENDLY_NAME/get` with payload `{"color":{"hue":"","saturation":""}}`. Alternatively it is possible to set the hue/saturation via:
                
  - HSB space (hue, saturation, brightness): `{"color": {"h": H, "s": S, "b": B}}` e.g. `{"color":{"h":360,"s":100,"b":100}}` or `{"color": {"hsb": "H,S,B"}}` e.g. `{"color":{"hsb":"360,100,100"}}`
  - HSV space (hue, saturation, value):`{"color": {"h": H, "s": S, "v": V}}` e.g. `{"color":{"h":360,"s":100,"v":100}}` or `{"color": {"hsv": "H,S,V"}}` e.g. `{"color":{"hsv":"360,100,100"}}`
  - HSL space (hue, saturation, lightness)`{"color": {"h": H, "s": S, "l": L}}` e.g. `{"color":{"h":360,"s":100,"l":100}}` or `{"color": {"hsl": "H,S,L"}}` e.g. `{"color":{"hsl":"360,100,100"}}`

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
  "hue_move": 40, // Starts moving hue up at 40 units per second, will endlessly loop (allowed value range: -255 till 255)
  "hue_step": -90, // Decrease hue by 90 (allowed value range: -255 till 255)
  "saturation_move": -55, // Starts moving saturation down at -55 units per second (allowed value range: -255 till 255)
  "saturation_step": 66, // Increase saturation by 66 (allowed value range: -255 till 255)
}
````

### Effect (enum)
Effect played by the light, 'stop' ends it.
Value can be found in the published state on the `effect` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"effect": "VALUE"}`.
The possible values are: `breathe_white`, `warm_cold_fade`, `candle_flicker`, `flash_white`, `rainbow`, `rgb_fade`, `rgb_jump`, `party`, `sunset`, `ocean`, `fireplace`, `police`, `breathe_color`, `stop`.

### Scene data (text)
Custom effect in Tuya cloud scene format (hex): 1 byte id, then per unit (max 8) speed (0-100), duration (0-100), mode (01 jump, 02 gradient), H (0-360), S, V, brightness and color temperature (0-1000), each 2 bytes.
Value can be found in the published state on the `scene_data` property.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"scene_data": "VALUE"}`.

