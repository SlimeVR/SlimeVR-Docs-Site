# Using SteamVR trackers (Vive/Tundra) along with SlimeVR

## Technical details

SteamVR trackers (such as Vives and Tundras) do work in tandem with SlimeVR _to some extent_.

They are basically treated as Slime trackers within the SlimeVR server, meaning their position is currently ignored.

Further complete support for making use of the Vives' positional data is planned in v22.

## Adding SlimeVR elbow trackers with SteamVR trackers

There are 2 ways to do this:

1. From the HMD, requiring 1 **chest** tracker + 2 **upper arm** trackers.
1. From the controllers, requiring only 2 **lower arm** trackers.

Before doing this, make sure shoulder tracking is disabled in VRChat's tracking settings!

#### From HMD (most comfortable, allows for easy knee trackers)

1. Make sure that `Force arms from HMD` in SlimeVR's Tracking settings is **enabled**.
1. Wear and assign trackers on the upper arms and chest.
1. Enable the SteamVR trackers for elbows. *Only enable the SteamVR tracker for chest if you are using lock-hip or lock-head in VRChat. If you use lock-all, you will probably want to keep the single vive on your hip as that will provide you greater spine tracking fidelity (due to SlimeVR's chest tracker not being as accurate as a Vive).*
1. Full Reset and Reset Mounting.

#### From controllers (takes less trackers)

1. Make sure that `Force arms from HMD` in SlimeVR's Tracking settings is **disabled**.
1. Wear and assign trackers on the lower arms.
1. Enable the SteamVR trackers for elbows only.
1. Full Reset and Reset Mounting.

The default reset pose is an i-pose (arms straight down to the side), and the current mounting calibration pose is upper arms going back, and lower arms and hands going forward. You can change the mounting reset pose in the settings.

## Other combinations

Pretty much any combination is possible and will get you decent results **as long as you're not skipping a body part**.

For example “SlimeVR chest + Vive hip + SlimeVR thighs + Vive feet” would work.

“Vive hip + feet, and either SlimeVR elbows (lower arm) or SlimeVR chest + elbows (upper arms)” would also work just fine (see [above](steamvr-trackers-mixing.md#adding-slimevr-elbow-trackers-with-steamvr-trackers)).

1. Assign your Vive trackers to their respective body parts.
1. Only enable the SteamVR trackers you want to add in SlimeVR's settings.
1. Full Reset and Reset Mounting.
