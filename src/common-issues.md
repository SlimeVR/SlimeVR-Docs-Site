<!-- cspell:ignore BOARD_WEMOSD1MINI SLIMEVR -->

# Common Issues

This page aims to list and provide solutions to frequently encountered issues. If nothing here answers your question, or a given fix does not help, please feel free to ask your question in the [#support-forum](https://discord.com/channels/817184208525983775/1025104406393405491) on the [SlimeVR Discord](https://discord.gg/slimevr). Make sure you mention all of the steps you have tried from here when asking for help. Keep in mind that some solutions may not apply to your SlimeVR Trackers, especially if they are DIY or purchased from a third-party seller.

* TOC
{:toc}

## Network profile is currently set to Public

If your network settings in Windows are set to "Public Network", it can lead to issues with how your SlimeVR Trackers connect to your PC.
To change this you can do the following:

<details>
<summary><b><u>Windows 10 instructions</u></b></summary>

Open your network settings via Windows Settings > Network & Internet > Properties.
Switch the setting called "Network Profile Type" to "Private Network".

![network3](assets/img/firewall_private_w10_1.png)
![network4](assets/img/firewall_private_w10_2.png)
![network5](assets/img/firewall_private_w10_3.png)
</details>

<details>
<summary><b><u>Windows 11 instructions</u></b></summary>

Open your network settings via Windows Settings > Network & Internet. You can either click "Properties" or "Ethernet/Wi-Fi" depending on how your PC is connected.
From there, switch the setting called "Network Profile Type" to "Private Network"

![network1](assets/img/network_private_1.png)
![network2](assets/img/network_private_2.png)
</details>

## The SlimeVR Server won't start

- If the error is related to ports, ensure all other SlimeVR Server instances are closed. If it continues, restart your PC.
- This may also be caused by Java not being installed or issues with your Java installation. Running the installer linked in the [Installing the server page](server/initial-setup.md#install-the-latest-slimevr-installer) again should handle this.

## The SlimeVR window is stuck as a tiny window

Update your SlimeVR Server using the [installer](https://slimevr.dev/download)

## SlimeVR GUI crashes immediately / "panicked at ... WebView2Error" / WebView2 is missing

It's possible that you don't have the required WebView2 component installed, you can download the WebView2 installer from <https://developer.microsoft.com/en-us/microsoft-edge/webview2/consumer/>. To ensure that WebView2 installs properly, run the WebView2 installer as an administrator (right-click, then select Run as Administrator) and make sure the installer is running from the C: drive (ex. `C:\MicrosoftEdgeWebview2Setup.exe`) and running it from there.

## SlimeVR GUI keeps timing out / "Connection lost to the server. Trying to reconnect..." repeatedly

- If your SlimeVR GUI is repeatedly timing out from the SlimeVR server (check the logs), you may be able to fix this by running the following command in an administrator console: `netsh int tcp set supplemental internet congestionprovider=default`. This is caused by non-default Windows network configurations commonly used by modified OSes.
- Alternatively, try running the SlimeVR installer in repair mode.

## The Wi-Fi Settings window outputs ERROR

Try resetting your tracker, this may fix the issues immediately. Try connecting the tracker to a different USB port, and/or try a different USB cable. If the issue persists, your COM port may be being hogged, which can be tested by going through the firmware update process in VSCode (as it has more verbose error messages). If this is the case, close any application that might be hogging the ports (VSCode and Cura are often the cause).

## The Wi-Fi Settings window outputs symbols and nothing else

There are two common causes that you should check:

- Make sure that you have the right driver installed.
- Check that your PIO firmware upload worked. If you have multiple firmware versions open in VSCode you will have to set the correct one to default to upload.

## Tracker can't connect to Wi-Fi

The most common issues that cause this error are:

- Make sure you are connecting to a 2.4GHz network, 5GHz networks are not supported.
- Check your SSID for special characters and correct capitalization. At the time of writing SlimeVR only supports network SSIDs that contain alphanumerical characters.
- Make sure you are using Wi-Fi channels 1-11. Avoid using channels 12-14 because connection issues may occur.
- Ensure WPA3 Wi-Fi security is not being used, as the SlimeVR trackers do not support this security protocol. We recommend using WPA2, which is fully supported by SlimeVR.
- Try restarting your router to see if this resolves the issue.
- Your router has reached the maximum number of connected devices. You can test this by disconnecting other devices from your Wi-Fi and then trying to connect your trackers again.

### Debugging a tracker that is not connecting to Wi-Fi:
To find out more, press the "I'm having trouble connecting" button and check the serial logs of a plugged in tracker when it boots up. This will normally give you a good hint at what the issue is and will help others identify the problem you are having. You can also navigate there by going to Settings > Utilities > Serial console.

**Press the "Reboot" button or switch the tracker off then on to see the following debug messages:**

```
[INFO] [WiFiHandler] Loaded credentials for SSID  and pass length 0
```
↳ **Cause**: The Wi-Fi credentials are not being written to the tracker.<br>
Try using the `SET WIFI "wifiname" "wifipassword"` command in the command box at the bottom of the page (e.g. `SET WIFI "SpazzWiFi" "Passw0rd1234"`). When successful, the serial log should display "WIFI SET OK".

```
[ERROR] [WiFiHandler] Can't connect from any credentials, error: _, reason: SSID not found.
```
↳ **Cause**: The Wi-Fi name that was input is not transmitting a 2.4ghz signal _or_ the name was misspelled.<br>
Press the "Get Wi-Fi Scan" button and check the Wi-Fi name you entered against the results to ensure correct capitalization and check for hidden spaces.

```
[ERROR] [WiFiHandler] Can't connect from any credentials, error: _, reason: incorrect password.
```
↳ **Cause**: The password that was input is incorrect. Double check you have the correct password and try again.

```
[ERROR] [WiFiHandler] Can't connect from any credentials, error: _, reason: Timed out.
```
↳ **Cause**: Your router is not responding to the tracker's attempts at connection.<br>
Unplugging ALL your routers and extenders for at least 20 seconds then plugging them back in will usually fix this.

_Note: These error messages will only show on trackers with recent firmware (**0.6.2** or newer)._

## The trackers are connected to Wi-Fi but can't find the server

The most common fixes for "Searching for the server on the local network..." and "Could not find the server" errors are:

1. **Close and reopen SlimeVR**. If changes to the network were made after it was opened, it needs to be relaunched.
1. **Restart your PC**. ___'Restart' specifically___ and not shutdown!
1. **Restart the router**. If you have multiple routers or extenders, be sure to reboot __all of them__ at the same time.
1. **Firewall incorrectly set**. Ensure your Ethernet/Wi-Fi connection is set to **Private**. More details [here](common-issues.md#network-profile-is-currently-set-to-public).
1. **Multiple SlimeVR Instances**. Check that you do not have two copies of the SlimeVR server running on the network.
1. **Firewall issue**. Go to the SlimeVR Server folder, then right click `firewall.bat` and select "Run as administrator" to add the SlimeVR firewall rules to Windows Defender Firewall.

If you are still having trouble, try manually adding the SlimeVR Server to your firewall.

1. Go to **Settings** > **Network & Internet** then click on the text link **Window Firewall** (you may have to scroll down).
1. In the firewall window, click the link **Allow an app through firewall**.
1. Click the **Allow another app...** button, and then **Browse...** in the opened **Add an app** window. If your options are greyed out in the **Allowed apps** window, click the **Change Settings** button to allow changes.
1. In the **File name** text box, type `*.*` and press enter before navigating to `slimevr.jar` in your SlimeVR server folder and select it (if you cannot see files in this folder, try typing `*.*` and pressing enter again to show all files).
1. Click the **Add** button to add the file to your firewall settings.
1. Finally, make sure both public and private checkboxes are selected in the **Allowed apps** window before clicking **OK** to save the changes.

If adding SlimeVR to your firewall has not worked, you can try to diagnose the issue further with the following steps:

1. Make sure Network Discovery is enabled on your active network interface.
1. Disable any VPN software or VPN-enabled hardware.
1. Make sure your trackers are not connected to a Guest Wi-Fi network.
1. Make sure the Wi-Fi network does NOT have AP Isolation enabled.
1. Delete the SlimeVR configuration: Close SlimeVR and delete the config folder at `%AppData%\dev.slimevr.SlimeVR`.
1. If you install and run the SlimeVR server on another device, then close it, the trackers should reconnect to the previously used server.
1. Temporarily disable Windows Defender Firewall or any other antivirus to test if the trackers connect (this includes Portmaster).
   - If the trackers only show up on SlimeVR when Windows Defender Firewall is disabled, then you have a problem with your firewall.
1. Try pinging the tracker from your computer to see if it can be reached by opening Command Prompt (CMD) and run the command `ping <IP>`, where `<IP>` is your tracker's IP (ex. `ping 192.168.0.1`). You can find the tracker's IP using the "Serial console" under the "Settings" tab of the SlimeVR GUI.
   - If the command outputs something like `Reply from 192.168.XXX.XXX: Destination host unreachable.`, then you likely have a problem with either your router or your firewall.
   - If the command outputs something like `Reply from 192.168.XXX.XXX: bytes=32 time<1ms TTL=63`, then you likely have a problem with either your network adapter or your network settings. You may need to enable broadcast packets (or something similar) on your router, as SlimeVR trackers broadcast to `255.255.255.255` to discover your SlimeVR Server.
1. Try hosting a Wi-Fi hotspot either from your computer or your phone and connect your trackers to it to see if they will show up on SlimeVR using it.
   - If the trackers don't show up on SlimeVR, then you likely have a problem with either your trackers or your computer. It may be worth trying disabling your Windows Defender Firewall as per the first step, but using this Wi-Fi hotspot instead.
   - If the trackers show up on SlimeVR, then you likely have a problem with either your router or the network adapter you connect to your router with.
1. Re-flash the firmware to an older version.

If none of these steps have helped you, you can find information about getting further help at [the top of this page](#common-issues).

## The trackers are connected to the SlimeVR server but don't show up

This is usually the result of an issue with the IMU. Plug in your Wemos D1 Mini and check through the serial console under settings in the SlimeVR server. You may see an error like one of the following:
```c
[ERR] I2C: Can't find I2C device on provided addresses, scanning for all I2C devices and returning
[ERR] I2C: No I2C devices found
[ERR] I2C: Can't find I2C device on provided addresses, scanning for all I2C devices and returning
[DBG] I2C (@ D2(4) : D1(5)): I2C device found at address 0x68  !
[ERROR] [ErroneousSensor:0] IMU of type MPU6500 failed to initialize
```

The most common reasons for errors with the IMU are the following:

1. You accidentally set the IMU wrong (i.e. set as MPU6050 when you have an BNO085)
1. You accidentally selected the wrong board type (i.e. set as BOARD_SLIMEVR instead of BOARD_WEMOSD1MINI)
1. The wiring is wrong (e.g. accidentally swapping around D1/D2 and SDA/SCL)
1. There's an issue with the soldering (e.g. not enough solder, cold joint, or bridging between SDA and SCL)
1. You're using a breadboard (Without soldering connections, the IMU often won't be able to communicate with the microcontroller)
1. There's an issue with the IMU itself (e.g. burned trace while soldering, or the chip is downright DOA)

## The trackers are connected to the SlimeVR server but aren't turning up on Steam

- Make sure you installed SlimeVR with [the installer](https://slimevr.dev/download) to have the right SteamVR driver.
- Make sure the SlimeVR addon is enabled in SteamVR Settings > Startup/Shutdown > Manage Add-ons.
- Make sure you have [SteamVR Trackers enabled in the SlimeVR settings](server/configuring-trackers.md#configuring-how-many-virtual-trackers-you-need).

## My WiFi trackers have unusually high ping, ping spikes, or tracking is jittery

If you are experiencing connection problems or high ping (>40ms), **first reboot your router**. This helps in most cases.<br>
Additionally, try moving your router to an elevated position away from large objects, as this can drastically improve signal quality in some cases.

If the issue persists after rebooting and relocating the router, the following list of **router settings** can help in the case of **High ping** and **Jittery tracking**:
* Set channel to **1**, **11**, or **6**. Try all three then go back to the channel that worked best.
* Set channel width to 20mhz. This greatly reduces the risk of side-channel interference.
* Set the 2.4ghz **mode** to b/g/n or a similar lower spec mode containing **n**.

Note: Be sure to only change the 2.4ghz settings, and avoid mode settings that include AC or AX if possible, eg b/g/n/ax.<br>
Some routers will call this 'simple' or 'basic' mode (see below for more examples).
<details>
<summary><u>Verizon call it "Legacy Mode"</u></summary>
<img width="1590" height="715" alt="Verizon" src="assets/img/common-issues_wifi-settings_Verizon.png" />
</details>
<details>
<summary><u>AT&T call it "Max interoperability" mode</u></summary>
<img width="1279" height="659" alt="ATnT" src="assets/img/common-issues_wifi-settings_ATnT.png" />
</details>
<details>
<summary><u>FRITZ!Box call it "WLAN-Standard: WiFi 4"</u></summary>
<img width="715" height="488" alt="fritzbox" src="assets/img/common-issues_wifi-settings_fritzbox.png" />
</details>
<details>
<summary><u>TP-Link call it "Stable Mode" (Found in "Deco" app)</u></summary>
<img width="785" height="865" alt="tplinkdeco" src="assets/img/common-issues_wifi-settings_tplinkdeco.png" />
</details>

To access your router's settings, consult the manual or type the IP address of the router into a browser.<br>
<details>
<summary><u>Common router login addresses</u></summary>
http://192.168.1.1<br>
http://192.168.1.254<br>
http://192.168.0.1<br>
http://192.168.0.254<br>
http://10.0.0.1<br>
http://asusrouter.com (ASUS)<br>
http://myrouter.local (some `Linksys` devices)<br>
http://fritz.box (FRITZ!Box)<br>
http://miwifi.com (Xiaomi)<br>
http://tendawifi.com (`Tenda`)<br>
http://dlinkrouter.local (some D-Link routers)<br>
</details>

In cases where the above settings do not fix the issue, alternative methods of connection are worth considering:
* If you have a Windows PC, try making a dedicated hotspot for SlimeVR by using the Windows Mobile Hotspot feature. The SlimeVR hotspot setup guide can be found [here](https://docs.slimevr.dev/server/alternate-wifi.html)
* Purchasing a dedicated VR router for SlimeVR. A curated list of routers recommended by the SlimeVR community can be found [here](https://docs.slimevr.dev/server/alternate-wifi.html)

In some rare cases, jittering can be caused by having multiple SlimeVR servers open. In this case, reboot all your devices (including your headset) and ensure only one instance of SlimeVR is running at a time.

Steam Frame users experiencing issues are advised to disable **Multi-Link Streaming** and use only the dedicated Steam Frame dongle for wireless VR streaming.

## My WiFi trackers are having trouble staying connected, or are disconnecting

If you are experiencing connection problems, **first reboot your router**. This helps in most cases. 


If the issue persists after rebooting the router, the following list of **router settings** can help in the case of **disconnections** and **connectivity** issues:
* Set security settings to WPA2 (often called WPA2 PSK)
* Split your Wi-Fi into separate 2.4GHz and 5GHz bands (this helps a lot if your trackers are losing connection)
* Disable `Fast Roaming`
* Disable `Beamforming`

To access your router's settings, type the IP address of the router into a browser or use the APP associated with the router brand. Information regarding these can be found by consulting the manual or checking the underside and back of the router, as most will have their login information on a sticker attached to the router itself.


If the above settings do not fix the issue, try a Windows Hotspot if you have a Windows PC, or consider purchasing a dedicated VR router.<br>
More info here: https://docs.slimevr.dev/server/alternate-wifi.html

## My tracker keeps flashing

This is intended behavior, the number of flashes lets you know the current status of your tracker. Check the top of the [the setup page for more info](server/initial-setup.md#test-your-trackers).

## My aux tracker isn't working
- Ensure that the tracker was powered off before the aux tracker was connected.
- In order to make sure your aux tracker is set up, you need to specify it in your `defines.h` uploaded to the primary tracker's firmware. Check the [bottom of the section mentioning defining the pins on the configuring the SlimeVR firmware page](firmware/configuring-project.md#define-pins-of-the-selected-board). Alternatively, you should ensure that you have correctly soldered VCC to AD0 on your aux tracker IMU.

## Sensor was reset error

Check your INT wire, there is either a bad connection or you have it connected to the flash pin. If you are building your tracker on a breadboard, your connections may be not firm enough and cause this error.

## Tracker shows "Can't find sensor type for sensor 1" in the serial console

This indicates the tracker does not have an extension attached, and is expected for trackers without an extension attached.
If your tracker has an extension attached, try replacing the extension cable (with the tracker turned off) and see if the error persists.

## Trackers are drifting more than expected

- Make sure that the tracker is placed on a solid, vibration free surface when powered on. The sensors need to calibrate for 10-20 seconds in a stable environment. If your trackers use an IMU besides BNO085 and ICM-45686, you may need to perform additional [IMU calibration](server/imu-calibration.md).
- Additionally, after 15 or more minutes of use, take the trackers off and place them flat for 10-20s before putting them back on. This ensures that the IMU adjusts to your body temperature.

## Ankle and foot trackers appear as one tracker
This is normal. SlimeVR combines the position of the ankle tracker with the rotation of the foot tracker, which means SteamVR only reports one foot tracker.

## My trackers are bound to the wrong body part in SteamVR
Make sure your trackers are assigned to the right body parts in SlimeVR.

## Moving one tracker moves other body parts in VRChat
- Ensure your settings are correct. You can find our recommended settings in the ["VRChat Configuration" section](tools/vrchat-config.md) of our documentation.
- Ensure that IK calibration range is set to 0.2m in VRChat.
- Ensure that Legacy Calibration and Legacy IK are both disabled in VRChat

## Trackers are moving in the wrong direction when I move

- Use the Automatic mounting calibration instead of manual.
- Make sure your mounting orientations for your trackers in the server are correct to where they are on your body (you may have to lie about them for certain setups)
**DIY-Only:** You may have specified a wrong `IMU_ROTATION` value in your `defines.h` file. Take note of which trackers are the issue and refer to the [configuring the SlimeVR firmware page](firmware/configuring-project.md#adjust-imu-board-rotation) to get the board's rotation right.
If it’s only off by a few degrees, shift your trackers inwards or outwards a bit, then redo automatic mounting calibration.

## My feet sink into the floor / I'm sliding a lot

- Make sure "Skating correction" and "Floor clip" are enabled in the SlimeVR Settings > Tracking settings.
- Ensure your height in both SlimeVR and VRChat is set to your real height. You can measure this accurately using the 'Calculate my height automatically' button under the Body Proportions tab in SlimeVR.
- Experiment with different mounting that might be more stable for your SlimeVR trackers, such as mounting thigh trackers closer or further from your knees, and more or less outwards.

## My feet are incorrect/move incorrectly
- Ensure Feet Mounting Calibration is completed after doing a Full Reset in the SlimeVR server.
- Try changing the angle of your feet; higher or lower angles may work better depending on your body type. They should not be tilted to either side during foot calibration.
- Try adjusting the position of the foot tracker. We recommend the flattest part of your foot, in-line with your second toe, and closer to your ankle than your toes.
- Some avatars can have issues with full-body tracking, try switching to an alternative avatar and recalibrating in VRChat. SlimeVR has a VRChat avatar of our mascot which is perfect for testing, and can be found [here](https://vrchat.com/home/avatar/avtr_f66839b2-3ae8-45ef-b5a5-0e768d5c6d34).

## My avatar floats above the ground

- Make sure your floor level is correct by redrawing your boundary and ensure your floor level is set by touching the controller against the floor. If on Quest or other standalone headsets, clear your boundary history beforehand.
- Ensure your height in both SlimeVR and VRChat is set to your real height. You can measure this accurately using the 'Calculate my height automatically' button under the Body Proportions tab in SlimeVR.
- Some avatars can have issues with full-body tracking, try switching to an alternative avatar and recalibrating in VRChat. SlimeVR has a VRChat avatar of our mascot which is perfect for testing, and can be found [here](https://vrchat.com/home/avatar/avtr_f66839b2-3ae8-45ef-b5a5-0e768d5c6d34).
- If you are using a Quest headset, turn off `Use in a lying position` (or similar options) in the headset settings. This can cause both floating and sinking issues.

## My legs don't bend

- Make sure you have upper leg trackers above your knees and assigned as "Thigh" trackers as well as ankle trackers just above your ankles assigned as "ankle" trackers.
- Make sure your ankle trackers are on your ankles and not your feet.
- If your legs bend in the SlimeVR preview but not in-game, it is likely a settings issue. Ensure your settings are correct. For VRChat, you can find our recommended settings in the ["VRChat Configuration" section](tools/vrchat-config.md) of our documentation.

## My legs cross when sitting down

- During Full Reset and Mounting Reset, make sure your legs go straight down vertically, keeping your feet positioned 8cm to 15cm apart depending on your build. This might feel unnatural, but it's okay.
- Try mounting your upper leg trackers more outwards, at an angle.
- Try mounting your upper leg trackers higher on your thighs or lower on your upper legs depending on your build.
- Reset your body proportions and height in the body proportions menu using the 'Calculate my height automatically' button.
- Use yaw reset to correct leg crossing: [assigning a keybind for resetting](server/setting-reset-bindings.md).

## One of my leg is higher than the other

Shift your upper leg trackers a bit; try out other mounting positions and orientations for your upper leg trackers.

## AutoBone / Automatic body proportions calibration isn't working

If AutoBone isn't working properly for you, you can find a list of common issues and debugging information in the ["Common Issues / Debugging" section of the body proportions configuration page](/server/body-config.md#common-issues--debugging).

## No serial device appears / "Looking for trackers" / "Connection to serial lost, Reconnecting..."

If you are having trouble with your tracker(s) not being detected for the "Connect trackers" step, not showing up in the serial console, not showing up in the web firmware tool, or not being detected in VSCode, then make sure you check the following:
- If you are using official trackers, ensure that they are turned on and the blue light is blinking. If the blue light is not blinking, there may be other issues.
  - For most DIY trackers, they should be turned **off** as a safety precaution as the ESP should be powered by USB directly.
- If you are using DIY trackers, ensure you are plugging in the microcontroller module (the ESP, like Wemos D1 Mini which usually has Micro USB), not the charging module (TP4056, which usually has USB C).
- Ensure that your cable is a data cable. Some cables are charging only and therefore cannot be used to connect to serial.
- Ensure that the appropriate drivers are installed. For official trackers and most DIY trackers, you'll need CH340/CH341 drivers. Some other DIY trackers need FT232 drivers.
  - CH340/CH341 drivers are installed when installing SlimeVR, but can also be found at <https://www.wch-ic.com/downloads/CH341SER_EXE.html>.
    - Note: Some ESP breakout boards (DIY) come with counterfeit CH340 chips, which don't work with the latest drivers. To work around this, you can use <https://github.com/SHWotever/FakeCH340DriverFixer#how-to-use> (not provided by SlimeVR, please be careful) to automatically detect these fake chips and correct the driver version. You can also find information on how to spot the counterfeits on the same page.
  - FT232 drivers can be found at <https://ftdichip.com/drivers/vcp-drivers/>.
- Make sure the cable is seated properly, this is usually accompanied with a click as it seats into place.

You can easily determine the type of chip you have using Device Manager. Open Device Manager, and under one of the categories (usually "Ports (COM & LPT)" or "Other devices") you'll find one of the following:
- CH340: "USB-SERIAL CH340"
- FT232: "USB Serial Converter"

## Please specify upload_port while updating firmware / trying to upload firmware fails

This error indicates there is interference between your computer and the tracker. Check the following:

1. Make sure your USB cable from the tracker is plugged firmly into your PC.
1. Make sure that your USB cable is a data and charging cable (it is suggested you try other cables or devices with the cable).
1. Make sure that your drivers are up to date.
2. You may have a counterfeit CH340 module on your DIY tracker. Try running [FakeCH340DriverFixer](https://github.com/SHWotever/FakeCH340DriverFixer) for compatible drivers.

Additionally, this can be caused by software hogging COM ports (**VSCode and Cura can be the cause of this**).

## Quest Pro controllers cause high latency / lag

Quest Pro controllers can use 2.4 GHz Wi-Fi to connect to your headset, this can cause interference with SlimeVR trackers as they also use 2.4 GHz Wi-Fi. The easiest current solution is to change your 2.4ghz Wi-Fi channel through your router, though this may not always work. If you wish to find the Quest Pro controller's Wi-Fi, it should be called something like "DIRECT-Meta-XXXX". You can read the [Meta support article for Wi-Fi troubleshooting for the Quest Pro controllers](https://www.meta.com/help/quest/articles/getting-started/getting-started-with-quest-pro/wi-fi-troubleshooting-touch-pro-controllers/) for more information.

## Magnetometer value is `0.0/0.0/0.0` on SlimeVR server
This is intended behavior due to hardware limitations of the ESP8266.
There is not enough time to fetch the raw data and send it to server, because ESP8266 utilizes bit-banging and time for I2C transactions is limited.
It does not mean your sensor is dead or SlimeVR is not using magnetometer sensor.

For more information, checkout this [github issue](https://github.com/SlimeVR/SlimeVR-Tracker-ESP/issues/510#issuecomment-3704191542).



## References

* [BNO08X calibration documentation](https://xdevs.com/doc/CEVA/BNO080-BNO085-Sesnor-Calibration-Procedure.pdf)
* [MPU-9250 product specification](https://invensense.tdk.com/wp-content/uploads/2015/02/PS-MPU-9250A-01-v1.1.pdf)
