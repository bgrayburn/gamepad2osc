# Gamepad2OSC

Using OSC, I commonly found it would be useful to have some kind of hardware to trigger packets for testing or prototyping. To that end I built a webapp that uses the GameController and fetch api
to send OSC messages in response to a game controller connected over bluetooth or usb.

## features

- connect via websockets to a OSC server
- send messages on button press
- send messages on axis change including float values

## setup

- use Node.js 22.12 or newer and enable pnpm with `corepack enable pnpm`
  (install Corepack first if your Node.js distribution doesn't include it)
- install dependencies with `pnpm install --frozen-lockfile`
- start the Vite development server with `pnpm start`
- open [http://localhost:3000](http://localhost:3000) to view it in the browser

If switching from npm, remove the old `node_modules` directory before installing.

Run `pnpm build` to type-check and generate the production bundle (`dist/`).
Run `pnpm preview` to serve that bundle locally, and `pnpm test` for the OSC
transport smoke test.

With Devenv 2.4, `devenv shell` sets up Node.js and pnpm and installs dependencies.
Use `devenv up` to start the app. If you use direnv, run `direnv allow` to
activate the shell automatically.

## TODO

- [ ] split osc and test panels
- [ ] store settings in local storage
- [ ] Ability to save/load mappings/servers
- [ ] Flexbox for buttons in Gamepad section
- [ ] Text for connection status is OSC section
- [ ] Add ability to create mappings by touching button instead of entering its number
