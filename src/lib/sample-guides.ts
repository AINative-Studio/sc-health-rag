import { GuideCategory } from "@/types";

interface SampleGuide {
  title: string;
  description: string;
  category: GuideCategory;
  content: string;
}

export const SAMPLE_GUIDES: SampleGuide[] = [
  {
    title: "Getting Started with Your Daylight Computer DC-1",
    description: "Complete first-time setup guide for the DC-1 tablet computer",
    category: "device_setup",
    content: `# Getting Started with Your Daylight Computer DC-1

## Unboxing Your DC-1

Welcome to Daylight! Your DC-1 package includes:
- Daylight DC-1 tablet computer
- USB-C charging cable and 30W power adapter
- Quick start card
- Microfiber cleaning cloth

## Initial Setup

### Step 1: Charge Your Device
Before turning on your DC-1 for the first time, connect it to the included charger and let it charge for at least 30 minutes. The LED indicator will show:
- Red: Charging
- Green: Fully charged
- Amber: Low battery

### Step 2: Power On
Press and hold the power button on the top-right edge for 3 seconds. The Daylight logo will appear on the LivePaper display.

### Step 3: Language & Region
Select your preferred language and region. This affects date/time format and available app stores.

### Step 4: Connect to WiFi
Tap the WiFi network you want to join and enter the password. The DC-1 supports WiFi 6 (802.11ax) for fast, reliable connections.

### Step 5: Sign In or Create Account
Sign in with your Daylight account or create a new one. Your account syncs settings across devices and enables cloud backup.

### Step 6: Software Update
Your DC-1 will check for the latest Sol:OS update. We recommend installing any available updates before continuing setup.

## Using the LivePaper Display

The DC-1 features a unique reflective LivePaper display that:
- Works beautifully in direct sunlight
- Produces zero blue light for comfortable all-day use
- Features a 120Hz refresh rate for smooth scrolling
- Has a built-in frontlight for low-light conditions

### Adjusting the Frontlight
Swipe down from the top of the screen to access Quick Settings. Use the brightness slider to adjust the frontlight intensity. The frontlight uses warm amber LEDs to maintain the blue-light-free experience.

### Display Modes
- **Standard Mode**: Balanced for everyday use
- **Reading Mode**: Optimized contrast for long reading sessions
- **Dark Mode**: Inverted colors for nighttime use (note: the reflective display means dark mode is different from traditional screens)

## Care & Maintenance

- Clean the display with the included microfiber cloth
- Avoid pressing hard objects against the screen
- The DC-1 is splash-resistant but not waterproof
- Store in a cool, dry place when not in use`,
  },
  {
    title: "Recommended Ethernet Adapters for DC-1",
    description: "Compatible USB-C to Ethernet adapters and setup instructions",
    category: "ethernet",
    content: `# Recommended Ethernet Adapters for DC-1

## Why Use Ethernet?

While the DC-1 has excellent WiFi 6 support, a wired Ethernet connection provides:
- More stable connection for video calls and streaming
- Lower latency for real-time applications
- Consistent speeds in areas with WiFi congestion

## Recommended Adapters

### Top Pick: Anker USB-C to Ethernet Adapter (A8313)
- Supports Gigabit Ethernet (10/100/1000 Mbps)
- Compact aluminum design
- Plug-and-play with Sol:OS — no drivers needed
- Price: ~$18

### Budget Pick: UGREEN USB-C to Ethernet Adapter
- Supports Gigabit Ethernet
- LED activity indicators
- Compatible with Sol:OS out of the box
- Price: ~$12

### Multi-Port: CalDigit USB-C SOHO Dock
- Ethernet + HDMI + USB-A + USB-C ports
- Great for desk setup
- Full Gigabit Ethernet support
- Price: ~$80

### Premium: Belkin USB-C to 2.5G Ethernet Adapter
- Supports 2.5 Gigabit Ethernet for faster networks
- Ideal for users with 2.5G networking equipment
- Price: ~$35

## Setup Instructions

### Connecting via Ethernet
1. Plug the USB-C end of the adapter into your DC-1
2. Connect an Ethernet cable from your router/switch to the adapter
3. Sol:OS will automatically detect the wired connection
4. A wired network icon will appear in the status bar

### Checking Your Connection
Go to Settings > Network > Ethernet to view:
- Connection status
- IP address
- Speed negotiation (100M/1G/2.5G)
- DNS settings

### Troubleshooting Ethernet
- **No connection detected**: Try a different USB-C port or cable
- **Slow speeds**: Ensure your cable is Cat5e or better for Gigabit
- **Intermittent connection**: Check cable connections and try a different Ethernet port on your router`,
  },
  {
    title: "How to Reset Your DC-1",
    description: "Soft reset, hard reset, and factory reset instructions",
    category: "troubleshooting",
    content: `# How to Reset Your DC-1

## Types of Reset

There are three types of reset available on your DC-1, each for different situations:

### 1. Soft Reset (Restart)
Use when: Apps are slow, minor glitches, or after installing updates.

**How to soft reset:**
1. Press and hold the power button for 2 seconds
2. Tap "Restart" from the power menu
3. Wait for the device to reboot (usually 15-20 seconds)

Alternative method: Go to Settings > System > Restart

### 2. Hard Reset (Force Restart)
Use when: Screen is frozen, device is unresponsive, or soft reset isn't possible.

**How to hard reset:**
1. Press and hold the Power button AND Volume Down button simultaneously
2. Hold both buttons for 10 seconds
3. The screen will go black and the Daylight logo will appear
4. Release the buttons and wait for the device to restart

Note: A hard reset will not delete any of your data. It simply forces the device to restart.

### 3. Factory Reset
Use when: Selling or giving away your device, persistent software issues that other resets haven't fixed, or you want a fresh start.

**WARNING: A factory reset will erase ALL data on your device. Back up important files first!**

**How to factory reset:**
1. Go to Settings > System > Reset Options
2. Tap "Erase All Data (Factory Reset)"
3. Enter your device PIN/password when prompted
4. Read the warning and tap "Erase Everything"
5. The device will restart and begin the setup process

**Factory Reset via Recovery Mode** (if you can't access Settings):
1. Power off the device completely
2. Press and hold Power + Volume Up for 10 seconds
3. Release when you see the Recovery Mode screen
4. Use volume buttons to navigate to "Wipe Data/Factory Reset"
5. Press the power button to confirm
6. Select "Yes — delete all user data"
7. Wait for the process to complete, then select "Reboot System Now"

## After a Reset

After a soft or hard reset:
- Your apps and data are preserved
- You may need to reconnect to WiFi
- Check for any pending system updates

After a factory reset:
- You'll need to go through the initial setup process again
- Sign in with your Daylight account to restore cloud-backed settings
- Reinstall your apps from the Sol:OS App Store`,
  },
  {
    title: "Using Your DC-1 Outdoors",
    description: "Tips for outdoor use with the LivePaper reflective display",
    category: "device_setup",
    content: `# Using Your DC-1 Outdoors

## The Outdoor Advantage

The DC-1's LivePaper display is a reflective display, similar to e-ink but with a fast 120Hz refresh rate. This means:

- **Better in bright light**: Unlike traditional screens that wash out in sunlight, the DC-1 gets MORE readable in bright conditions
- **No glare**: The reflective display works with ambient light rather than fighting against it
- **All-day battery**: Using reflected light means significantly less power draw for the display

## Best Practices for Outdoor Use

### Display Settings
- **Disable the frontlight**: In bright outdoor conditions, turn off the frontlight entirely for the best display clarity
- **Use Standard Mode**: The standard display mode provides the best outdoor readability
- **Increase font size if needed**: Go to Settings > Display > Font Size

### Comfortable Viewing
- Position the device to catch ambient light (like reading a paper book)
- Avoid placing in deep shadow while your eyes are adjusted to bright light
- The display works great under an umbrella or in partial shade too

### Weather Considerations
- The DC-1 has an IP52 splash resistance rating
- Light rain or occasional splashes are fine
- Do NOT submerge the device or use it in heavy rain
- Avoid prolonged exposure to extreme heat (above 45°C / 113°F)
- Cold weather (down to -10°C / 14°F) is fine, but battery life may be slightly reduced

### Protecting Your Device
- Use the official Daylight DC-1 case for added protection
- The LivePaper display is durable but can scratch — avoid sand and abrasive surfaces
- Use the included microfiber cloth to clean off fingerprints and smudges

## Outdoor Activity Use Cases

### Reading at the Beach/Park
The DC-1 is the perfect beach reading companion. No screen glare, no eye strain, and the battery lasts all day.

### Taking Notes Outdoors
Use the Sol:OS Notes app for handwriting or typing notes outdoors. The display clarity makes it easy to see your work in any lighting.

### Navigation & Maps
The Sol:OS Maps app works great outdoors. The high contrast display makes routes easy to follow even in direct sunlight.`,
  },
  {
    title: "Installing Apps on Sol:OS",
    description: "How to find, install, and manage apps on your DC-1",
    category: "apps",
    content: `# Installing Apps on Sol:OS

## The Sol:OS App Store

Sol:OS comes with a curated app store featuring apps optimized for the LivePaper display. These apps are tested and verified to work great with the reflective display technology.

### Accessing the App Store
1. Tap the App Store icon on your home screen (or app drawer)
2. Browse categories: Reading, Productivity, Communication, Utilities, Games, Education
3. Use the search bar to find specific apps

### Installing an App
1. Find the app you want in the App Store
2. Tap the app to view its details page
3. Tap "Install" (or the price button for paid apps)
4. Wait for the download and installation to complete
5. The app will appear in your app drawer

### Managing Installed Apps
Go to Settings > Apps to:
- View all installed apps
- Check storage usage per app
- Force stop a misbehaving app
- Clear app data/cache
- Uninstall apps

## Android App Compatibility

Sol:OS is built on Android (AOSP), so many Android apps can run on the DC-1. However, not all apps are optimized for the reflective display.

### Installing Android Apps (Sideloading)
1. Go to Settings > Security > Enable "Install from Unknown Sources"
2. Download an APK file from a trusted source
3. Tap the downloaded APK file
4. Follow the installation prompts
5. The app will be installed and available in your app drawer

**Important**: Sideloaded apps may not be optimized for the LivePaper display. Some apps that rely heavily on color may not look ideal. We recommend using Sol:OS App Store apps whenever possible.

### Popular Compatible Apps
- **Reading**: Kindle, Libby, Pocket, Instapaper
- **Productivity**: Obsidian, Notion, Google Docs, Todoist
- **Communication**: Signal, WhatsApp, Slack
- **Browsers**: Firefox, Brave, Chrome
- **Note-taking**: OneNote, Evernote, Joplin

### Known Compatibility Issues
- Apps requiring Google Play Services may not work without additional setup
- Video streaming apps (Netflix, YouTube) will play but without color
- Camera-dependent apps won't work (DC-1 doesn't have a camera)
- Some games requiring color or GPU-intensive graphics may not be suitable`,
  },
  {
    title: "Troubleshooting Screen Flickering",
    description: "Steps to diagnose and fix screen flickering issues on DC-1",
    category: "troubleshooting",
    content: `# Troubleshooting Screen Flickering

## Understanding Display Behavior

The DC-1's LivePaper display uses a different technology than traditional LCD/OLED screens. Some visual effects that might look like "flickering" are actually normal:

- **Page refresh flash**: When scrolling or changing content, you may see a brief black flash. This is the display refreshing and is normal for reflective display technology.
- **Ghosting clearing**: Occasionally the display does a full refresh to clear any residual images. This appears as a brief flash.

## Actual Flickering Issues

If you're experiencing persistent, rapid flickering (not the normal refresh behavior), try these steps:

### Step 1: Restart Your Device
A simple restart fixes most display issues:
1. Press and hold the power button for 2 seconds
2. Tap "Restart"
3. Check if the flickering persists after restart

### Step 2: Check Display Settings
1. Go to Settings > Display
2. Ensure "Refresh Rate" is set to "Auto" or "60Hz"
3. Try switching between display modes (Standard, Reading, Dark)
4. Disable any third-party display modification apps

### Step 3: Update Sol:OS
Display bugs are often fixed in software updates:
1. Go to Settings > System > Software Update
2. If an update is available, install it
3. Restart your device after the update

### Step 4: Check for App-Specific Issues
If flickering only happens in certain apps:
1. Force stop the app (Settings > Apps > [App Name] > Force Stop)
2. Clear the app's cache (Settings > Apps > [App Name] > Clear Cache)
3. Uninstall and reinstall the app
4. Check if the app is optimized for reflective displays

### Step 5: Safe Mode
Boot into Safe Mode to check if a third-party app is causing the issue:
1. Press and hold the power button
2. Long-press "Power Off" until "Reboot to Safe Mode" appears
3. Tap "OK"
4. In Safe Mode, only built-in apps run
5. If flickering stops in Safe Mode, a third-party app is likely the cause

### Step 6: Hardware Check
If none of the above steps work:
1. Check for physical damage to the display
2. Ensure the device isn't overheating (the display may behave differently at extreme temperatures)
3. Try a factory reset (back up data first!)
4. If the issue persists, contact Daylight Support for potential hardware service

## Contact Support
If you've tried all the steps above and the issue persists:
- Email: support@daylightcomputer.com
- Live chat: Available on daylightcomputer.com (Mon-Fri, 9am-6pm EST)
- Include your device serial number (Settings > About > Serial Number)`,
  },
  {
    title: "Recommended Accessories for Travel",
    description: "Essential accessories for traveling with your DC-1",
    category: "device_setup",
    content: `# Recommended Accessories for Travel

## Essential Travel Accessories

### Protective Case
**Daylight Official DC-1 Folio Case** ($49)
- Premium vegan leather exterior
- Microfiber-lined interior protects the display
- Folds into a reading stand (portrait and landscape)
- Magnetic closure
- Available in Charcoal and Tan

**Daylight DC-1 Sleeve** ($29)
- Slim neoprene sleeve for minimal protection
- Fits in most laptop bags
- Available in Black and Gray

### Charging
**Anker Nano II 30W USB-C Charger** (~$22)
- Ultra-compact GaN charger, perfect for travel
- Fast-charges the DC-1
- Foldable prongs
- Compatible worldwide with an adapter

**Anker PowerCore 10000 PD** (~$30)
- 10,000mAh portable battery
- USB-C Power Delivery charges the DC-1 at full speed
- Provides about 1.5 full charges for the DC-1
- Pocket-sized

### Connectivity
**Anker USB-C Hub 5-in-1** (~$30)
- USB-C, USB-A, HDMI, Ethernet, SD card
- Great for hotel setups
- Compact design

### Audio
**Sony WH-1000XM5 Headphones** (~$350)
- Best noise cancellation for flights
- Bluetooth connects easily to DC-1
- 30-hour battery life
- Foldable for travel

**Apple AirPods Pro** (~$250)
- Compact and lightweight
- Good noise cancellation
- Works great with Sol:OS Bluetooth

### Stylus (Optional)
The DC-1 supports capacitive styluses for note-taking and drawing:
- **Daylight Stylus** ($29) — designed specifically for the LivePaper display
- **Adonit Note+** (~$40) — third-party option with pressure sensitivity

## Travel Tips

### Battery Management
- The DC-1's LivePaper display sips battery — you can typically get 10-12 hours of active use
- Lower the frontlight brightness to extend battery life
- Turn off WiFi and Bluetooth when not needed
- Enable "Battery Saver" mode in Settings > Battery

### Airplane Mode
1. Swipe down for Quick Settings
2. Tap the airplane icon to enable Airplane Mode
3. You can re-enable WiFi separately for in-flight WiFi

### Offline Content
Before traveling:
1. Download books/articles for offline reading
2. Save documents locally in the Files app
3. Download maps for offline navigation
4. Sync your notes so they're available offline`,
  },
  {
    title: "Connecting to WiFi",
    description: "Complete WiFi setup and troubleshooting guide",
    category: "device_setup",
    content: `# Connecting to WiFi

## Setting Up WiFi

### First-Time WiFi Setup
During initial device setup, you'll be prompted to connect to WiFi:
1. Select your WiFi network from the list
2. Enter the password
3. Tap "Connect"
4. Wait for the connection to be established

### Connecting to a New Network
1. Open Settings > Network > WiFi
2. Ensure WiFi is toggled ON
3. Tap the network you want to join
4. Enter the password if required
5. Tap "Connect"

### Connecting to Hidden Networks
If your network doesn't appear in the list:
1. Scroll to the bottom of the WiFi list
2. Tap "Add Network"
3. Enter the network name (SSID) exactly
4. Select the security type (WPA2, WPA3, etc.)
5. Enter the password
6. Tap "Save"

### WiFi Specifications
The DC-1 supports:
- WiFi 6 (802.11ax) — fastest, most efficient
- WiFi 5 (802.11ac) — widely compatible
- 2.4GHz and 5GHz bands
- WPA2 and WPA3 security

## Troubleshooting WiFi Issues

### Can't Find My Network
- Make sure you're within range of the router
- Check if the network is hidden (see "Connecting to Hidden Networks" above)
- Toggle WiFi off and on
- Restart your DC-1
- Restart your router

### Connected but No Internet
1. Check if other devices can connect to the same network
2. Go to Settings > Network > WiFi > [Your Network]
3. Tap "Forget" and reconnect
4. Try setting DNS manually to 8.8.8.8 (Google) or 1.1.1.1 (Cloudflare)
5. Restart your router

### Slow WiFi
- Move closer to the router
- Switch from 2.4GHz to 5GHz (5GHz is faster but has shorter range)
- Check if other devices are using a lot of bandwidth
- Run a speed test: Settings > Network > WiFi > Speed Test
- Consider using an Ethernet adapter for the most stable connection

### WiFi Keeps Disconnecting
1. Go to Settings > Network > WiFi > Advanced
2. Enable "Keep WiFi on during sleep"
3. Disable "Auto-switch to mobile data" (if applicable)
4. Forget the network and reconnect
5. Check for Sol:OS updates that may fix connectivity bugs`,
  },
  {
    title: "Sol:OS App Compatibility Guide",
    description: "Detailed compatibility information for popular apps on Sol:OS",
    category: "apps",
    content: `# Sol:OS App Compatibility Guide

## Understanding Compatibility

Sol:OS is built on Android Open Source Project (AOSP), which means it can run most Android apps. However, the DC-1's LivePaper reflective display means some apps work better than others.

### Display Considerations
- The LivePaper display renders in grayscale with high contrast
- Apps that rely on color coding may need adjustment
- Animation-heavy apps may appear differently due to the display refresh characteristics
- Text-based and reading apps look exceptional on the reflective display

## Fully Compatible (Recommended)

### Reading Apps
| App | Status | Notes |
|-----|--------|-------|
| Kindle | Excellent | Perfect for the reflective display |
| Libby | Excellent | Library books look amazing |
| Pocket | Excellent | Save and read articles offline |
| Instapaper | Excellent | Clean reading experience |
| Google Books | Good | Fully functional |
| Kobo | Excellent | Great for ebook purchases |

### Productivity Apps
| App | Status | Notes |
|-----|--------|-------|
| Obsidian | Excellent | Markdown notes are perfect |
| Notion | Good | Some icons may be hard to distinguish |
| Todoist | Good | Task management works well |
| Google Docs | Good | Full editing support |
| Google Sheets | Fair | Complex spreadsheets may be hard to read |
| Microsoft Office | Good | Works with sideloading |

### Communication Apps
| App | Status | Notes |
|-----|--------|-------|
| Signal | Good | Text messaging works perfectly |
| WhatsApp | Good | Text and voice messages work well |
| Slack | Fair | Some UI elements depend on color |
| Discord | Fair | Voice works, visual elements limited |
| Email (Gmail/Outlook) | Good | Fully functional |

### Browsers
| App | Status | Notes |
|-----|--------|-------|
| Firefox | Excellent | Best browser for Sol:OS |
| Brave | Good | Ad blocking built in |
| Chrome | Good | Requires Google Play Services setup |

## Partially Compatible

### Media Apps
- **Spotify**: Works for music playback, interface is usable in grayscale
- **YouTube**: Video plays but without color; good for podcasts/music
- **Netflix**: Will play but experience is limited without color
- **Podcast apps**: Generally work well (audio-focused)

### Social Media
- **Twitter/X**: Functional but image-heavy feeds are limited
- **Reddit**: Text posts work great, image posts limited
- **Instagram**: Not recommended (relies heavily on color photos)

## Not Compatible

- **Camera apps**: DC-1 does not have a camera
- **AR/VR apps**: No supported hardware
- **Color-dependent games**: Games requiring color distinction
- **Google Play Store**: Requires separate setup (see below)

## Setting Up Google Play Services

Some apps require Google Play Services. To set up:

1. Download the MicroG package from the Sol:OS settings
2. Go to Settings > Apps > Special > Google Services
3. Tap "Enable MicroG"
4. Restart your device
5. Sign in with your Google account
6. Google Play Store will now be available

Note: Some Google apps may have limited functionality even with MicroG.`,
  },
  {
    title: "Updating Device Firmware",
    description: "How to check for and install Sol:OS updates",
    category: "solos",
    content: `# Updating Device Firmware

## Why Update?

Sol:OS updates include:
- Security patches to protect your device
- Bug fixes for known issues
- New features and improvements
- Display optimization updates
- App compatibility improvements

## Checking for Updates

### Automatic Update Check
Your DC-1 automatically checks for updates when connected to WiFi. When an update is available:
- A notification will appear: "System Update Available"
- Tap the notification to view update details
- A badge will appear on the Settings app icon

### Manual Update Check
1. Open Settings
2. Tap "System"
3. Tap "Software Update"
4. Tap "Check for Updates"
5. If an update is available, you'll see the version number and changelog

## Installing an Update

### Prerequisites
Before installing an update, ensure:
- Battery is above 50% (or connected to charger)
- Connected to WiFi (updates can be large)
- Important data is backed up

### Installation Steps
1. Go to Settings > System > Software Update
2. Tap "Download and Install"
3. Wait for the download to complete (progress bar will show)
4. Tap "Install Now" (or schedule for later)
5. The device will restart to install the update
6. Do NOT turn off the device during installation
7. The device will restart again when installation is complete
8. You may need to enter your PIN/password after the update

### Installation Time
- Download: 5-15 minutes depending on update size and WiFi speed
- Installation: 5-10 minutes
- Total: Usually under 25 minutes

## Troubleshooting Update Issues

### Update Won't Download
- Check your WiFi connection
- Ensure you have enough storage space (Settings > Storage)
- Try switching to a different WiFi network
- Restart your device and try again

### Update Fails to Install
1. Restart your device
2. Try downloading the update again
3. If it fails again, try installing via Recovery Mode:
   - Power off the device
   - Press and hold Power + Volume Up for 10 seconds
   - Select "Apply Update from Cache"
   - Wait for installation to complete

### Device Stuck During Update
If your device appears stuck during an update (no progress for more than 30 minutes):
1. Do NOT force restart unless absolutely necessary
2. Wait at least 45 minutes — some updates take longer
3. If still stuck after 45 minutes, hold Power + Volume Down for 15 seconds to force restart
4. The device should boot normally
5. Check Settings > About > Software Version to see if the update was applied
6. If not, contact Daylight Support

## Update History
To view previously installed updates:
1. Go to Settings > System > Software Update
2. Tap "Update History"
3. You'll see a list of all installed updates with dates and version numbers

## Beta Program
Join the Sol:OS Beta Program to test new features early:
1. Go to Settings > System > Software Update
2. Tap "Beta Program"
3. Read and accept the beta terms
4. You'll receive beta updates alongside stable updates
5. Beta updates may have bugs — use at your own risk
6. You can leave the beta program at any time to revert to stable releases`,
  },
  {
    title: "DC-1 Charging and Battery Guide",
    description: "Everything about charging, battery health, and power management",
    category: "device_setup",
    content: `# DC-1 Charging and Battery Guide

## Charging Basics

### Included Charger
Your DC-1 comes with a 30W USB-C power adapter and a USB-C cable. This is the recommended charging setup for optimal speed and battery health.

### Charging Speeds
- **30W USB-C PD** (included charger): 0-100% in approximately 2 hours
- **18W USB-C**: 0-100% in approximately 3 hours
- **5W USB-A to USB-C**: 0-100% in approximately 5-6 hours (not recommended)

### LED Indicator
The LED next to the USB-C port shows charging status:
- **Red**: Charging (0-80%)
- **Amber**: Charging (80-99%)
- **Green**: Fully charged (100%)
- **Flashing red**: Charging error — try a different cable or adapter

### Third-Party Chargers
The DC-1 works with any USB-C Power Delivery charger. Recommended:
- Anker Nano II 30W (~$22)
- Apple 30W USB-C (~$39)
- Samsung 25W USB-C (~$20)

**Important**: Avoid cheap, uncertified chargers. Use chargers with USB-IF certification to protect your device.

## Battery Life

### Expected Battery Life
- **Reading/notes**: 10-12 hours
- **Web browsing**: 7-9 hours
- **Mixed use**: 8-10 hours
- **Standby**: Up to 2 weeks

The LivePaper reflective display uses significantly less power than traditional screens, especially in bright environments where the frontlight is off.

### Tips to Extend Battery Life
1. **Reduce frontlight brightness**: The frontlight is the biggest power draw — lower it or turn it off in bright conditions
2. **Turn off WiFi/Bluetooth when not needed**: Swipe down for Quick Settings to toggle
3. **Enable Battery Saver**: Settings > Battery > Battery Saver
4. **Close unused apps**: Recent apps > Close All
5. **Reduce auto-sync frequency**: Settings > Accounts > Sync interval

## Battery Health

### Best Practices
- Avoid letting the battery drain to 0% regularly
- For long-term storage, charge to 50% and power off
- Avoid charging in extremely hot environments (above 40°C / 104°F)
- The DC-1 has built-in overcharge protection — leaving it plugged in overnight is safe

### Checking Battery Health
1. Go to Settings > Battery > Battery Health
2. You'll see:
   - **Design capacity**: Original battery capacity
   - **Current capacity**: Current maximum charge
   - **Health percentage**: Current vs. design (above 80% is good)
   - **Charge cycles**: Number of full charge cycles completed

### When to Replace
If battery health drops below 80% and you notice significantly reduced battery life, contact Daylight Support for battery replacement options.

## Troubleshooting

### Device Won't Charge
1. Try a different USB-C cable
2. Try a different charger
3. Clean the USB-C port (gently blow out dust)
4. Perform a hard reset (Power + Volume Down for 10 seconds)
5. If none of these work, contact Daylight Support

### Charging Slowly
1. Ensure you're using a USB-C PD charger (15W minimum)
2. Close heavy apps while charging
3. Remove any thick cases that might cause overheating
4. Avoid using the device heavily while charging`,
  },
  {
    title: "Bluetooth Accessories and Pairing",
    description: "How to connect and manage Bluetooth devices with your DC-1",
    category: "device_setup",
    content: `# Bluetooth Accessories and Pairing

## Bluetooth Specifications

The DC-1 supports Bluetooth 5.2 with the following profiles:
- **A2DP**: High-quality audio streaming
- **HFP**: Hands-free calling
- **HID**: Keyboards, mice, and game controllers
- **AVRCP**: Remote control for media playback
- **BLE**: Low-energy devices (fitness trackers, smart pens)

## Pairing a Bluetooth Device

### General Pairing Steps
1. Put your Bluetooth device into pairing mode (check its manual)
2. On your DC-1, go to Settings > Connected Devices > Bluetooth
3. Ensure Bluetooth is toggled ON
4. Tap "Pair New Device"
5. Your DC-1 will scan for nearby devices
6. Tap the device name when it appears
7. Confirm the pairing code if prompted
8. The device will show as "Connected" when ready

### Quick Pairing
For supported devices, you can pair faster:
1. Swipe down from the top for Quick Settings
2. Long-press the Bluetooth icon
3. Tap "Pair New Device"

## Recommended Bluetooth Accessories

### Keyboards
| Device | Type | Notes |
|--------|------|-------|
| Logitech K380 | Multi-device | Pairs with up to 3 devices, compact |
| Apple Magic Keyboard | Full-size | Works via Bluetooth, excellent typing |
| Keychron K3 | Mechanical | Low-profile, great feel |

### Headphones & Earbuds
| Device | Type | Notes |
|--------|------|-------|
| Sony WH-1000XM5 | Over-ear | Best noise cancellation |
| Apple AirPods Pro | Earbuds | Compact, good ANC |
| Bose QuietComfort | Over-ear | Comfortable for long sessions |
| Samsung Galaxy Buds | Earbuds | Budget-friendly option |

### Mice & Pointers
| Device | Type | Notes |
|--------|------|-------|
| Logitech Pebble 2 | Compact mouse | Silent clicking, portable |
| Apple Magic Trackpad | Trackpad | Gesture support on Sol:OS |
| Logitech MX Anywhere 3 | Precision mouse | Works on any surface |

### Styluses
- **Daylight Stylus** ($29): Designed for LivePaper display, capacitive
- **Adonit Note+** (~$40): Pressure-sensitive, palm rejection

## Managing Connected Devices

### Viewing Paired Devices
Go to Settings > Connected Devices to see all paired Bluetooth devices and their status (connected, disconnected, battery level).

### Removing a Paired Device
1. Go to Settings > Connected Devices
2. Tap the gear icon next to the device
3. Tap "Forget"
4. The device will be unpaired

### Auto-Connect
Previously paired devices will automatically reconnect when they're nearby and Bluetooth is enabled. To disable auto-connect for a device:
1. Go to Settings > Connected Devices
2. Tap the gear icon next to the device
3. Toggle off "Auto-connect"

## Troubleshooting Bluetooth

### Device Won't Pair
- Ensure the device is in pairing mode (not just powered on)
- Move the device closer to your DC-1 (within 1 meter for initial pairing)
- Restart Bluetooth: toggle it off, wait 5 seconds, toggle back on
- Restart your DC-1
- Forget the device and try pairing again

### Audio Cutting Out
- Move closer to your DC-1 (Bluetooth range is ~10 meters)
- Remove obstacles between devices
- Check the headphone battery level
- Disconnect other Bluetooth devices that might interfere
- Toggle Bluetooth off/on

### Keyboard Lag
- Ensure the keyboard firmware is up to date
- Remove other Bluetooth devices
- Keep the keyboard within 2 meters of the DC-1
- Try unpairing and re-pairing`,
  },
  {
    title: "DC-1 Keyboard and Stylus Input",
    description: "Using external keyboards, the Daylight Stylus, and on-screen input methods",
    category: "device_setup",
    content: `# DC-1 Keyboard and Stylus Input

## On-Screen Keyboard

### Default Keyboard
Sol:OS comes with a built-in on-screen keyboard optimized for the LivePaper display:
- High-contrast keys for easy visibility
- Haptic feedback (can be toggled in Settings > Sound > Haptics)
- Swipe typing support
- Predictive text and autocorrect

### Keyboard Settings
Go to Settings > System > Keyboard to customize:
- **Layout**: QWERTY, AZERTY, Dvorak, and more
- **Languages**: Add multiple keyboard languages
- **Auto-correct**: Toggle on/off, manage personal dictionary
- **Swipe typing**: Enable or disable gesture input
- **Key size**: Adjust for comfort (Small, Medium, Large)
- **Sound and haptics**: Toggle key sounds and vibration

### Third-Party Keyboards
You can install alternative keyboards from the Sol:OS App Store:
- **AnySoftKeyboard**: Open-source, highly customizable
- **Gboard**: Google Keyboard (requires MicroG setup)
- **Hacker's Keyboard**: Full desktop-style layout

## External Keyboards

### Connecting a Keyboard
**Bluetooth keyboards**: See the "Bluetooth Accessories and Pairing" guide for connection steps.

**USB keyboards**: Connect via the USB-C port or through a USB-C hub. Sol:OS supports most USB keyboards without additional drivers.

### Keyboard Shortcuts
Sol:OS supports standard keyboard shortcuts:

| Shortcut | Action |
|----------|--------|
| Ctrl + C | Copy |
| Ctrl + V | Paste |
| Ctrl + X | Cut |
| Ctrl + Z | Undo |
| Ctrl + A | Select All |
| Ctrl + F | Find |
| Alt + Tab | Switch apps |
| Ctrl + Space | Switch keyboard language |

### Key Mapping
If your keyboard layout doesn't match expectations:
1. Go to Settings > System > Physical Keyboard
2. Select your connected keyboard
3. Choose the correct layout (US, UK, German, French, etc.)

## Daylight Stylus

### Overview
The Daylight Stylus ($29) is designed specifically for the DC-1's LivePaper display:
- Capacitive tip for precise input
- No charging required (passive stylus)
- Comfortable grip with rubberized coating
- Magnetic attachment to the side of the DC-1

### Getting Started
1. No pairing required — simply touch the stylus tip to the screen
2. Sol:OS automatically detects stylus input vs. finger touch
3. Use the stylus for handwriting, drawing, and precise tapping

### Using the Stylus for Notes
1. Open Sol:OS Notes or a compatible note-taking app
2. Select the pen/stylus tool
3. Write naturally on the display
4. The LivePaper display provides a paper-like writing feel

### Stylus Tips
- Use light, consistent pressure for the best results
- The stylus tip is replaceable — spare tips are available from Daylight ($8 for a 3-pack)
- Clean the tip occasionally with a soft cloth
- Avoid pressing too hard, which can cause the tip to wear faster

## Third-Party Styluses

### Compatible Styluses
Any capacitive stylus will work with the DC-1. Recommended options:
- **Adonit Note+** (~$40): Pressure-sensitive, USB-C rechargeable
- **Wacom Bamboo Fineline** (~$30): Fine tip for precise writing
- **Generic capacitive stylus** (~$5-10): Works for basic input

### Pressure Sensitivity
The DC-1's touchscreen supports basic pressure detection with compatible styluses. For the best pressure-sensitive experience, use the Adonit Note+ or similar active styluses.

## Handwriting Recognition

Sol:OS includes built-in handwriting recognition:
1. Open any text field
2. Switch to handwriting input mode (keyboard icon > handwriting)
3. Write with your finger or stylus
4. Sol:OS converts your handwriting to typed text
5. Supports English, Spanish, French, German, and more`,
  },
];
