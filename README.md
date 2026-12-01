# Gamepad2OSC

Using OSC, I commonly found it would be useful to have some kind of hardware to trigger packets for testing or prototyping. To that end I built a webapp that uses the GameController and fetch api
to send OSC messages in response to a game controller connected over bluetooth or usb.

## features

- connect via websockets to a OSC server
- send messages on button press
- send messages on axis change including float values

## setup

Install [Devenv 2.4 or newer](https://devenv.sh/getting-started/) and run these
commands from the project root:

```sh
devenv shell
npm start
```

Devenv provides Node.js 22 and npm and automatically installs dependencies from
`package-lock.json`. No separate `npm install` is needed for setup.

Open [http://localhost:3000](http://localhost:3000) to view the app. You can also
start it with `devenv up`, or use `direnv allow` to load the environment
automatically if you have direnv configured.

## TODO

- [ ] split osc and test panels
- [ ] store settings in local storage
- [ ] Ability to save/load mappings/servers
- [ ] Flexbox for buttons in Gamepad section
- [ ] Text for connection status is OSC section
- [ ] Add ability to create mappings by touching button instead of entering its number
