[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.14...v0.0.15)

## ✨ Features

- **server**: add optional binary payload scan hook ([6c58a0e](https://github.com/stacksjs/ts-broadcasting/commit/6c58a0e)) _(by Chris)_ ([#159](https://github.com/stacksjs/ts-broadcasting/issues/159))

## 💚 Continuous Integration

- name the Pantry publish token PANTRY_TOKEN ([6ef0d9a](https://github.com/stacksjs/ts-broadcasting/commit/6ef0d9a)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.13...v0.0.14)

## ✨ Features

- **server**: bind with SO_REUSEPORT for zero-downtime deploys (#158) ([52b1d3f](https://github.com/stacksjs/ts-broadcasting/commit/52b1d3f)) _(by Chris)_ ([#158](https://github.com/stacksjs/ts-broadcasting/issues/158))

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.12...v0.0.13)

## 🐛 Bug Fixes

- deliver the strict batch SDK through one verified build ([e418cf9](https://github.com/stacksjs/ts-broadcasting/commit/e418cf9)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.11...v0.0.12)

## 🚀 Features

- expose the bound broadcast listener port ([05204d6](https://github.com/stacksjs/ts-broadcasting/commit/05204d6)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.0.12 ([411c179](https://github.com/stacksjs/ts-broadcasting/commit/411c179)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.10...v0.0.11)

## 💥 Breaking Changes

- fix(server)!: refuse unauthorized upgrades and stop serving /stats and /metrics to anyone ([55ed318](https://github.com/stacksjs/ts-broadcasting/commit/55ed318)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🚀 Features

- **server**: one outbound path with hooks, multi-socket exclusion and host/port websocket options ([90b5a93](https://github.com/stacksjs/ts-broadcasting/commit/90b5a93)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **docs**: use the config keys bunpress actually has ([80f2f1e](https://github.com/stacksjs/ts-broadcasting/commit/80f2f1e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.0.11 ([8465b19](https://github.com/stacksjs/ts-broadcasting/commit/8465b19)) _(by Chris <chrisbreuer93@gmail.com>)_
- run @stacksjs/logsmith, not the unrelated npm 'logsmith' ([c6fc1aa](https://github.com/stacksjs/ts-broadcasting/commit/c6fc1aa)) _(by Chris <chrisbreuer93@gmail.com>)_
- release through @stacksjs/bumpx, not the unrelated npm 'bumpx' ([4e7bd04](https://github.com/stacksjs/ts-broadcasting/commit/4e7bd04)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.9...v0.0.10)

## 🚀 Features

- coalesce outbound broadcasts on hot channels ([f656c19](https://github.com/stacksjs/ts-broadcasting/commit/f656c19)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.0.10 ([f3d2018](https://github.com/stacksjs/ts-broadcasting/commit/f3d2018)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: raise the bunfig floor to 0.15.17 ([fa68cb6](https://github.com/stacksjs/ts-broadcasting/commit/fa68cb6)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.8...v0.0.9)

## 🐛 Bug Fixes

- **queue**: load bun-queue on first use, not at module scope ([d20274e](https://github.com/stacksjs/ts-broadcasting/commit/d20274e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- link the community as stacksjs.com/discord ([8790d49](https://github.com/stacksjs/ts-broadcasting/commit/8790d49)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.0.9 ([2c52e64](https://github.com/stacksjs/ts-broadcasting/commit/2c52e64)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: declare bun ^1.3.14 in deps.yaml ([5415438](https://github.com/stacksjs/ts-broadcasting/commit/5415438)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.5...v0.0.6)

## 🐛 Bug Fixes

- **server**: resolve host/port with sensible fallbacks ([1c9ac99](https://github.com/stacksjs/ts-broadcasting/commit/1c9ac99)) _(by Chris <chrisbreuer93@gmail.com>)_
- **scripts**: stop double-generating CHANGELOG on release ([aa3b991](https://github.com/stacksjs/ts-broadcasting/commit/aa3b991)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- add setup-bun to publish-commit job ([e4f4d83](https://github.com/stacksjs/ts-broadcasting/commit/e4f4d83)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🤖 Continuous Integration

- **buddy-bot**: add daily cleanup cron to workflow ([f6ae1e8](https://github.com/stacksjs/ts-broadcasting/commit/f6ae1e8)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **buddy-bot**: regenerate workflow from current template ([cfb363f](https://github.com/stacksjs/ts-broadcasting/commit/cfb363f)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- drop redundant setup-bun (pantry installs bun via deps.yaml) ([31455b3](https://github.com/stacksjs/ts-broadcasting/commit/31455b3)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.0.6 ([ac4ed36](https://github.com/stacksjs/ts-broadcasting/commit/ac4ed36)) _(by Chris <chrisbreuer93@gmail.com>)_
- add release:patch/minor/major scripts ([43ada1f](https://github.com/stacksjs/ts-broadcasting/commit/43ada1f)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.35 ([4a2b2b5](https://github.com/stacksjs/ts-broadcasting/commit/4a2b2b5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.33 ([9c10b57](https://github.com/stacksjs/ts-broadcasting/commit/9c10b57)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up @stacksjs/logsmith 0.2.3 ([d0723c6](https://github.com/stacksjs/ts-broadcasting/commit/d0723c6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up buddy-bot 0.9.20 ([6800099](https://github.com/stacksjs/ts-broadcasting/commit/6800099)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([7e98d80](https://github.com/stacksjs/ts-broadcasting/commit/7e98d80)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up bun-plugin-dtsx@0.9.18 ([5e54fd4](https://github.com/stacksjs/ts-broadcasting/commit/5e54fd4)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock and apply pickier --fix ([ba6253e](https://github.com/stacksjs/ts-broadcasting/commit/ba6253e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock ([9dc4069](https://github.com/stacksjs/ts-broadcasting/commit/9dc4069)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- lint:fix ([1adc5e6](https://github.com/stacksjs/ts-broadcasting/commit/1adc5e6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up latest pickier ([9fd2339](https://github.com/stacksjs/ts-broadcasting/commit/9fd2339)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([22b9069](https://github.com/stacksjs/ts-broadcasting/commit/22b9069)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fix lint errors ([192bf9a](https://github.com/stacksjs/ts-broadcasting/commit/192bf9a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up pickier 0.1.21 ([0fefbed](https://github.com/stacksjs/ts-broadcasting/commit/0fefbed)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- gitignore pantry directory ([791b22f](https://github.com/stacksjs/ts-broadcasting/commit/791b22f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- merge and resolve conflict ([71fb8bd](https://github.com/stacksjs/ts-broadcasting/commit/71fb8bd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fix lint errors ([2d06d7a](https://github.com/stacksjs/ts-broadcasting/commit/2d06d7a)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 📄 Miscellaneous

- Merge remote-tracking branch 'origin/main' ([3033a05](https://github.com/stacksjs/ts-broadcasting/commit/3033a05)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.4...v0.0.5)

### 🧹 Chores

- release v0.0.5 ([618eac1](https://github.com/stacksjs/ts-broadcasting/commit/618eac1)) _(by Chris <chrisbreuer93@gmail.com>)_
- bump @stacksjs/clarity + bunfig ([bcd4eef](https://github.com/stacksjs/ts-broadcasting/commit/bcd4eef)) _(by Chris <chrisbreuer93@gmail.com>)_
- update docs ([c899087](https://github.com/stacksjs/ts-broadcasting/commit/c899087)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.3...v0.0.4)

### 🐛 Bug Fixes

- exclude pantry dir from typecheck ([9e6698e](https://github.com/stacksjs/ts-broadcasting/commit/9e6698e)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🧹 Chores

- release v0.0.4 ([398d743](https://github.com/stacksjs/ts-broadcasting/commit/398d743)) _(by Chris <chrisbreuer93@gmail.com>)_
- update lockfile ([281456a](https://github.com/stacksjs/ts-broadcasting/commit/281456a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9ea062a](https://github.com/stacksjs/ts-broadcasting/commit/9ea062a)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.3...HEAD)

### 🐛 Bug Fixes

- exclude pantry dir from typecheck ([9e6698e](https://github.com/stacksjs/ts-broadcasting/commit/9e6698e)) _(by Chris <chrisbreuer93@gmail.com>)_

### 🧹 Chores

- update lockfile ([281456a](https://github.com/stacksjs/ts-broadcasting/commit/281456a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([9ea062a](https://github.com/stacksjs/ts-broadcasting/commit/9ea062a)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.2...v0.0.3)

### 🧹 Chores

- release v0.0.3 ([343dfe1](https://github.com/stacksjs/ts-broadcasting/commit/343dfe1)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.1...v0.0.2)

### 🧹 Chores

- release v0.0.2 ([ea00d05](https://github.com/stacksjs/ts-broadcasting/commit/ea00d05)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fe23861](https://github.com/stacksjs/ts-broadcasting/commit/fe23861)) _(by Chris <chrisbreuer93@gmail.com>)_
- repo cleanup and modernization ([6f38d58](https://github.com/stacksjs/ts-broadcasting/commit/6f38d58)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([784648c](https://github.com/stacksjs/ts-broadcasting/commit/784648c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove .zed and .cursor folders ([b0c4ef2](https://github.com/stacksjs/ts-broadcasting/commit/b0c4ef2)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove redundant docs/.vitepress ([8d22e19](https://github.com/stacksjs/ts-broadcasting/commit/8d22e19)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use Pantry action for publish-commit and add job dependencies ([bbabc70](https://github.com/stacksjs/ts-broadcasting/commit/bbabc70)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update all non-major dependencies (rebased) (#146) ([9442cb4](https://github.com/stacksjs/ts-broadcasting/commit/9442cb4)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#146](https://github.com/stacksjs/ts-broadcasting/issues/146), [#146](https://github.com/stacksjs/ts-broadcasting/issues/146))
- **deps**: update docker images (rebased) (#148) ([6eec80e](https://github.com/stacksjs/ts-broadcasting/commit/6eec80e)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#148](https://github.com/stacksjs/ts-broadcasting/issues/148), [#148](https://github.com/stacksjs/ts-broadcasting/issues/148))
- update CLAUDE.md with project context and crosswind details ([031c864](https://github.com/stacksjs/ts-broadcasting/commit/031c864)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add proper claude code guidelines ([a2b4ab5](https://github.com/stacksjs/ts-broadcasting/commit/a2b4ab5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry monorepo action instead of pantry-setup ([bcca40f](https://github.com/stacksjs/ts-broadcasting/commit/bcca40f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update docker images (rebased) (#144) ([d82cdde](https://github.com/stacksjs/ts-broadcasting/commit/d82cdde)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#144](https://github.com/stacksjs/ts-broadcasting/issues/144), [#144](https://github.com/stacksjs/ts-broadcasting/issues/144))
- **deps**: update all non-major dependencies (rebased) (#145) ([fd511fb](https://github.com/stacksjs/ts-broadcasting/commit/fd511fb)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#145](https://github.com/stacksjs/ts-broadcasting/issues/145), [#145](https://github.com/stacksjs/ts-broadcasting/issues/145))
- wip ([d052e8d](https://github.com/stacksjs/ts-broadcasting/commit/d052e8d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([865affe](https://github.com/stacksjs/ts-broadcasting/commit/865affe)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([62b1439](https://github.com/stacksjs/ts-broadcasting/commit/62b1439)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6b48661](https://github.com/stacksjs/ts-broadcasting/commit/6b48661)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([7f05295](https://github.com/stacksjs/ts-broadcasting/commit/7f05295)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([cd1aa2e](https://github.com/stacksjs/ts-broadcasting/commit/cd1aa2e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f5628ca](https://github.com/stacksjs/ts-broadcasting/commit/f5628ca)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1573bca](https://github.com/stacksjs/ts-broadcasting/commit/1573bca)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ad8035a](https://github.com/stacksjs/ts-broadcasting/commit/ad8035a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([74d2bc6](https://github.com/stacksjs/ts-broadcasting/commit/74d2bc6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5a52280](https://github.com/stacksjs/ts-broadcasting/commit/5a52280)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0810208](https://github.com/stacksjs/ts-broadcasting/commit/0810208)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([75d7bcd](https://github.com/stacksjs/ts-broadcasting/commit/75d7bcd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8cff9d6](https://github.com/stacksjs/ts-broadcasting/commit/8cff9d6)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-broadcasting/compare/v0.0.1...HEAD)

### 🧹 Chores

- wip ([fe23861](https://github.com/stacksjs/ts-broadcasting/commit/fe23861)) _(by Chris <chrisbreuer93@gmail.com>)_
- repo cleanup and modernization ([6f38d58](https://github.com/stacksjs/ts-broadcasting/commit/6f38d58)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([784648c](https://github.com/stacksjs/ts-broadcasting/commit/784648c)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove .zed and .cursor folders ([b0c4ef2](https://github.com/stacksjs/ts-broadcasting/commit/b0c4ef2)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove redundant docs/.vitepress ([8d22e19](https://github.com/stacksjs/ts-broadcasting/commit/8d22e19)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use Pantry action for publish-commit and add job dependencies ([bbabc70](https://github.com/stacksjs/ts-broadcasting/commit/bbabc70)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update all non-major dependencies (rebased) (#146) ([9442cb4](https://github.com/stacksjs/ts-broadcasting/commit/9442cb4)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#146](https://github.com/stacksjs/ts-broadcasting/issues/146), [#146](https://github.com/stacksjs/ts-broadcasting/issues/146))
- **deps**: update docker images (rebased) (#148) ([6eec80e](https://github.com/stacksjs/ts-broadcasting/commit/6eec80e)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#148](https://github.com/stacksjs/ts-broadcasting/issues/148), [#148](https://github.com/stacksjs/ts-broadcasting/issues/148))
- update CLAUDE.md with project context and crosswind details ([031c864](https://github.com/stacksjs/ts-broadcasting/commit/031c864)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add proper claude code guidelines ([a2b4ab5](https://github.com/stacksjs/ts-broadcasting/commit/a2b4ab5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry monorepo action instead of pantry-setup ([bcca40f](https://github.com/stacksjs/ts-broadcasting/commit/bcca40f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update docker images (rebased) (#144) ([d82cdde](https://github.com/stacksjs/ts-broadcasting/commit/d82cdde)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#144](https://github.com/stacksjs/ts-broadcasting/issues/144), [#144](https://github.com/stacksjs/ts-broadcasting/issues/144))
- **deps**: update all non-major dependencies (rebased) (#145) ([fd511fb](https://github.com/stacksjs/ts-broadcasting/commit/fd511fb)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_ ([#145](https://github.com/stacksjs/ts-broadcasting/issues/145), [#145](https://github.com/stacksjs/ts-broadcasting/issues/145))
- wip ([d052e8d](https://github.com/stacksjs/ts-broadcasting/commit/d052e8d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([865affe](https://github.com/stacksjs/ts-broadcasting/commit/865affe)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([62b1439](https://github.com/stacksjs/ts-broadcasting/commit/62b1439)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6b48661](https://github.com/stacksjs/ts-broadcasting/commit/6b48661)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([7f05295](https://github.com/stacksjs/ts-broadcasting/commit/7f05295)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([cd1aa2e](https://github.com/stacksjs/ts-broadcasting/commit/cd1aa2e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f5628ca](https://github.com/stacksjs/ts-broadcasting/commit/f5628ca)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1573bca](https://github.com/stacksjs/ts-broadcasting/commit/1573bca)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ad8035a](https://github.com/stacksjs/ts-broadcasting/commit/ad8035a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([74d2bc6](https://github.com/stacksjs/ts-broadcasting/commit/74d2bc6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5a52280](https://github.com/stacksjs/ts-broadcasting/commit/5a52280)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0810208](https://github.com/stacksjs/ts-broadcasting/commit/0810208)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([75d7bcd](https://github.com/stacksjs/ts-broadcasting/commit/75d7bcd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8cff9d6](https://github.com/stacksjs/ts-broadcasting/commit/8cff9d6)) _(by glennmichael123 <gtorregosa@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

### 🧹 Chores

- wip ([2e6cddb](https://github.com/stacksjs/ts-broadcasting/commit/2e6cddb)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([857ee2f](https://github.com/stacksjs/ts-broadcasting/commit/857ee2f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([e910a82](https://github.com/stacksjs/ts-broadcasting/commit/e910a82)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fe38d31](https://github.com/stacksjs/ts-broadcasting/commit/fe38d31)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update actions/checkout action to v6 (#8) ([db41b6c](https://github.com/stacksjs/ts-broadcasting/commit/db41b6c)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#8](https://github.com/stacksjs/ts-broadcasting/issues/8), [#8](https://github.com/stacksjs/ts-broadcasting/issues/8))
- **deps**: update redis docker tag to v8 (#7) ([57c3ee0](https://github.com/stacksjs/ts-broadcasting/commit/57c3ee0)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#7](https://github.com/stacksjs/ts-broadcasting/issues/7), [#7](https://github.com/stacksjs/ts-broadcasting/issues/7))
- **deps**: update dependency actions/cache to v5.0.3 (#117) ([b256421](https://github.com/stacksjs/ts-broadcasting/commit/b256421)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#117](https://github.com/stacksjs/ts-broadcasting/issues/117), [#117](https://github.com/stacksjs/ts-broadcasting/issues/117))
- **deps**: update dependency actions/checkout to v6.0.2 (#118) ([3ea96e4](https://github.com/stacksjs/ts-broadcasting/commit/3ea96e4)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#118](https://github.com/stacksjs/ts-broadcasting/issues/118), [#118](https://github.com/stacksjs/ts-broadcasting/issues/118))
- **deps**: update dependency better-dx to ^0.2.5 (#1) ([aa788c6](https://github.com/stacksjs/ts-broadcasting/commit/aa788c6)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#1](https://github.com/stacksjs/ts-broadcasting/issues/1), [#1](https://github.com/stacksjs/ts-broadcasting/issues/1))
- wip ([c5c66e5](https://github.com/stacksjs/ts-broadcasting/commit/c5c66e5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([e28298f](https://github.com/stacksjs/ts-broadcasting/commit/e28298f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([050437a](https://github.com/stacksjs/ts-broadcasting/commit/050437a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([61902d0](https://github.com/stacksjs/ts-broadcasting/commit/61902d0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2d3f418](https://github.com/stacksjs/ts-broadcasting/commit/2d3f418)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f2a0746](https://github.com/stacksjs/ts-broadcasting/commit/f2a0746)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([a0e8061](https://github.com/stacksjs/ts-broadcasting/commit/a0e8061)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([fd3b702](https://github.com/stacksjs/ts-broadcasting/commit/fd3b702)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([ba42f76](https://github.com/stacksjs/ts-broadcasting/commit/ba42f76)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([83dada7](https://github.com/stacksjs/ts-broadcasting/commit/83dada7)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([32e4942](https://github.com/stacksjs/ts-broadcasting/commit/32e4942)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([24bcd00](https://github.com/stacksjs/ts-broadcasting/commit/24bcd00)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([c0be9ca](https://github.com/stacksjs/ts-broadcasting/commit/c0be9ca)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([05efa64](https://github.com/stacksjs/ts-broadcasting/commit/05efa64)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([f8ef19a](https://github.com/stacksjs/ts-broadcasting/commit/f8ef19a)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([43399a3](https://github.com/stacksjs/ts-broadcasting/commit/43399a3)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([cee8a12](https://github.com/stacksjs/ts-broadcasting/commit/cee8a12)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([77dbf79](https://github.com/stacksjs/ts-broadcasting/commit/77dbf79)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([536bfd4](https://github.com/stacksjs/ts-broadcasting/commit/536bfd4)) _(by Chris <chrisbreuer93@gmail.com>)_

### Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _glennmichael123 <gtorregosa@gmail.com>_
