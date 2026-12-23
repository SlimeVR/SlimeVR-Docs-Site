# Toe Tracking

> [!NOTE]
> Toe tracking currently only works **in the latest release candidate**. Make sure you've
> switched to that if you want to use it.

SlimeVR supports toe tracking, provided the app or game you want to use it with also has
support for it. The number of trackers you can use and the setup vary based on the game
or app as well.

- TOC
  {:toc}

## SlimeVR Setup

SlimeVR allows for one tracker per toe. It might be difficult or impossible to
fit a tracker on each toe, however, so assign as many of them as you want.

To assign toe trackers, make sure that your trackers are connected to SlimeVR,
then open the "Tracker Assignment" page. By default this should show you the
"Body" tab; at the top you can switch it to "Toes".

![The "Tracker Assignment" page with the "Toes" tab highlighted](../assets/img/toe-tracking/toe-tracking-page.png)

Here you can assign trackers to toes as usual. To switch between the sides, use
the "Left foot/Right foot" switch at the top.

## Toe Tracking In VRChat

VRChat doesn't have native toe-tracking support as of yet, but you can achieve the same
result using OSC and avatar parameters.

### Tracker Setup

VRChat supports **up to 3 trackers** on your toes: one on your big toe, one on your little
toe, and one on the middle three toes combined. You can use fewer; in that case, SlimeVR
will try to estimate the remaining toe positions based on the information it has.

### Avatar Setup

You will need an avatar with a full set of toe bones. Each toe should have one
bone, named like so:

- `Big_Toe_L` / `Big_Toe_R`
- `Index_Toe_L` / `Index_Toe_R`
- `Middle_Toe_L` / `Middle_Toe_R`
- `Ring_Toe_L` / `Ring_Toe_R`
- `Little_Toe_L` / `Little_Toe_R`

#### 1. Required VRC Plugins

Install the following plugins:

- [SlimeVR Extended Rig Support](https://github.com/Sebane1/VRCSlimeVRExtendedRigSupport) - Adds various additional tracking points to VRChat avatars
- [OSCmooth](https://github.com/regzo2/OSCmooth) - Lets you add smoothing to parameter-driven avatar animations

#### 2. Add Toe-Tracking Compatibility

From the top menu, click `Tools > Toe Rig > Add Toe Tracking Compatibility`.

This should open a panel named "Toe Tracking Configurator".

![Menu navigation for the "Add Toe Tracking Compatibility" button](../assets/img/toe-tracking/add-toe-tracking-compatibility.png)

#### 3. Assign Properties

In this panel, find "VRC Expression Parameters" and "Target Animator
Controller" properties. Assign your avatar's expression parameter and FX
controller assets.

![Assigning the "Expression Parameters" and "FX controller" assets to the respective properties](../assets/img/toe-tracking/assign-variables.png)

#### 4. Optional Settings

- Uses OSC Smooth - Allows using the OSCmooth plugin for network smoothing.

![The location of the "Uses OSC Smooth" setting](../assets/img/toe-tracking/uses-oscsmooth.png)

- Invert Values - Inverts toe movement, handy if the toes would otherwise move in the wrong direction.

![The location of the "Invert Values" setting](../assets/img/toe-tracking/invert-values.png)

- Quest Mode - Significantly reduces splay fidelity in order to reduce file size.

![The location of the "Quest Mode" setting](../assets/img/toe-tracking/quest-mode.png)

#### 5. Auto Fill Bones

Click the "Auto Fill Bones" button. This will try to automatically assign the
toe bones to their respective properties. Verify that everything got filled out
correctly.

![The "Toe Tracking Configurator" panel with the "Auto Fill Bones" button highlighted](../assets/img/toe-tracking/auto-fill-bones.png)

If this process failed, or your avatar doesn't have five toes on each foot
(e.g., furry avatars), you can assign them manually. With fewer toes, assign the
ones you can, making sure that **the last bone is always assigned to the little
toe property**.

![Manual assignment of toe bones](../assets/img/toe-tracking/assign-bones.png)

#### 6. Generate Toe Support

At this point you can click "Generate Toe Support". This might take a while; be
patient with it.

![The "Toe Tracking Configurator" panel with the "Generate Toe Support" button highlighted](../assets/img/toe-tracking/generate-toe-support.png)

#### 7. OSCmooth

If you selected "Uses OSC Smooth" earlier, it's now time to set it up. If you didn't, feel free to skip this step.

1. In the top menu, click `Tools > OSCmooth`.

    ![Menu navigation for the OSCmooth button](../assets/img/toe-tracking/oscsmooth.png)

1. Click "Use Playable Layer Parameters".

    ![The OSCmooth panel with the "Use Playable Layer Parameters" button highlighted](../assets/img/toe-tracking/oscsmooth-use-playable-layer-parameters.png)

1. Remove clothing toggles and parameters that don't require smoothing.

    ![The OSCmooth panel with the "remove" buttons for the unnecessary parameters](../assets/img/toe-tracking/oscsmooth-remove-clothing-toggles.png)

1. Make sure the toe parameters are kept around.

    ![The OSCmooth panel with the "Parameter Configuration" list containing toe parameters](../assets/img/toe-tracking/oscsmooth-leave-toe-parameters.png)

1. Click "Apply OSCmooth to Layer".

    ![The OSCmooth panel with the "Apply OSCmooth to Layer" button highlighted](../assets/img/toe-tracking/oscsmooth-apply-to-layer.png)

#### 8. Upload Your Avatar

At this point you should be done. Upload your avatar and test your toe tracking.

## Toe Tracking With VMC

### Tracker Setup

Toe tracking support will depend on the app. Most will only support one toe
bone per foot. Currently only VNyan has support for the full set of five bones.

### Avatar Setup

VNyan supports our individual toe tracking, as long as you have an avatar with the toe bones named like so:

- `LeftBigToe` / `RightBigToe`
- `LeftIndexToe` / `RightIndexToe`
- `LeftMiddleToe` / `RightMiddleToe`
- `LeftRingToe` / `RightRingToe`
- `LeftLittleToe` / `RightLittleToe`

For any other app, make sure your avatar's toe bones are assigned as "Toes" in
the [Unity humanoid avatar mapping](https://docs.unity.com/en-us/engine/6000.3/manual/animation-section/animation-mecanim/avatar-creationand-setup/class-avatar). Toe tracking automatically works from there.

## Toe Tracking With BVH

BVH files exported from SlimeVR will contain all five toes automatically. You
can use them in your favorite 3D software without issue.
