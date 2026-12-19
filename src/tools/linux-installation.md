# Running SlimeVR

The recommended way to run SlimeVR on Linux is to download it from Steam, which ships the server, GUI, driver, and will prompt you to install the udev rules (required for the serial console) upon opening. Other installation methods require you to [install the OpenVR driver manually](#installing-openvr-driver).
For all installation methods listed below, configs will be stored in `$XDG_CONFIG_HOME/dev.slimevr.SlimeVR` (`$XDG_CONFIG_HOME` is usually `~/.config/`), and logs will be stored in `$XDG_DATA_HOME/dev.slimevr.SlimeVR` (`$XDG_DATA_HOME` is usually `~/.local/share/`).

## Steam

[Click this hyperlink to open the installation page in the Steam Client](steam://install/3245490).

## Arch Linux

Install [`slimevr-beta-bin`](https://aur.archlinux.org/packages/slimevr-beta-bin) from the AUR.

## Fedora

Install the [.rpm package](https://github.com/SlimeVR/SlimeVR-Server/releases/latest/download/SlimeVR-amd64.rpm) from the latest server release on GitHub.

## Debian/Ubuntu/Mint

Install the [.deb package](https://github.com/SlimeVR/SlimeVR-Server/releases/latest/download/SlimeVR-amd64.deb) from the latest server release on GitHub.

## NixOS

Add the [`slimevr`](https://search.nixos.org/packages?channel=unstable&show=slimevr&query=slimevr) package to `environment.systemPackages` in your system configuration.

## AppImage (for other distributions)

The latest AppImage can be downloaded [from the GitHub releases](https://github.com/SlimeVR/SlimeVR-Server/releases/latest/download/SlimeVR-amd64.AppImage). The package built for your distribution should be preferred if available, since the AppImage does not include the udev rules or Java.

The SlimeVR Server depends on Java 17, so you'll need to install it on your system in a way that SlimeVR can access, since the AppImage does not yet bundle the JRE.

### Option 1: Install Java globally

The simplest and most straightforward way to set up Java is to install it through your Linux distribution's package manager. The specific package name will vary between each distribution, but it will likely have `openjdk` in the name. You'll want the `jre` variant (though `jdk` will work fine, it will just take up more space on your disk).

Ubuntu:

```
sudo apt install openjdk-17-jre
```

Arch Linux:

```
sudo pacman -S jre17-openjdk
```

Once installed, the SlimeVR AppImage should automatically detect and use this version of Java to run the internal server.

### Option 2: Portable Java

An alternative to installing Java globally is to download and extract a portable version of the Java runtime.

#### 1. Set up the folder structure

To keep things clean, you'll want to create a new folder for SlimeVR and its dependencies. Create a new folder inside your home directory named "SlimeVR", then move the AppImage you downloaded earlier into it.

#### 2. Download the Java 17 JRE archive

You can press this button to download the latest Adoptium JRE archive directly:

<script>
async function downloadLatestAdoptium() {
  const latestFiles = await(await fetch('https://api.adoptium.net/v3/assets/latest/17/hotspot?os=linux&architecture=x64&image_type=jre')).json();

  if (!latestFiles || (Array.isArray(latestFiles) && !latestFiles.length)) {
    console.log('Unable to find any releases :c');
    return;
  }

  let latestFile = (Array.isArray(latestFiles) ? latestFiles[0] : latestFiles).binary.package.link;
  console.log('Found latest Adoptium release:', latestFile);

  window.open(latestFile);
}
</script>

<button onclick="downloadLatestAdoptium()">Download Latest Adoptium 17 LTS</button>

Or you can download it yourself from the releases page here:

<https://adoptium.net/temurin/releases/?version=17>

#### 3. Extract and rename

1. Extract the downloaded archive (ex. `OpenJDK17U-jre_x64_linux_hotspot_17.0.5_8.tar.gz`) into the folder we created in step 1. This should create a new directory inside, named something like `jdk-17.0.5+8-jre`.
2. Rename the extracted folder (ex. `jdk-17.0.5+8-jre`) to `jre`, such that the directory structure looks something like `SlimeVR/jre/bin/java`.

#### 4. Tell SlimeVR where the JRE is

In order for SlimeVR to locate the portable version of Java, you will need to set the `JAVA_HOME` environment variable to point to the extracted JRE. There are two ways you can do this:

##### Create a desktop file pointing at the AppImage

Create a file named `dev.slimevr.SlimeVR.desktop` inside `$XDG_DATA_HOME/applications` (usually `~/.local/share/applications`) with the following contents (replacing `path/to/SlimeVR` with the path to the directory created in step 1):

```
[Desktop Entry]
Type=Application
Name=SlimeVR
Exec=/usr/bin/env JAVA_HOME=path/to/SlimeVR/jre path/to/SlimeVR/SlimeVR-amd64.AppImage %U
Terminal=false
Icon=slimevr
StartupWMClass=dev.slimevr.SlimeVR
Categories=Game;
```

Then run the following command to download the app icons:

```bash
mkdir -p "${XDG_DATA_HOME:-${HOME}/.local/share}/icons/hicolor/"{scalable,192x192,512x512}/apps
curl -L https://raw.githubusercontent.com/SlimeVR/SlimeVR-Server/refs/heads/main/gui/public/logo.svg -o "${XDG_DATA_HOME:-${HOME}/.local/share}/icons/hicolor/scalable/apps/slimevr.svg"
curl -L https://raw.githubusercontent.com/SlimeVR/SlimeVR-Server/refs/heads/main/gui/public/logo192.png -o "${XDG_DATA_HOME:-${HOME}/.local/share}/icons/hicolor/192x192/apps/slimevr.png"
curl -L https://raw.githubusercontent.com/SlimeVR/SlimeVR-Server/refs/heads/main/gui/public/logo512.png -o "${XDG_DATA_HOME:-${HOME}/.local/share}/icons/hicolor/512x512/apps/slimevr.png"
```

##### Create a launcher script

Create a shell script named `launch.sh` inside the folder from step 1, with the following contents:

```bash
#!/usr/bin/env bash

cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")"

export JAVA_HOME="${PWD}/jre"
exec ./SlimeVR-amd64.AppImage -- "$@"
```

Then mark the script as executable (replace the placeholder path in the command below with the real path of the `launch.sh`):

```
chmod +x path/to/SlimeVR/launch.sh
```

You should then be able to start SlimeVR by simply running the script.

# Serial Console

If you are not using a distribution package or the Steam version of SlimeVR, you will need to grant your user account access to PlatformIO devices. Without the correct access, the Serial Console will continue to display "Connection to serial lost, Reconnecting..." even after a SlimeVR tracker has been connected via USB.

The recommended way is by downloading the udev rules file from the GitHub repository and placing it in `/etc/udev/rules.d`:

```
cd "${TMPDIR:-/tmp}"
curl -LO https://raw.githubusercontent.com/SlimeVR/SlimeVR-Server/refs/heads/main/gui/electron/resources/69-slimevr-devices.rules
sudo mv 69-slimevr-devices.rules /etc/udev/rules.d/
```

# Firewall Rules

On Linux, SlimeVR does not automatically add any firewall rules, so if you have a firewall installed, you'll need to open port `6969/udp` manually.

If your system is using ufw (the default on some distributions, such as CachyOS; you can check if it's running by doing `systemctl status ufw` and seeing if it's installed and running), you can add the rule by running:

```
sudo ufw allow 6969/udp
```

Otherwise, refer to your distribution's documentation for details on how to add firewall rules.

# Installing OpenVR Driver

In order for SlimeVR to communicate with SteamVR, you'll need to install the OpenVR driver. If you don't plan to use SlimeVR with SteamVR, or have installed [SlimeVR from Steam](#steam) (the Steam Client will automatically register the driver), this section can be skipped.

### 1. Download

The latest OpenVR driver can be downloaded [from the GitHub releases section](https://github.com/SlimeVR/SlimeVR-OpenVR-Driver/releases/latest/download/slimevr-openvr-driver-x64-linux.zip).

### 2. Extract and install

Extract the archive you downloaded in step 1. This will give you a set of files and folders inside a root `slimevr` folder.

Then run `~/.steam/steam/steamapps/common/SteamVR/bin/vrpathreg.sh adddriver path/to/slimevr`, replacing `path/to/slimevr` with the full path to the extracted `slimevr` folder.

You will need to restart SteamVR for the changes to take effect, though you likely won't notice any difference until you have SlimeVR trackers set up.

### 3. Set the SteamVR launch option

SteamVR needs a launch option to allow the SlimeVR driver to connect to the server.
To set the launch option, open Steam, right-click on SteamVR in your library, and select "Properties". You should see a field where you can enter launch options:

![Image of the Steam Game Properties window for SteamVR](../assets/img/SteamVR_game_properties.png)

In most cases, the launch argument should be: `PRESSURE_VESSEL_FILESYSTEMS_RW="$XDG_RUNTIME_DIR/SlimeVRDriver" %command%`. You may need to adjust this if you already have other launch arguments set.
