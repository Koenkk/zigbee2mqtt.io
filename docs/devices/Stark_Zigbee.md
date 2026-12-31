---
title: "NEO by Avant Stark Zigbee control via MQTT"
description: "Integrate your NEO by Avant Stark Zigbee via Zigbee2MQTT with whatever smart home infrastructure you are using without the vendor's bridge or gateway."
addedAt: 2026-12-31T16:51:17.995Z
pageClass: device-page
---

<!-- !!!! -->
<!-- ATTENTION: This file is auto-generated through docgen! -->
<!-- You can only edit the "Notes"-Section between the two comment lines "Notes BEGIN" and "Notes END". -->
<!-- Do not use h1 or h2 heading within "## Notes"-Section. -->
<!-- !!!! -->

# NEO by Avant Stark Zigbee

|     |     |
|-----|-----|
| Model | Stark Zigbee  |
| Vendor  | [NEO by Avant](/supported-devices/#v=NEO%20by%20Avant)  |
| Description | Smart door lock |
| Exposes | lock (state), battery, action_user, credential_enroll, credential_delete, credential_cancel, credential_operation, credential_status, credential_error, credential_type, credential_member, credential_id, credential_administrator, credential_progress, credential_total, credential_code, pin_ids, fingerprint_ids, action |
| Picture | ![NEO by Avant Stark Zigbee](https://www.zigbee2mqtt.io/images/devices/Stark-Zigbee.png) |



<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->


<!-- Notes END: Do not edit below this line -->



## Options
*[How to use device type specific configuration](../guide/configuration/devices-groups.md#specific-device-options)*

* `auto_relock_time`: The lock relocks itself about 8 s after an unlock without reporting it; LOCK is published after this delay (0 = never). The value must be a number with a minimum value of `0` and with a maximum value of `120`


## Exposes

### Lock 
The current state of this lock is in the published state under the `state` property (value is `LOCK` or `UNLOCK`).
To control this lock publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"state": "LOCK"}` or `{"state": "UNLOCK"}`.
It's not possible to read (`/get`) this value.

### Battery (numeric)
Remaining battery in %, can take up to 24 hours before reported.
Value can be found in the published state on the `battery` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `100`.
The unit of this value is `%`.

### Action user (numeric)
ID of user that triggered the action on the lock.
Value can be found in the published state on the `action_user` property.
It's not possible to read (`/get`) or write (`/set`) this value.

### Credential enroll (composite)
Start enrollment, then enter PIN or present finger on the lock. No PIN is sent via MQTT..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"credential_enroll": {"type": "VALUE", "member_id": VALUE, "administrator": VALUE}}`
- `type` (enum) allowed values: `pin`, `fingerprint`
- `member_id` (numeric) min value is 1, max value is 999
- `administrator` (binary) allowed values: `true` or `false`

### Credential delete (composite)
Delete one credential using the member, role and ID reported by the lock..
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"credential_delete": {"type": "VALUE", "member_id": VALUE, "administrator": VALUE, "credential_id": VALUE}}`
- `type` (enum) allowed values: `pin`, `fingerprint`
- `member_id` (numeric) min value is 1, max value is 999
- `administrator` (binary) allowed values: `true` or `false`
- `credential_id` (numeric) min value is 1, max value is 998

### Credential cancel (enum)
Cancel active enrollment; wait for the lock to confirm..
Value will **not** be published in the state.
It's not possible to read (`/get`) this value.
To write (`/set`) a value publish a message to topic `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"credential_cancel": "VALUE"}`.
The possible values are: `CANCEL`.

### Credential operation (enum)
Value can be found in the published state on the `credential_operation` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `enroll`, `delete`.

### Credential status (enum)
Value can be found in the published state on the `credential_status` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `starting`, `enrolling`, `success`, `failed`, `cancelled`, `timeout`, `interrupted`, `unknown`.

### Credential error (enum)
Value can be found in the published state on the `credential_error` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `none`, `timeout`, `rejected`, `not_found`, `protected`, `duplicate`, `capacity`, `invalid_pin`, `pin_length`, `invalid_type`, `busy`, `interrupted`, `delivery`.

### Credential type (enum)
Value can be found in the published state on the `credential_type` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `pin`, `fingerprint`.

### Credential member (numeric)
Value can be found in the published state on the `credential_member` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `1` and the maximum value is `999`.

### Credential id (numeric)
ID reported by the lock; no local user database..
Value can be found in the published state on the `credential_id` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `1` and the maximum value is `998`.

### Credential administrator (binary)
Value can be found in the published state on the `credential_administrator` property.
It's not possible to read (`/get`) or write (`/set`) this value.
If value equals `true` credential administrator is ON, if `false` OFF.

### Credential progress (numeric)
Value can be found in the published state on the `credential_progress` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `255`.

### Credential total (numeric)
Value can be found in the published state on the `credential_total` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `255`.

### Credential code (numeric)
Last result code reported by the lock..
Value can be found in the published state on the `credential_code` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The minimal value is `0` and the maximum value is `255`.

### Pin ids (list)
IDs of the PINs stored on the lock.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"pin_ids": []}`

### Fingerprint ids (list)
IDs of the fingerprints stored on the lock.
Can be set by publishing to `zigbee2mqtt/FRIENDLY_NAME/set` with payload `{"fingerprint_ids": []}`

### Action (enum)
Triggered action (e.g. a button click).
Value can be found in the published state on the `action` property.
It's not possible to read (`/get`) or write (`/set`) this value.
The possible values are: `access_fingerprint`, `access_pin`, `access_remote`.

