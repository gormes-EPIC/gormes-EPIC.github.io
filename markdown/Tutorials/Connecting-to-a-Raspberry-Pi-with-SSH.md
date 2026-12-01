# Connecting to a Raspberry Pi with SSH

**SSH** lets you use your Raspberry Pi's terminal from another computer, so you don't need a separate keyboard and screen for the Pi. Both computers need to be on the **same network**.

## 1. Turn On SSH on the Pi

On the Pi, open the menu and go to **Preferences → Raspberry Pi Configuration → Interfaces**, then turn on **SSH**.

Or, in the Pi's terminal:

```bash
sudo raspi-config
```

Then choose **Interface Options → SSH → Yes**.

## 2. Find the Pi's Address

In the Pi's terminal:

```bash
hostname -I
```

The first number, like `192.168.1.42`, is its IP address. Also note your Pi's username.

## 3. Connect from Your Computer

Open a terminal on your computer (PowerShell on Windows) and type:

```bash
ssh username@192.168.1.42
```

Use your Pi's username and IP address. You can often use the Pi's name instead of its address: `ssh username@raspberrypi.local`

## 4. Log In

- The first time, SSH asks if you trust this computer. Type `yes`.
- Type the Pi's password. **Nothing appears as you type**, so type it carefully and press Enter.

When the prompt changes to something like `username@raspberrypi:~ $`, every command you type runs on the Pi.

## 5. Disconnect

```bash
exit
```

## Troubleshooting

| Problem | Try this |
| ----------- | ----------- |
| `Connection refused` | Turn on SSH on the Pi (step 1). |
| `Connection timed out` | Make sure both computers are on the same Wi-Fi, and check the IP address. |
| `Permission denied` | Check the username and password. |
