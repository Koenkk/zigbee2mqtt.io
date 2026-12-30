# HOBEIAN ZG-IR02 | Zigbee2MQTT guide

The ZG-IR02 controls air conditioners over infrared (IR), learns commands from other remotes and reports room temperature, humidity and battery level.

[Find your AC brand and Air ID](#air-conditioner-code-table) · [Climate controls](#climate-controls) · [Learn IR commands](#learn-and-replay-ir-commands) · [Set up six switches](#six-programmable-ir-switches)

## Set up an air conditioner

Pair the ZG-IR02 with Zigbee2MQTT and open the device's **Exposes** tab. Position the IR transmitter so the air conditioner can receive its signal. **Auto pairing** searches for an IR code after the ZG-IR02 has joined Zigbee.

Choose a **Brand ID** to test a manufacturer's codes or an **Air ID** to select one code directly. For example, Samsung has Brand ID **1** and three Air IDs **1, 2 and 3**. Enter one number at a time.

### Search by brand

1. Find your brand in the [code table](#air-conditioner-code-table). Enter its **Brand ID** in `brand_id`.
2. Select `start` under `auto_pairing`. The device tests a new code about every two seconds. Watch or listen for the air conditioner to respond.
3. As soon as it responds, select `stop_save` to save the current code. Note the reported `air_id` for future use.
4. Test power, mode, temperature and fan speed. If only some functions work, try another Air ID for the same brand.

Use `next` to try the next code. If the device reports `no_brand_id`, enter a Brand ID before starting again. The converter also exposes `auto`. Use `start` for the timed brand search.

### Select a known code

Enter a single **Air ID** in `air_id`, then send a climate command to test it. If the air conditioner does not respond, try the next Air ID listed for the brand. The table lists the built-in codes starting at 1. Zero is outside the lookup table.

### MQTT examples

Publish JSON to `zigbee2mqtt/<friendly_name>/set`. Replace `<friendly_name>` with the device name. Listen for reports on `zigbee2mqtt/<friendly_name>`. Leave retained messages disabled for commands.

For a Samsung search, send each row as a separate message at the indicated time.

| When | Payload |
| --- | --- |
| Select Samsung | `{"brand_id":1}` |
| Start testing | `{"auto_pairing":"start"}` |
| When the AC responds | `{"auto_pairing":"stop_save"}` |

To select Samsung code 2 directly, send `{"air_id":2}`.

## Climate controls

| Property | Accepted values | Example |
| --- | --- | --- |
| `system_mode` | `off`, `auto`, `cool`, `heat`, `fan_only`, `dry` | `{"system_mode":"cool"}` |
| `occupied_heating_setpoint` | 16–30 °C in 1 °C steps | `{"occupied_heating_setpoint":24}` |
| `fan_mode` | `auto`, `low`, `medium`, `high` | `{"fan_mode":"medium"}` |
| `swing_mode` | `on`, `off` | `{"swing_mode":"on"}` |

Use `occupied_heating_setpoint` for the target temperature in cooling mode as well. Available functions depend on the AC and the selected code. Check the appliance itself to confirm that it received an IR command.

## Learn and replay IR commands

1. Send `{"learn_ircode":"start"}`. Point the original remote at the ZG-IR02 and press the desired button within 30 seconds.
2. Save the `learned_ir_code` string from the device report. Capture `learned_ir_timings` immediately if you need raw timings. Zigbee2MQTT clears this timing field shortly after publishing it.
3. Replace the placeholder in `{"ir_code_to_send":"PASTE_LEARNED_CODE_HERE"}` with the saved string and publish it to the set topic.

To cancel learning, send `{"learn_ircode":"stop"}`. Learning times out after 30 seconds without a signal.

The converter also accepts compatible Broadlink Base64 codes from the [SmartIR climate library](https://github.com/smartHomeHub/SmartIR/blob/master/docs/CLIMATE.md). For raw playback, send an `ir_emitter` object with the complete `timings` array in microseconds and an optional `repeat_count` (default 0). Use the full captured sequence.

## Six programmable IR switches

Each switch stores separate ON and OFF commands. Replace the number 1 below with any number from 1 through 6.

| Action | MQTT payload |
| --- | --- |
| Learn ON, then press ON on the original remote | `{"switch1_on":"study"}` |
| Learn OFF, then press OFF on the original remote | `{"switch1_off":"study"}` |
| Send the saved ON command | `{"switch1":"ON"}` |
| Send the saved OFF command | `{"switch1":"OFF"}` |

Check each slot after learning. `registered` means a code is stored. `unregistered` means the slot is empty. If the original remote has a single toggle button, replaying that code can reverse the appliance's current state.

## Sensors and settings

| Property | Function |
| --- | --- |
| `local_temperature` | Measured room temperature, read-only |
| `humidity` | Relative humidity in %, read-only |
| `battery` | Battery level in %, read-only |
| `temperature_unit` | `celsius` or `fahrenheit` |
| `temperature_calibration` | Temperature offset from −2.0 to +2.0 °C in 0.1 °C steps |
| `humidity_calibration` | Humidity offset from −30 to +30 percentage points in steps of 1 |

## Air conditioner code table

Search for the brand name or Brand ID. Ranges include both endpoints. For example, **1–3** means **1, 2 or 3**. The table covers all 547 Air IDs in 114 brand groups.

| Brand | Brand ID | Air ID |
| --- | ---: | ---: |
| Samsung | 1 | 1–3 |
| GREE | 2 | 4–30 |
| SANYO | 3 | 31–49 |
| Panasonic | 4 | 50–60 |
| KELON | 5 | 61–66 |
| SAMPO | 6 | 67–77 |
| kolin | 7 | 78–93 |
| MITSUBISHI Electric | 8 | 94–126 |
| HITACHI | 9 | 127–136 |
| DaiKin | 10 | 137–149 |
| CHUN LAN | 11 | 150–160 |
| Galanz | 12 | 161–172 |
| Zhi Gao | 13 | 173–181 |
| Haier | 14 | 182–211 |
| York | 15 | 212–215 |
| Whirlpool | 16 | 216–217 |
| Midea | 17 | 218–230 |
| AUCMA | 18 | 231–237 |
| MITSUBISHI | 19 | 238–249 |
| Shinco | 20 | 250–254 |
| Frestec | 21 | 255 |
| Gibson | 22 | 256–260 |
| AOLI | 23 | 261 |
| LG | 24 | 262–270 |
| Little Swan | 25 | 271–275 |
| Hisense | 26 | 276–283 |
| Hualing | 27 | 284–294 |
| Zhen Bao | 28 | 295–302 |
| ROWA | 29 | 303–309 |
| Carrier | 30 | 310–313 |
| SHENHUA | 31 | 314 |
| Shang Ling | 32 | 315–318 |
| Electrolux | 33 | 319–323 |
| AUX | 34 | 324–327 |
| Lvt | 35 | 328 |
| TOSHIBA | 36 | 329–331 |
| FUNIKI | 37 | 332–333 |
| deer | 38 | 334–335 |
| IGC | 39 | 336 |
| Ai Jia Le | 40 | 337–338 |
| Yang Li | 41 | 339 |
| FUJITSU | 42 | 340–341 |
| HERAN | 43 | 342–350 |
| HANSA | 44 | 351–353 |
| NEOKA | 45 | 354–355 |
| Guoling | 46 | 356 |
| SAPORO | 47 | 357 |
| FROST | 48 | 358 |
| APTON | 49 | 359 |
| HIVI | 50 | 360 |
| Wan Shi Yi | 51 | 361–378 |
| SK | 52 | 379–381 |
| TAIITSU | 53 | 382 |
| TECO | 54 | 383–396 |
| Wei You Kang | 55 | 397 |
| Blue Star | 56 | 398–399 |
| Voltas | 57 | 400 |
| Godrej | 58 | 401–402 |
| SHARP | 59 | 403–411 |
| yAIR | 60 | 412 |
| DONG XIN BAO | 61 | 413–414 |
| ChangLing | 62 | 415–419 |
| GU QIAO | 63 | 420–421 |
| Fujiaire | 64 | 422–424 |
| NEI TIAN | 65 | 425–438 |
| KelVinator | 66 | 439 |
| HYUNDAI | 67 | 440 |
| YiKE | 68 | 441 |
| Meiling | 69 | 442–443 |
| TRANE | 70 | 444 |
| Gao Shi Da | 71 | 445 |
| JIN XING | 72 | 446 |
| Funai | 73 | 447 |
| Jiangnan | 74 | 448–449 |
| Doctor | 75 | 450–451 |
| Wan Jia Le | 76 | 452 |
| Bosko | 77 | 453 |
| HUA BAO | 78 | 454 |
| Gao Lu Hua | 79 | 455 |
| XIN RI DIAN | 80 | 456–459 |
| AITE | 81 | 460–461 |
| Chuang Wei | 82 | 462 |
| Xi Er Shi Kai Mo | 83 | 463 |
| Shu Shi Ai Er | 84 | 464 |
| TCL | 85 | 465–466 |
| Lanbo | 86 | 467–480 |
| Ge Wei Er | 87 | 481–482 |
| YueTu | 88 | 483–488 |
| Oak | 89 | 489–490 |
| DONGBAO | 90 | 491–494 |
| DAEWOO | 91 | 495 |
| CHANG HONG | 92 | 496–504 |
| KONGKA | 93 | 505 |
| West Cool | 94 | 506–507 |
| Panda | 95 | 508 |
| HUA MEI | 96 | 509 |
| Huang He | 97 | 510 |
| Hui Feng | 98 | 511–513 |
| Ying Yan | 99 | 514–516 |
| Jia LE | 100 | 517 |
| Golden Bei Jing | 101 | 518 |
| Jin Song | 102 | 519–520 |
| Armcor | 103 | 521–523 |
| GuoJi | 104 | 524 |
| PHILIPS | 105 | 525 |
| Kangli | 106 | 526–528 |
| Tian Jin | 107 | 529 |
| Three Diamonds | 108 | 530 |
| JinDa | 109 | 531 |
| Nikko | 110 | 532 |
| Kris | 111 | 533 |
| WeiLi | 112 | 534–537 |
| Aidelong | 113 | 538 |
| Other | 114 | 539–547 |

<!-- Notes BEGIN: You can edit here. Add "## Notes" headline if not already present. -->

<!-- Notes END: Do not edit below this line -->
