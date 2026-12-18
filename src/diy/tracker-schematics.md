# Tracker Schematics

If you are new to DIY projects it is recommended to use a carrier PCB like [Shine Bright's meowCarrier](/diy/cases.html#shine-brights-meowcarrier-pcb-case) PCB ([GitHub](https://github.com/Shine-Bright-Meow/meowCarrier)) instead of using wires to assemble your trackers, since using wires can result in lower durability and a shorter tracker lifespan. 

If you are using wires to assemble your trackers it is generally recommended to use 28AWG shielded, stranded wiring. Alternatively, you can salvage shielded wires out of various disused cables you might have, such as VGA cables, Ethernet, or USB.

> [!IMPORTANT]
> SPI is the preferred protocol due to its better performance and energy efficiency. As a result, I2C may eventually be phased out and might not be supported in future firmware updates. Note that the magnetometer is not yet available over SPI.

## Wemos D1 Mini

<ul>
  <li>
    IMUs ranked from best -> worst (<a href="/diy/imu-comparison.html">IMU Comparison Guide</a>)
    <ul>
      <li><input id="ICM45" type="radio" name="d1-imu" value="ICM45" checked="checked"> <label for="ICM45">ICM-45686</label> (🟢<span style="color:#2ecc40;font-weight:bold">Superior</span>) - Best currently available. Reliable, accurate, and stays accurate the longest.</li>
      <li><input id="DSV" type="radio" name="d1-imu" value="DSV"> <label for="DSV">LSM6DSV</label> (🟢<span style="color:#2ecc40;font-weight:bold">Superior</span>) - About equal to ICM45686, reliable, accurate.</li>
      <li><input id="DSR" type="radio" name="d1-imu" value="DSR"> <label for="DSR">LSM6DSR</label> (🟢<span style="color:#27ae60;font-weight:bold">Affordable</span>) - Recommended budget pick, less accurate than ICM-45 and DSV.</li>
      <details>
        <summary><u>Legacy IMUs</u> <b>(Not recommended)</b></summary>
        <li><input id="bno" type="radio" name="d1-imu" value="bno"> <label for="bno">BNO085</label> (🔴<span style="color:#e74c3c;font-weight:bold">Poor</span>) - Discontinued, hard to find, unreliable tracking, expensive. <b>Not recommended.</b></li>
        <li><input id="bno_ada" type="radio" name="d1-imu" value="bno_ada"> <label for="bno_ada">BNO085 (Adafruit)</label> (🔴<span style="color:#e74c3c;font-weight:bold">Poor</span>) - Adafruit version of BNO085. <b>Not recommended.</b></li>
        <li><input id="bmi270" type="radio" name="d1-imu" value="bmi270"> <label for="bmi270">BMI270</label> (🔴<span style="color:#e74c3c;font-weight:bold">Poor</span>) - Very poor tracking and loses accuracy quickly. <b>DO NOT USE!</b></li>
        <li><input id="bmi160" type="radio" name="d1-imu" value="bmi160"> <label for="bmi160">BMI160</label> (🚫<span style="color:#e74c3c;font-weight:bold">Avoid</span>) - High DOA rate, outdated, tracks extremely poorly. <b>DO NOT USE!</b></li>
        <li><input id="mpu9250" type="radio" name="d1-imu" value="mpu9250"> <label for="mpu9250">MPU9250 (GY-91)</label> (🚫<span style="color:#e74c3c;font-weight:bold">Avoid</span>) - High drift, counterfeits, poor tracking. <b>DO NOT USE!</b></li>
        <li><input id="qmc" type="radio" name="d1-imu" value="qmc"> <label for="qmc">MPU6050 + QMC5883L</label> (🚫<span style="color:#e74c3c;font-weight:bold">Avoid</span>) - High drift, complex wiring, poor tracking. <b>DO NOT USE!</b></li>
        <li><input id="mpu" type="radio" name="d1-imu" value="mpu"> <label for="mpu">MPU6050</label> (🚫<span style="color:#e74c3c;font-weight:bold">Avoid</span>) - High drift, high failure rate, poor tracking. <b>DO NOT USE!</b></li>
      </details>
    </ul>
  </li>
  <li><input id="d1-aux" type="checkbox" name="d1-aux"> <label for="d1-aux">Auxiliary tracker</label> - Allows for a second motion sensor to be connected.</li>
  <li><input id="d1-battery-sense" type="checkbox" name="d1-battery-sense" checked="checked"> <label for="d1-battery-sense">Battery sense</label> - The device is able to sense the battery life remaining using a 180k resistor.</li>
  <li><input id="d1-charge-diodes" type="checkbox" name="d1-charge-diodes" checked="checked"> <label for="d1-charge-diodes">Charge diodes (1N5817)</label> - Allows for usage even when charging, and is a <b>recommended safety measure</b>.</li>
</ul>


The ESP8266's ADC0/TOUT natively supports 0 to 1.0v. The D1 Mini's onboard 100k/220k voltage divider extends the range to 3.2v. The additional 180k resistor extends it to 5v, suitable for measuring Li-ion voltage.

<div class="chip" id="d1" style="position: relative; width: 100%;"></div>

<div class="diodeDirectionCont">
  <img alt="diode direction" src="../assets/img/diodeDirection.png" style="float:left;margin:0 20px 20px;" />
  Note: If you are using the charge diodes the grey band goes on the side represented by the tip of the arrows in the diagram above.
</div>

| Label |  GPIO  |       Input      |    Output   |                     Description                     |
|:-----:|:------:|:----------------:|:-----------:|:---------------------------------------------------:|
| A0    | ADC0   | Analog Input     | No          | For analog input from 0 to 3.2v and no output.      |
| RX    | GPIO3  | Yes              | RX pin only | High at Boot.                                       |
| TX    | GPIO1  | Tx pin only      | Yes         | High at Boot.                                       |
| D0    | GPIO16 | No interrupt     | No I2C, PWM | Used to wake up chip from deep sleep, High at Boot. |
| D1    | GPIO5  | Yes              | Yes         | Often used as SCL                                   |
| D2    | GPIO4  | Yes              | Yes         | Often used as SDA                                   |
| D3    | GPIO0  | Pulled up        | Yes         | Connected to Flash button                           |
| D4    | GPIO2  | Pulled up        | Yes         | Connected to built-in LED, High at Boot.            |

## IMU Breakout Modules

The community provides a few IMU modules you can choose from depending on which IMU you want to use. The modules are default wired to use SPI communication. They include configuration jumper pads that you can use to connect the magnetometer and/or configure the module for I2C communication.

To connect a jumper pad use a soldering iron to heat up one pad, melt on solder, then use your iron's tip to bridge solder over onto the other pad. [(video tutorial by Adafruit)](https://www.youtube.com/shorts/uOp_2-7_1Hw?t=42)

To configure the module as the **Main IMU** you will need to **connect jumper pads 1, 2, 3, and 9**. <br />
To configure the module as an **Extension IMU** you will need to **connect jumper pads 1, 2, 3, and 4**. 

Check the wiring diagrams above if you are confused.

If you want to connect the magnetometer you may need to connect a few more jumper pads depending on your module version. Check the bottom of your module to identify its version, if it is v1.2 or newer the magnetometer is already hooked up by default. If you have an older module version or it does not show a version number then you will need to **connect jumper pads 5, 6, 7, and 8** to use the magnetometer.

| Jumper Pad |   Pin    |           When to connect/bridge            |                     Description                          |
|:----------:|:--------:|:-------------------------------------------:|:--------------------------------------------------------:|
| 1 | SCL               | Using I2C                                   | Connects 4k7R pull-up to +3v3 for the SCL pin            |
| 2 | SDA               | Using I2C                                   | Connects 4k7R pull-up to +3v3 for the SDA pin            |
| 3 | CS                | Using I2C                                   | Connects 4k7R pull-up to +3v3 for the CS pin             |
| 4 | SDO (Aux pull-up) | Using I2C (Only Aux Sensor / Extension IMU) | Connects 4k7R pull-up to +3v3 for the SDO pin            |
| 5 | IMU SCX → Mag SCL | Using magnetometer                          | Connects the magnetometer's SCL pin to the IMU's SCX pin |
| 6 | SCX               | Using magnetometer                          | Connects 10kR pull-up to +3v3 for SCX                    |
| 7 | IMU SDX → Mag SCA | Using magnetometer                          | Connects the magnetometer's SDA pin to the IMU's SDX pin |
| 8 | SCX               | Using magnetometer                          | Connects 10kR pull-up to +3v3 for SDX                    |
| 9 | SDO (pull-down)   | Using I2C (Only Main Sensor)                | Connects SDO to GND                                      |

| ICM-45686 (SlimeVR) | LSM6DSV (Moffshop) |
| --- | --- |
| [<img src="/assets/img/diy_slimevr-icm-45686.png" width="300px" />](/assets/img/diy_slimevr-icm-45686.png) | [<img src="/assets/img/diy_imu-module-lsm6dsv.png" width="300px" />](/assets/img/diy_imu-module-lsm6dsv.png) |

## Cable layout recommendation for auxiliary tracker

Note that while schematics show SDA and SCL running adjacent to each other, make sure that they are not physically adjacent
when running in the auxiliary tracker cable. This is to avoid [crosstalk](https://www.i2cchip.com/i2c_connector.html#Crosstalk) and ensure stable operation of both trackers when cabled and allow the extension to safely reach more than 80cm.

![Distance for each setup](../assets/img/I2C_Wire_Length_Test.png)

If you are using a ribbon cable or similar layout, use the following cable layout as a reference:

![Ribbon cable I2C layout](../assets/img/ribbon_cable.png)

If you are using a twisted pair cable or similar layout, use the following cable layout as a reference:

![Twisted pair cable I2C layout](../assets/img/twisted_pair.png)

<script src="../assets/js/schematics.js"></script>
