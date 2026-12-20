# OSC (Standalone Tracking)

OSC stands for Open Sound Control. It was originally developed to be used to
connect and control music equipment in a simple, open, and standard way. VRChat
developed a system for it to be used to control the avatar and virtual
trackers, allowing for full-body tracking on any headset that supports
standalone VRChat. More details can be found on [VRChat's OSC documentation](https://docs.vrchat.com/docs/osc-overview).

## Compatible Headsets

For a full list of headsets that support standalone VRChat, visit the
[official VRChat documentation](https://wiki.vrchat.com/wiki/Getting_Started#Standalone_devices).

## OSC Setup

Before you worry about setting up OSC, you should make sure that your
trackers are set up and connected to SlimeVR. The necessary steps for
getting OSC working vary depending on the device you installed SlimeVR to.

### Server Running on the Headset

If you've installed SlimeVR onto your headset, SlimeVR will automatically find
VRChat, so you don't need to tell it where to look. Feel free to skip to the
[SlimeVR settings section](#slimevr-settings).

> [!NOTE]
> Usually it's recommended that you run the server on something other than your
> headset, if possible. Updates to your headset's (especially Quest's)
> operating system can cause issues, such as the SlimeVR app being randomly
> closed without you asking. It is also extra work your headset needs to do,
> which can make game performance (slightly) worse and affect your battery
> life.

### Server Running on a Separate Device

If you've installed SlimeVR onto some other device that is not your headset
(e.g. an Android phone or a computer), you may need to tell it how to reach
VRChat. The instructions below show you how to do this on Quest headsets. For
other models, you might need to look up the equivalent steps yourself.

### 1. Getting Your Quest's IP Address

Put on your headset and open the settings app.

From the available menu options on the left, navigate to "Wi-Fi".

![The Quest settings menu with the Wi-Fi submenu highlighted](../assets/img/osc/settings-go-to-wifi.png)

On this page, find the section labelled "My networks". Under it you should see
the list of Wi-Fi signals that your Quest can see. Find and click on the one
that your headset is connected to. Generally, this will be the one at the very
top, which should say "Connected" under the network name. In this example, it is
the one named `MyAwesomeWiFi`.

![The Quest settings Wi-Fi page with the connected Wi-Fi highlighted](../assets/img/osc/settings-click-wifi.png)

This will bring you to a page with various information listed about your Wi-Fi
connection. Scroll down until you see one labelled "IP address". Under it you
should see the IP address of your headset. This should be made up of **four
numbers** separated by dots/periods. In this example, it is `192.168.1.111`.

Write this down somewhere, you'll need it during the next step.

> [!WARNING]
> There are several similar looking options in the list. Right below the "IP
> address" option are ones called "Gateway" and "Subnet mask". **Don't mix them
> up**, they will not work in place of the IP address.

![The Quest settings Wi-Fi page with the Quest IP address highlighted](../assets/img/osc/settings-check-ip.png)

### 2. SlimeVR Settings {#slimevr-settings}

Now that you have your Quest's IP address, go back to SlimeVR, you'll need to make
some changes to the settings.

Go to the settings menu (bottom left on PC, top right on phones), then navigate to the
"VRChat OSC Trackers" page. This should be in a group named "OSC" on PC, or accessible
via the dropdown at the top on mobile.

> [!WARNING]
> Next to the "VRChat OSC Trackers" page, there are the "OSC router" and "VMC"
> pages. These look very similar, but they are used for entirely different
> purposes. If you accidentally change settings in here, you may need to undo
> them later for OSC to work.

![The SlimeVR settings menu with "VRChat OSC Trackers" highlighted](../assets/img/osc/slimevr-osc-tracker-settings.png)

First, at the very top, enable VRChat OSC Trackers. This tells SlimeVR to
stream your tracking data through OSC.

![The "Enable VRChat OSC Trackers" option in SlimeVR](../assets/img/osc/slimevr-turn-on-osc-trackers.png)

Right below this, make sure you also turn on "Enable OSCQuery". OSCQuery allows
SlimeVR to fetch your headset and controller positions from VRChat. This
improves tracking quality.

![The "Enable OSCQuery" option in SlimeVR](../assets/img/osc/slimevr-turn-on-oscquery.png)

Now it's time to grab the IP address you have written down. Skip this if you
have SlimeVR running on your headset.

Scroll down until you find a text field labelled "Network address". By default
this should have the value `127.0.0.1`. Change it to your Quest's IP address.
Make sure you double-check that you've put it in correctly.

> [!WARNING]
> Above this "Network address" field you'll see a group labelled "Network
> ports", with two separate fields, "Port In" and "Port Out". Unless you know
> exactly what you are doing and why, **do not change these**. By default they
> should say "9001" for "Port In", and "9000" for "Port Out".

![The "Network address" field with the correct IP put in](../assets/img/osc/slimevr-edit-network-address.png)

The last step within SlimeVR is to configure the tracking points that will be
sent to VRChat. There are two possibilities here.

#### Option 1: You **don't** have arm trackers

Turn **on** the options for "Chest", "Hip", "Knees", and "Feet", and turn **off** "Elbows".

![The "Trackers" options in SlimeVR with everything except "Elbows" turned on](../assets/img/osc/slimevr-osc-trackers-without-arms.png)

#### Option 2: You **do** have arm trackers

Turn **on** all of the tracking points.

![The "Trackers" options in SlimeVR with everything turned on](../assets/img/osc/slimevr-osc-trackers-with-arms.png)

> [!NOTE]
> This option refers to what tracking points will appear in VRChat, not to what
> trackers you have on you. This is why turning on "Feet" is necessary, even if
> you don't have foot trackers.

### 3. VRChat Settings

Open VRChat on your headset.

Open your action menu by holding down the button that normally opens your quick menu.
Select "Options", and from there pick "OSC". Make sure it's enabled.

![Navigating to "OSC" in the VRChat action menu](https://user-images.githubusercontent.com/737888/154179201-ec413948-7013-494a-81fb-4b5e1129cf5f.jpg)

If you did everything right, when you open your quick menu, the option that
normally says "Sit/Stand" should now be replaced with a "Calibrate FBT" button.

Before you continue, now is the perfect time to go through your VRChat settings
and set them up correctly. Head on over to the
[relevant section](../tools/vrchat-config.md) for more information. Pay special
attention to the "Allow Sending Head and Wrist VR Tracking OSC Data" option. If
this wasn't on before, you'll need to redo your mounting calibration.

Once that's done, walk over to a mirror, open the quick menu, and press the
"Calibrate FBT" button. Do a full reset, make a T-Pose, lining yourself up with
your avatar in the mirror, pull both triggers, and you're done!

> [!NOTE]
> If SlimeVR is running on your Quest and the trackers are initially
> misaligned, you can navigate to the IK settings in VRChat's quick menu and
> press "Auto-Center OSC Trackers" once or twice.

## Troubleshooting

> I can't access my Wi-Fi settings inside my Quest.

If parental protection is enabled on your headset, your guardian might have
disabled your access to the Wi-Fi page. Ask them for help.

> I did everything correct, but the "Calibrate FBT" button doesn't appear.

You probably missed something. The following are common causes of issues:

- Did you write down the headset's IP address correctly? Make sure you didn't
    make an error.
- Did you turn on "VRChat OSC Trackers" in SlimeVR?
- Did you mess with the ports listed in the OSC page of SlimeVR?
- If everything else is set correctly, open the quick menu, go to the Settings
    tab, then scroll down to the "Tracking & IK" section and make sure
    "Allow FullBody Tracking FBT" is enabled.

> Everything was working perfectly before, but not anymore.

Check your headset's IP again. Devices can get new addresses assigned if they
are turned off for an extended period of time or the router gets restarted. If
this was the case, you can prevent this from happening in the future if you
have access to your router's settings by assigning a static IP address to your
headset.
