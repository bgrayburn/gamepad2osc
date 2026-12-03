{ pkgs, ... }:

{
  # https://devenv.sh/packages/
  packages = [ pkgs.git ];

  # https://devenv.sh/languages/
  # languages.nix.enable = true;
  languages.javascript = {
    enable = true;
    package = pkgs.nodejs_22;
    corepack.enable = true;
  };

  enterShell = "pnpm install --frozen-lockfile";

  # https://devenv.sh/pre-commit-hooks/
  git-hooks.hooks.prettier.enable = true;

  # https://devenv.sh/processes/
  processes.gamepad2osc.exec = "pnpm start";

  # See full reference at https://devenv.sh/reference/options/
}
