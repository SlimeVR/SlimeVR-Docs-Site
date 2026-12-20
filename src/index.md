# SlimeVR Documentation

Welcome to the SlimeVR documentation. This site covers how to
[build your own SlimeVR trackers](./diy/index.md),
[install or update an existing tracker's firmware](./firmware/index.md),
[install and configure the SlimeVR Server](./server/index.md), and
[provides a wide collection of community built tools](./tools/index.md).

## What Is SlimeVR?

SlimeVR is a set of open-source full-body trackers for VR, Mocap, and VTubing.
The project aims to be versatile and customizable to suit each user's needs.
For a more detailed explanation of how SlimeVR works, check
[SlimeVR 101](./slimevr101.md).

## I Have Prebuilt Trackers, What Do I Do Now?

Welcome new SlimeVR user, we're happy to have you here! For the simplest setup
process we suggest you visit our [Quick Setup Guide](./quick-setup.md).

## How Do I Get My Hands on Those Sweet Sweet SlimeVR Trackers?

There are several ways of obtaining SlimeVR trackers.

> [!NOTE]
> A minimum of 5 trackers are required for proper full-body tracking (FBT), but
> at least  6 is strongly recommended for more accurate spine tracking. There
> are ways to use other devices, such as Joy‑Cons or phones as trackers, but
> the tracking quality will be quite limited compared to dedicated SlimeVR
> trackers. However this might be a good way to test if SlimeVR is for you
> without having to commit to purchasing a set.

### 1. Buying Trackers

#### Fully Built Trackers Directly from SlimeVR

![SlimeVR Trackers](./assets/img/slimeVRTrackers.jpg)

Getting trackers from SlimeVR themselves is the recommended way of acquiring a
set. Not only do you get outstanding warranty and technical assistance, but you
also support the developers this way.

Currently two types are sold by the team, the older style "SlimeVR 1.2"
trackers and the newer "Butterfly" trackers. The former uses Wi-Fi to connect
to your setup, the latter comes with a dongle you can use. You can find both on
the [SlimeVR website](https://slimevr.dev/buy).

This option is a pre-order. Please check the product page for estimated
shipping times for new orders. Actual shipping times might vary due to
production delays and other unforeseen circumstances.

### 2. Third-Party Sellers

Third-party sellers are common, with prebuilt trackers sold on the
[SlimeVR Discord](https://discord.gg/SlimeVR) marketplace forum. Designs and
specifications vary from seller to seller, so we recommend doing your research
before deciding what to go with.

While we try to make sure that all sellers in the marketplace follow the rules,
we are not responsible for any issues that arises with third-party sellers. We
strongly recommend using a payment provider with purchase protection, such as
PayPal or debit/credit cards. Your seller will be responsible for your
technical support as well.

Any two SlimeVR trackers, be that from the team themselves or from a third-party,
will provide the same tracking quality, however depending on the exact sensor
(IMU) used, your drift times might be significantly different. To get an idea
of what options there are and help you decide what to get, head on over to the
[IMU comparison page](./diy/imu-comparison.md). Furthermore trackers can be
either Wi-Fi-based like the "SlimeVR 1.2" trackers, or dongle-based, like the
"Butterfly" trackers, otherwise known as "smol slimes".

> [!WARNING]
> SlimeVR cannot ensure that non-marketplace trackers from sites like Amazon,
> AliExpress, eBay, Facebook Marketplace, and so on meet any quality requirements.
> We recommend not purchasing from these sites and sticking with either official
> SlimeVR trackers or with the marketplace forum.

### 3. Building Trackers Yourself From Scratch

![Example DIY build](./assets/img/exampleBuild.jpg)
<center>Example build by NightyIceC00kie</center>

Building trackers from scratch yourself is the cheapest method of acquiring a
set. This documentation covers the full process, from getting parts, to putting
them together. If you are interested, head on over to the
[DIY section](./diy/index.md).

### 4. Alternative Tracking Options

If you have a set of Mocopi or Haritora trackers, there are projects for making
them work with SlimeVR, which can improve their tracking for games.

- Using [Mocopi trackers with SlimeVR](https://www.sony.net/Products/mocopi-dev/en/documents/beta/HowToBetaFunctions_SlimeVR.md).
- Using [HaritoraX trackers with SlimeVR](./tools/slimetora.md).

In a pinch, or if you want to just give SlimeVR a try without committing to
purchasing more hardware, you can also:
- Use [a phone with SlimeVR](./tools/owoTrack.md).
- Use [Nintendo Switch Joy‑Cons with SlimeVR](./tools/slimevr-wrangler.md).

These options may be subpar when compared to actual SlimeVR
trackers. We suggest you do not invest heavily in buying old phones or
Joy‑Cons.

Note that tracking quality may vary depending on make and model (for example,
third-party Joy‑Cons almost never work). Users commonly experience issues with
connection stability and application crashes. You also need to find a
way to mount the devices to your body.

If you have any problems, feel free to reach out on the [SlimeVR Discord](https://discord.gg/SlimeVR).
