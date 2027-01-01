---
sidebar: auto
---

# Home Assistant

## MQTT discovery

The easiest way to integrate Zigbee2MQTT with Home Assistant is by
using [MQTT discovery](https://www.home-assistant.io/integrations/mqtt#mqtt-discovery).
This allows Zigbee2MQTT to automatically add devices to Home Assistant.

To achieve the best possible integration (including MQTT discovery):

- In your **Zigbee2MQTT** `configuration.yaml` set:

    ```yaml
    homeassistant:
        enabled: true
    ```

- Enable the [MQTT integration](https://www.home-assistant.io/integrations/mqtt/) in Home Assistant

## Device/group page

Since Home Assistant 2021.11 the device/group page in Home Assistant can directly link to the frontend (_Visit device_ button).
To enable this set the `url` in the [frontend](../../configuration/frontend.md) configuration.

## Home Assistant device registry

When using Home Assistant MQTT discovery, Zigbee2MQTT integrates
with the [Home Assistant device registry](https://developers.home-assistant.io/docs/en/device_registry_index.html).
This allows you to change the Home Assistant `entity_id` and `friendly_name` from the Home Assistant web interface
without having to restart Home Assistant. It also makes it possible to show which entities belong to which device.

![Changing name and device ID via web interface](../../../images/home_assistant_change_name.png)

![Device registry](../../../images/home_assistant_device_registry.png)

## Customizing discovery

The device specific configuration allows you to modify the discovery payload. Here you can also prevent a device from being discovered. See [Device specific configuration](../../configuration/devices-groups.html#specific-device-options) for the available options.

## Responding to button actions

To respond to button actions you can use one of the following Home Assistant configurations.

### Via MQTT device trigger (recommended)

The actions get discovered by Home Assistant as [MQTT device triggers](https://www.home-assistant.io/integrations/device_trigger.mqtt/) after the device generates them at least once. **Press each button on the physical device to have all the actions available in Home Assistant**.

#### YAML

```yaml
automation:
    - alias: Respond to button click
      triggers:
          - trigger: device
            domain: mqtt
            device_id: ad44cabee4c646f493814306aa6446e1
            type: action
            subtype: arrow_left_click
      actions:
          - action: light.toggle
            target:
                entity_id: light.bedroom
```

#### Visual editor

1. Add trigger  
   ![device_trigger_1](../../../images/guide/usage/integrations/home_assistant/device_trigger_1.png)

2. Filter "By type"  
   ![device_trigger_2](../../../images/guide/usage/integrations/home_assistant/device_trigger_2.png)

3. Scroll down to "Generic -> Device"  
   ![device_trigger_3](../../../images/guide/usage/integrations/home_assistant/device_trigger_3.png)

4. Select "Device" trigger  
   ![device_trigger_4](../../../images/guide/usage/integrations/home_assistant/device_trigger_4.png)

5. Pick your button/remote and its action  
   ![device_trigger_5](../../../images/guide/usage/integrations/home_assistant/device_trigger_5.png)

### Via Home Assistant `event` entity (experimental)

Note: `event` entity is **experimental** and may **break** in the future.

This method works by responding to an [`event` entity](https://www.home-assistant.io/integrations/event) with the [Event received](https://www.home-assistant.io/triggers/event.received/) trigger (requires Home Assistant 2026.7 or later). The specific event is selected via the `event_type` option. Until the implementation becomes finalized, the event types and additional attributes are subject to change and you have to enable `event` entities explicitly by setting `homeassistant: {experimental_event_entities: true}` (see [Configuration](../../configuration/homeassistant.md) for more info).

```yaml
automation:
    - alias: Respond to button click
      triggers:
          - trigger: event.received
            target:
                entity_id: event.my_switch_click
            options:
                event_type:
                    - single
      actions:
          - action: light.toggle
            target:
                entity_id: light.bedroom
```

For some multi-button devices, the event entity splits the raw action into an event type and an additional `button` attribute. For example, `1_single` becomes `event_type: single` with `button: '1'`, and `up_double` becomes `event_type: double` with `button: up`. Check the event entity's attributes in Home Assistant's Developer tools after pressing the button.

To respond to a specific button, add a condition on the `button` attribute to the automation above:

```yaml
conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.button | default('') == '1' }}"
```

Existing automations that match the full action in `event_type` need to use the split attributes when the event entity reports them. The raw MQTT `action` value remains unchanged; the [MQTT device trigger](#via-mqtt-device-trigger-recommended) is another way to target it.

### Via Home Assistant action sensor (deprecated)

This method works by responding to the state change event of a sensor. For this `homeassistant.legacy_action_sensor: true` needs to be set in your `configuration.yaml`. See the [docs](../../configuration/homeassistant.md) for more info.

> [!WARNING]
> Note that this feature is deprecated and will be removed in the future. It's recommended to use the MQTT device trigger instead.

```yaml
automation:
    - alias: Respond to button action
      triggers:
          - trigger: state
            entity_id: sensor.my_switch_action
            to: 'single'
      actions:
          - action: light.toggle
            target:
                entity_id: light.my_bulb_light
```

## Groups

Groups discovery is supported for groups of lights, switches, locks and covers. For other types you have to manually create a config in the Home Assistant `configuration.yaml`.
Group discovery properties can be overridden via `groups.<id>.homeassistant` in the Zigbee2MQTT configuration.

## Overriding discovery properties

Any Home Assistant MQTT discovery property can be overridden on a device. Two examples are shown below. For a full and current list of discovery properties, see [the Home Assistant MQTT Discovery integration](https://www.home-assistant.io/integrations/mqtt/#mqtt-discovery) and [the Home Assistant extension](https://github.com/Koenkk/zigbee2mqtt/blob/03ba647dc6b5f299f8f3ab441712999fcb3a253e/lib/extension/homeassistant.ts) in the Zigbee2MQTT source code.

Overrides can be set at the device level or for a specific discovered entity under its `object_id`.
The entity `object_id` is the part used in the Home Assistant discovery payload, for example `light`, `cover`, `climate`, or `temperature`.
Device-specific overrides are applied after Zigbee2MQTT's built-in compatibility mappings, so they can be used to remove or adjust discovery properties that do not match your installation.
Set a discovery property to `null` to remove it from the Home Assistant discovery payload.

Converter authors can also set `homeassistant` metadata on an expose: `type` selects the discovery component, `schema` sets the discovery payload's `schema`, and `valueTemplate` sets its `value_template` (`null` removes that template). These are converter metadata fields; user configuration overrides use the MQTT discovery property names, such as `value_template`, rather than `valueTemplate`.

### Changing `supported_color_modes`

This is useful for switching light bulbs from reporting values from X/Y (which is the default) to reporting in hue / saturation (which is what bulbs report color in when changing via hue or saturation, such as with the `hue_move` and `saturation_move` commands).

This example changes a [light's `supported_color_modes` discovery property](https://www.home-assistant.io/integrations/light.mqtt/#supported_color_modes) to hue / saturation and color temperature:

```yaml
devices:
    '0x12345678':
        friendly_name: my_light
        homeassistant:
            light:
                supported_color_modes: ['hs', 'color_temp']
```

### Exposing switch as a light

If your device is discovered as a switch and you want to use it as a light, open the settings of the switch entity in Home Assistant and set _Show as_ to _Light_. Home Assistant then creates a light entity and hides the switch, see [Change device type of a switch](https://www.home-assistant.io/integrations/switch_as_x/).

> [!WARNING]
> Overriding the type from `switch` to `light` in the Zigbee2MQTT `configuration.yaml`, as shown below, is deprecated and will be removed in a future release. Use _Show as_ in Home Assistant instead.

```yaml
devices:
    '0x12345678':
        friendly_name: my_switch
        homeassistant:
            switch:
                type: light
                object_id: light
            light:
                name: null
                value_template: null
                state_value_template: '{{ value_json.state }}'
            # OR if your devices has multiple endpoints (e.g. left/right)
            switch_left:
                type: light
                object_id: light_left
            light_left:
                name: my_switch_left
                value_template: null
                state_value_template: '{{ value_json.state_left }}'
            switch_right:
                type: light
                object_id: light_right
            light_right:
                name: my_switch_right
                value_template: null
                state_value_template: '{{ value_json.state_right }}'
```

### Removing unsupported capabilities

Some devices expose generic capabilities that are not useful for every installation. For example, a cover controller can expose tilt controls even when it is connected to a roller blind without slats, or a thermostat discovery payload can expose modes that should not be offered in Home Assistant. These can be adjusted with per-entity discovery overrides.

This example removes the Home Assistant tilt command/status properties from a discovered cover:

```yaml
devices:
    '0x12345678':
        friendly_name: living_room_blind
        homeassistant:
            cover:
                tilt_command_topic: null
                tilt_status_topic: null
                tilt_status_template: null
                tilt_min: null
                tilt_max: null
                tilt_closed_value: null
                tilt_opened_value: null
```

This example limits a climate entity to the modes that should be offered by Home Assistant:

```yaml
devices:
    '0x12345678':
        friendly_name: hallway_thermostat
        homeassistant:
            climate:
                modes: ['off', 'heat', 'auto']
```

### Changing device properties

As an advanced example to show changing any MQTT property can be overridden, the following configuration changes the `suggested_area` property of the `device`. The example shows that you can just copy the given MQTT discovery hierarchy underneath the `homeassistant` property (given that `suggested_area` is underneath the `device` property). Please note, that other `device` properties are possibly set by Zigbee2MQTT (e.g. `manufacturer`).

This example changes the [light's device's `suggested area` discovery property](https://www.home-assistant.io/integrations/light.mqtt/#device) to "Living Room":

```yaml
devices:
    '0x12345678':
        friendly_name: my_light
        homeassistant:
            device:
                suggested_area: 'Living Room'
```

## Using a custom name for the device and entities

In order to get a more readable name for the device and entities in Home Assistant, a specific name for Home Assistant can be set in the device configuration. If set, this name will be used instead of `friendly_name`.

```yaml
devices:
    '0x12345678':
        friendly_name: living_room/temperature_sensor
        homeassistant:
            name: Living Room Temperature Sensor
```

## Controlling Zigbee2MQTT via Home Assistant

The following Home Assistant configuration allows you to control Zigbee2MQTT from Home Assistant.

You can add it to the appropriate section of your `configuration.yaml`, or you can add it as a [Home Assistant Package](https://www.home-assistant.io/docs/configuration/packages/) by adding the following to `zigbee2mqtt.yaml` in your packages folder.

```yaml
# Input text to input Zigbee2MQTT friendly_name for scripts
input_text:
    zigbee2mqtt_new_name:
        name: Zigbee2MQTT New Name
        initial: ''
        icon: 'mdi:moon-new'

# Input select for choosing Zigbee2MQTT devices
input_select:
    zigbee2mqtt_old_name_select:
        name: Zigbee2MQTT Old Name
        icon: 'mdi:moon-full'
        options:
            - Initial Option
    zigbee2mqtt_remove_select:
        name: Zigbee2MQTT Remove
        icon: 'mdi:trash-can'
        options:
            - Initial Option

# Input boolean to set the force remove flag for devices
input_boolean:
    zigbee2mqtt_force_remove:
        name: Zigbee2MQTT Force Remove
        initial: false
        icon: mdi:alert-remove
    zigbee2mqtt_remove_keep_config:
        name: Zigbee2MQTT Keep device configuration
        initial: false
        icon: mdi:content-save-check
    zigbee2mqtt_remove_clear_cache:
        name: Zigbee2MQTT Remove Clear Cache
        initial: false
        icon: mdi:trash-can

# Scripts for renaming & removing devices
script:
    zigbee2mqtt_rename:
        alias: Zigbee2MQTT Rename
        icon: 'mdi:pencil'
        sequence:
            - action: mqtt.publish
              data:
                  topic: zigbee2mqtt/bridge/request/device/rename
                  payload: >-
                      {
                        "from": "{{ states('input_select.zigbee2mqtt_old_name_select') }}",
                        "to": "{{ states('input_text.zigbee2mqtt_new_name') }}"
                      }
            - action: input_text.set_value
              target:
                  entity_id: input_text.zigbee2mqtt_new_name
              data:
                  value: ''
    zigbee2mqtt_remove:
        alias: Zigbee2MQTT Remove
        icon: 'mdi:trash-can'
        sequence:
            - action: mqtt.publish
              data:
                  topic: zigbee2mqtt/bridge/request/device/remove
                  payload: >-
                      {
                        "id": "{{ states('input_select.zigbee2mqtt_remove_select') }}",
                        "force": {{ 'true' if is_state('input_boolean.zigbee2mqtt_force_remove', 'on') else 'false' }},
                        "keep_config": {{ 'true' if is_state('input_boolean.zigbee2mqtt_remove_keep_config', 'on') else 'false' }},
                        "clear_cache": {{ 'true' if is_state('input_boolean.zigbee2mqtt_remove_clear_cache', 'on') else 'false' }}
                      }

automation:
    - id: 'zigbee2mqtt_create_notification_on_successful_interview'
      alias: Zigbee Device Joined Notification
      triggers:
          - trigger: mqtt
            topic: 'zigbee2mqtt/bridge/event'
      conditions:
          - condition: template
            value_template: '{{trigger.payload_json.type == "device_interview" and trigger.payload_json.data.status == "successful" and trigger.payload_json.data.supported}}'
      actions:
          - action: persistent_notification.create
            data:
                title: Device joined the Zigbee2MQTT network
                message: 'Name: {{trigger.payload_json.data.friendly_name}},
                    Vendor: {{trigger.payload_json.data.definition.vendor}},
                    Model: {{trigger.payload_json.data.definition.model}},
                    Description: {{trigger.payload_json.data.definition.description}}'

    # `zigbee2mqtt/bridge/devices` is retained and published again whenever the device list changes
    - id: 'zigbee2mqtt_update_devices_list'
      alias: Update Zigbee Devices List
      triggers:
          - trigger: mqtt
            topic: zigbee2mqtt/bridge/devices
      actions:
          - action: input_select.set_options
            target:
                entity_id:
                    - input_select.zigbee2mqtt_old_name_select
                    - input_select.zigbee2mqtt_remove_select
            data:
                options: >-
                    {{ trigger.payload_json
                       | rejectattr('type', 'eq', 'Coordinator')
                       | map(attribute='friendly_name')
                       | sort
                       | list }}
      mode: queued
```

The following is an example lovelace card configuration.
The _Coordinator version_ sensor is disabled by default, enable it on the _Zigbee2MQTT Bridge_ device page in Home Assistant or remove it from the card.

```yaml
title: Zigbee2MQTT
type: entities
show_header_toggle: false
entities:
    - entity: binary_sensor.zigbee2mqtt_bridge_connection_state
    - entity: sensor.zigbee2mqtt_bridge_version
    - entity: sensor.zigbee2mqtt_bridge_coordinator_version
    - type: divider
    - entity: switch.zigbee2mqtt_bridge_permit_join
    - type: divider
    - entity: input_select.zigbee2mqtt_old_name_select
    - entity: input_text.zigbee2mqtt_new_name
    - entity: script.zigbee2mqtt_rename
    - type: divider
    - entity: input_select.zigbee2mqtt_remove_select
    - entity: input_boolean.zigbee2mqtt_force_remove
    - entity: input_boolean.zigbee2mqtt_remove_keep_config
    - entity: input_boolean.zigbee2mqtt_remove_clear_cache
    - entity: script.zigbee2mqtt_remove
```

## Troubleshooting

### Devices do not appear in Home Assistant

First check whether the discovery messages reach your MQTT broker. In Home Assistant, go to _Settings_ -> _Devices & services_ -> _MQTT_ -> _Configure_, enter `homeassistant/#` (or your own [`homeassistant.discovery_topic`](../../configuration/homeassistant.md) followed by `/#`) under _Listen to a topic_ and select _Start listening_. The discovery messages are retained, so they should show up immediately.

If there are no messages for **any** device:

- Check that `homeassistant.enabled` is `true` in the Zigbee2MQTT `configuration.yaml`, and restart Zigbee2MQTT after changing it.
- Check that Home Assistant and Zigbee2MQTT are connected to the same MQTT broker.

If there are messages, but **no** device appears:

- Check that discovery is enabled in the options of the Home Assistant MQTT integration.
- Check that the discovery prefix in these options is the same as [`homeassistant.discovery_topic`](../../configuration/homeassistant.md) (both are `homeassistant` by default).

If only **some** devices or groups are missing:

- The interview of the device has to be completed successfully, see [Interview fails](../../faq/README.md#interview-fails).
- The device should not have `homeassistant: null` in its [configuration](../../configuration/devices-groups.md#specific-device-options), as this disables discovery.
- A group needs at least one member, and only some types are supported, see [Groups](#groups).

### Actions of a button or remote are missing

An action only becomes available as MQTT device trigger after the device has sent it once. Press each button in every way you want to use (e.g. single, double and hold), then check the triggers of the device again. See [Via MQTT device trigger](#via-mqtt-device-trigger-recommended).

### Entities are `unknown` or `unavailable` after restarting Home Assistant

Zigbee2MQTT sends the last known states 30 seconds after Home Assistant reports that it is online, so wait a moment first. If the problem persists:

- Check that the birth message is enabled in the options of the Home Assistant MQTT integration, that its topic is the same as [`homeassistant.status_topic`](../../configuration/homeassistant.md) (`homeassistant/status` by default), and that its payload is `online`.
- Check that `advanced.cache_state` is `true` (default), otherwise there are no states to send.
- Check that `mqtt.force_disable_retain` is `false` (default). Home Assistant needs the retained discovery messages after a restart.
- If [device availability](../../configuration/device-availability.md) is enabled, check in the Zigbee2MQTT frontend whether the device is offline.

## Zigbee Network Map (Custom Card)

[Zigbee Network Map Home Assistant Custom Card](https://github.com/azuwis/zigbee2mqtt-networkmap/).
