# Motion Capture with Blender

## 1. Installing Blender

Start by installing Blender. You can download it from <https://blender.org/>.

The motion capture add-on supports versions from v4.2 until v5.2, pick one of
those.

## 2. Installing Required Add-ons

You'll need to install a couple add-ons. To do this, within Blender go to `Edit > Preferences`.
This should open up the "Preferences" window. Navigate to "Get
Extensions". If prompted, allow online access. For each add-on, you can search
for them and click "Install". Get the following ones:

- VMC Link
- VRM Format

<details> <summary>If you prefer installing extensions offline.</summary>

If for whatever reason you want to install the extensions offline, manually,
you can download them from their respective sites:

- https://extensions.blender.org/add-ons/vmc-link/
- https://vrm-addon-for-blender.info/en-us/

> [!CAUTION]
> Make sure you are using version **4.0** of VMC Link!

To install them, you can drag and drop the downloaded extensions onto Blender,
or alternatively you can go to the "Add-ons" section in "Preferences", click
the downwards arrow in the top right, then pick "Install from Disk..."
</details>

## 3. Configuring the Add-ons

The VMC Link tab is preconfigured with the port needed. Just select the
armature of your model in "Targets", and it will automatically try to map the
bones. Once you made sure that the mappings are all correct, Blender is ready for
Mocap!

> [!NOTE]
> You can improve the performance of this setup by switching your
> "Viewport Shading" to "Solid" instead of "Material".

## 4. SlimeVR Setup

In the SlimeVR app go to `Settings > VMC`.

- At the top enable "Toggle the sending and receiving of data".
- For improved arm-tracking, it's recommended that you set the pose SlimeVR expects for
    mounting calibration to be "Forward". This can be done in "Tracking Settings" under "Arm tracking".

### Mocap Mode

For doing Mocap, pick a VRM model that matches the armature used in Blender.

Disabling the "Anchor at hips" toggle let's you move freely in Blender. This does require
you to have head and foot trackers besides the usual body trackers (chest, hip, upper and lower legs).

### Recording Mode

In VMC Link (in Blender), click the "Start Receiver" button to connect Blender and SlimeVR. Do a normal
full-body calibration.

To begin motion capture, press the "Start Recording" button. It can be helpful to start the recording
in the **T-pose**!

When you are done, click "Stop Recording". Before checking if the recording worked out, also click
"Stop Receiver", otherwise the recording might start glitching.
