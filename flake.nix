{
  description = "Server app for SlimeVR ecosystem";

  inputs.nixpkgs.url = "nixpkgs/nixos-unstable";
  inputs.flake-parts.url = "github:hercules-ci/flake-parts";

  outputs =
    { nixpkgs, flake-parts, ... }@inputs:
    flake-parts.lib.mkFlake { inherit inputs; } {
      systems = nixpkgs.lib.platforms.linux ++ nixpkgs.lib.platforms.darwin;
      perSystem = { pkgs, ... }: {
        devShells.default = pkgs.mkShell {
          name = "slimevr-docs-shell";
          nativeBuildInputs = with pkgs; [
            pkg-config
            cargo
            rustc

            mdbook
            mdbook-toc
            mdbook-admonish
            mdbook-i18n-helpers
            lychee

            cspell
          ];
        };

        formatter = pkgs.nixfmt;
      };
    };
}
