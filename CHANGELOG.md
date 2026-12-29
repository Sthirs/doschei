# Changelog

## [1.12.6](https://github.com/Sthirs/doschei/compare/v1.12.5...v1.12.6) (2026-12-28)


### Bug Fixes

* **deps:** update minor and patch updates ([#227](https://github.com/Sthirs/doschei/issues/227)) ([dcbcf4e](https://github.com/Sthirs/doschei/commit/dcbcf4e2c5e5a1910e0e69f191d72f92cea8acb3))

## [1.12.5](https://github.com/Sthirs/doschei/compare/v1.12.4...v1.12.5) (2026-12-23)


### Bug Fixes

* **auth:** keep users signed in across deploys and temporary renewal failures ([#223](https://github.com/Sthirs/doschei/issues/223)) ([c8eddfc](https://github.com/Sthirs/doschei/commit/c8eddfc9f0b26e00879b8dbd8ba5f78eeff9ae54))
* **auth:** recover from a lost session renewal response ([#224](https://github.com/Sthirs/doschei/issues/224)) ([14fb807](https://github.com/Sthirs/doschei/commit/14fb80751a2fd040fa54333a9410364ab09c9c22))

## [1.12.4](https://github.com/Sthirs/doschei/compare/v1.12.3...v1.12.4) (2026-12-22)


### Bug Fixes

* **deps:** update node to 26.15.1-alpine ([#220](https://github.com/Sthirs/doschei/issues/220)) ([aef9fbe](https://github.com/Sthirs/doschei/commit/aef9fbeada30fdaa55b892169d59e04b5d866865))

## [1.12.3](https://github.com/Sthirs/doschei/compare/v1.12.2...v1.12.3) (2026-12-22)


### Bug Fixes

* **deps:** update minor and patch updates ([#216](https://github.com/Sthirs/doschei/issues/216)) ([2f823ba](https://github.com/Sthirs/doschei/commit/2f823ba1f622e191ddbbd127902be749830f5c5e))

## [1.12.2](https://github.com/Sthirs/doschei/compare/v1.12.1...v1.12.2) (2026-12-19)


### Bug Fixes

* **deps:** update minor and patch updates ([#210](https://github.com/Sthirs/doschei/issues/210)) ([45e2089](https://github.com/Sthirs/doschei/commit/45e20898c8b6209c7465c51269c0c7d09941db14))

## [1.12.1](https://github.com/Sthirs/doschei/compare/v1.12.0...v1.12.1) (2026-12-06)


### Bug Fixes

* **deps:** update minor and patch updates ([#200](https://github.com/Sthirs/doschei/issues/200)) ([630a1fd](https://github.com/Sthirs/doschei/commit/630a1fd6e2c6215d4b4816f7d4b97ec5f2ef28e1))
* **e2e:** stop push-notification tests deleting their own notification ([#204](https://github.com/Sthirs/doschei/issues/204)) ([b30e14a](https://github.com/Sthirs/doschei/commit/b30e14af962846c9e35a5024d800c86a06f9bb06))

## [1.12.0](https://github.com/Sthirs/doschei/compare/v1.11.4...v1.12.0) (2026-11-27)


### Features

* **frontend:** cache group data in memory with stale-while-revalidate ([#199](https://github.com/Sthirs/doschei/issues/199)) ([91d3a41](https://github.com/Sthirs/doschei/commit/91d3a414dbb19bde11cc3c311763234964e5b6bc))


### Bug Fixes

* **backend:** stop loading image columns in group expense queries ([#197](https://github.com/Sthirs/doschei/issues/197)) ([0638f30](https://github.com/Sthirs/doschei/commit/0638f30d060b05fc3324b38adc14e712d45c2889))

## [1.11.4](https://github.com/Sthirs/doschei/compare/v1.11.3...v1.11.4) (2026-11-27)


### Bug Fixes

* **deps:** update dependency web-push to v4 ([#184](https://github.com/Sthirs/doschei/issues/184)) ([a907128](https://github.com/Sthirs/doschei/commit/a907128e3d390189ada13c6b89d9a75c23c3c184))

## [1.11.3](https://github.com/Sthirs/doschei/compare/v1.11.2...v1.11.3) (2026-11-20)


### Bug Fixes

* **frontend:** use official nginx alpine image ([#191](https://github.com/Sthirs/doschei/issues/191)) ([fc6fb49](https://github.com/Sthirs/doschei/commit/fc6fb49a056d52d47053771fb6d1ff853f74b2d8))

## [1.11.2](https://github.com/Sthirs/doschei/compare/v1.11.1...v1.11.2) (2026-11-20)


### Bug Fixes

* **deps:** bump deps ([#187](https://github.com/Sthirs/doschei/issues/187)) ([6b3bf79](https://github.com/Sthirs/doschei/commit/6b3bf79055ecbb8fee8d34dec28e32cd4c5ee6aa))

## [1.11.1](https://github.com/Sthirs/doschei/compare/v1.11.0...v1.11.1) (2026-11-05)


### Bug Fixes

* **deps:** update minor and patch updates ([#177](https://github.com/Sthirs/doschei/issues/177)) ([1665d26](https://github.com/Sthirs/doschei/commit/1665d2647b1695c10ce4f325346eecf03bb2f81f))

## [1.11.0](https://github.com/Sthirs/doschei/compare/v1.10.0...v1.11.0) (2026-11-03)


### Features

* **helm:** allow setting container resources ([#174](https://github.com/Sthirs/doschei/issues/174)) ([ffae7f1](https://github.com/Sthirs/doschei/commit/ffae7f1366c017a6ab5aa3aa3d684b56a11526ff))


### Bug Fixes

* **deps:** update minor and patch updates ([#173](https://github.com/Sthirs/doschei/issues/173)) ([2259d47](https://github.com/Sthirs/doschei/commit/2259d4702c16f3d8bf3b56b94ac85ffc5a95be9a))

## [1.10.0](https://github.com/Sthirs/doschei/compare/v1.9.7...v1.10.0) (2026-10-31)


### Features

* compress API JSON and static frontend files ([#171](https://github.com/Sthirs/doschei/issues/171)) ([17e486f](https://github.com/Sthirs/doschei/commit/17e486ff5dc1a2689e168de78a175232a92b2a94))

## [1.9.7](https://github.com/Sthirs/doschei/compare/v1.9.6...v1.9.7) (2026-10-26)


### Bug Fixes

* **deps:** update minor and patch updates ([#162](https://github.com/Sthirs/doschei/issues/162)) ([70df4af](https://github.com/Sthirs/doschei/commit/70df4af648dabc2a4bcbf774ec2eb0bb8118d8eb))
* **deps:** update minor and patch updates ([#164](https://github.com/Sthirs/doschei/issues/164)) ([1fced65](https://github.com/Sthirs/doschei/commit/1fced65c669c4c04eb4c42affe7a7e145990985d))

## [1.9.6](https://github.com/Sthirs/doschei/compare/v1.9.5...v1.9.6) (2026-10-23)


### Bug Fixes

* **deps:** update minor and patch updates ([#153](https://github.com/Sthirs/doschei/issues/153)) ([d6f5bf7](https://github.com/Sthirs/doschei/commit/d6f5bf78a660d1da1f9a3d4ea6e8e80a3e1e4e25))
* **deps:** update minor and patch updates ([#158](https://github.com/Sthirs/doschei/issues/158)) ([1b2d110](https://github.com/Sthirs/doschei/commit/1b2d1108a6d899e7e6638f24c9096c24305a2f3d))
* **deps:** update minor and patch updates ([#160](https://github.com/Sthirs/doschei/issues/160)) ([934d9c1](https://github.com/Sthirs/doschei/commit/934d9c1b2bcc1a8fa3d44bdb2254eec5d87cfcc6))

## [1.9.5](https://github.com/Sthirs/doschei/compare/v1.9.4...v1.9.5) (2026-10-13)


### Bug Fixes

* **frontend:** force a resize on PWA resume to fix stale viewport width ([#155](https://github.com/Sthirs/doschei/issues/155)) ([3b55901](https://github.com/Sthirs/doschei/commit/3b559014c69a9fb96299f4ac2f7855a1d081348e))

## [1.9.4](https://github.com/Sthirs/doschei/compare/v1.9.3...v1.9.4) (2026-10-13)


### Bug Fixes

* **frontend:** keep category picker height fixed while searching ([#151](https://github.com/Sthirs/doschei/issues/151)) ([d368e68](https://github.com/Sthirs/doschei/commit/d368e681a4499c492c6ef623e1f6b3df4bf3f306))

## [1.9.3](https://github.com/Sthirs/doschei/compare/v1.9.2...v1.9.3) (2026-10-06)


### Bug Fixes

* **backend:** harden group routes against malformed ids and unstorable amounts ([#142](https://github.com/Sthirs/doschei/issues/142)) ([44e689c](https://github.com/Sthirs/doschei/commit/44e689cbabbe9a21775564d64fc4a278ce21ded3))
* **deps:** update minor and patch updates ([#144](https://github.com/Sthirs/doschei/issues/144)) ([4ae9e67](https://github.com/Sthirs/doschei/commit/4ae9e67e352f82a46db003116f73f17cb12033e1))

## [1.9.2](https://github.com/Sthirs/doschei/compare/v1.9.1...v1.9.2) (2026-09-28)


### Bug Fixes

* **deps:** update minor and patch updates ([#139](https://github.com/Sthirs/doschei/issues/139)) ([a666382](https://github.com/Sthirs/doschei/commit/a6663824714bca6301cfdc187c022f7dac8199b0))

## [1.9.1](https://github.com/Sthirs/doschei/compare/v1.9.0...v1.9.1) (2026-09-24)


### Bug Fixes

* **frontend:** improve UI on mobile phones ([#136](https://github.com/Sthirs/doschei/issues/136)) ([86a51bb](https://github.com/Sthirs/doschei/commit/86a51bb474b1db6041a7b761104b3ed70174263b))

## [1.9.0](https://github.com/Sthirs/doschei/compare/v1.8.2...v1.9.0) (2026-09-24)


### Features

* add monthly category recap ([#133](https://github.com/Sthirs/doschei/issues/133)) ([685c2d6](https://github.com/Sthirs/doschei/commit/685c2d60d4a742a192a2845f4f087ab4e7e78e54))
* **frontend:** add motion to modals ([#135](https://github.com/Sthirs/doschei/issues/135)) ([a712189](https://github.com/Sthirs/doschei/commit/a712189f9441a2636869088ebaeac1f66b51938f))


### Bug Fixes

* **frontend:** use dvh for mobile phones ([0d7a821](https://github.com/Sthirs/doschei/commit/0d7a821811245eaf18153eab2660f9777fe716b0))

## [1.8.2](https://github.com/Sthirs/doschei/compare/v1.8.1...v1.8.2) (2026-09-22)


### Bug Fixes

* **deps:** update dependency dotenv to v18 ([#130](https://github.com/Sthirs/doschei/issues/130)) ([33ada38](https://github.com/Sthirs/doschei/commit/33ada388c89222e60de5a1fae78597907362a33d))
* **deps:** update minor and patch updates ([#125](https://github.com/Sthirs/doschei/issues/125)) ([adc83e2](https://github.com/Sthirs/doschei/commit/adc83e21f3a6b1da09b86ec1ec39bd3f4d10501c))
* **deps:** update minor and patch updates ([#131](https://github.com/Sthirs/doschei/issues/131)) ([e2014d2](https://github.com/Sthirs/doschei/commit/e2014d2a14cbc8f7b03a9f2e8bdd713fb2dfff76))

## [1.8.1](https://github.com/Sthirs/doschei/compare/v1.8.0...v1.8.1) (2026-09-13)


### Bug Fixes

* keep mobile category picker open when tapping its search input ([80b636b](https://github.com/Sthirs/doschei/commit/80b636badd5212bd867f316a1583679e0e62a98a))

## [1.8.0](https://github.com/Sthirs/doschei/compare/v1.7.0...v1.8.0) (2026-09-11)


### Features

* add notifications ([#118](https://github.com/Sthirs/doschei/issues/118)) ([7ab286a](https://github.com/Sthirs/doschei/commit/7ab286ad58821e4f31c00a42ccc799d9a0771228))
* native browser navigation behaves consistently with app navigation ([#115](https://github.com/Sthirs/doschei/issues/115)) ([cd85ea6](https://github.com/Sthirs/doschei/commit/cd85ea6b9266c38837ccde4227185ba34e4a3d02))

## [1.7.0](https://github.com/Sthirs/doschei/compare/v1.6.0...v1.7.0) (2026-09-10)


### Features

* implement refresh token ([#110](https://github.com/Sthirs/doschei/issues/110)) ([f72b8a1](https://github.com/Sthirs/doschei/commit/f72b8a1e3c15f0400432c6c1a2683d7a3bf5631f))


### Bug Fixes

* autofocus on amount of every new expense ([#113](https://github.com/Sthirs/doschei/issues/113)) ([56aa9ca](https://github.com/Sthirs/doschei/commit/56aa9ca9083b3a5db50a8ee4a85873fda83c19c9))
* keep settlement amount when opening it for edit ([#112](https://github.com/Sthirs/doschei/issues/112)) ([1dd9d16](https://github.com/Sthirs/doschei/commit/1dd9d16bf0c5808b578ddc8536611cfb968d182d))
* set colors of navigation bar when installed as PWA ([#114](https://github.com/Sthirs/doschei/issues/114)) ([801a8f7](https://github.com/Sthirs/doschei/commit/801a8f7d4f2a73da8b0c93f49836ebb0d66da2eb))

## [1.6.0](https://github.com/Sthirs/doschei/compare/v1.5.2...v1.6.0) (2026-09-05)


### Features

* add group totals chart ([#103](https://github.com/Sthirs/doschei/issues/103)) ([1ab105c](https://github.com/Sthirs/doschei/commit/1ab105cc994f23740fc38ef7e48610ff2ac28785))

## [1.5.2](https://github.com/Sthirs/doschei/compare/v1.5.1...v1.5.2) (2026-09-02)


### Bug Fixes

* **deps:** update minor and patch updates ([#101](https://github.com/Sthirs/doschei/issues/101)) ([9bd6704](https://github.com/Sthirs/doschei/commit/9bd670414b570c270c3329593cbb37e7dff5a022))

## [1.5.1](https://github.com/Sthirs/doschei/compare/v1.5.0...v1.5.1) (2026-09-01)


### Bug Fixes

* **deps:** update minor and patch updates ([#95](https://github.com/Sthirs/doschei/issues/95)) ([28b3742](https://github.com/Sthirs/doschei/commit/28b3742ef154a56cdc6473813b26821713c1fc09))

## [1.5.0](https://github.com/Sthirs/doschei/compare/v1.4.1...v1.5.0) (2026-08-26)


### Features

* refresh app when new version is available ([#90](https://github.com/Sthirs/doschei/issues/90)) ([0861e26](https://github.com/Sthirs/doschei/commit/0861e262cba752f0df9882d09f609d8f9fdef640))

## [1.4.1](https://github.com/Sthirs/doschei/compare/v1.4.0...v1.4.1) (2026-08-25)


### Bug Fixes

* preselect logged in user as pair of new expense ([#88](https://github.com/Sthirs/doschei/issues/88)) ([5baedbc](https://github.com/Sthirs/doschei/commit/5baedbc8b5ee8ee183ddacfc1bc04fddce17b757))

## [1.4.0](https://github.com/Sthirs/doschei/compare/v1.3.0...v1.4.0) (2026-08-25)


### Features

* add profile and group image uploads ([#84](https://github.com/Sthirs/doschei/issues/84)) ([2e6ab76](https://github.com/Sthirs/doschei/commit/2e6ab76a20e02c199943574233839544aabff6bd))

## [1.3.0](https://github.com/Sthirs/doschei/compare/v1.2.0...v1.3.0) (2026-08-23)


### Features

* add i18n and Italian translation ([#77](https://github.com/Sthirs/doschei/issues/77)) ([87033a6](https://github.com/Sthirs/doschei/commit/87033a66ba7df70f2fb587ba19027345b42fbcfc))
* add rate limiter ([#74](https://github.com/Sthirs/doschei/issues/74)) ([8894a74](https://github.com/Sthirs/doschei/commit/8894a74c5e10081cc635e90723d3bfc861c2b4fa))
* auto-select category ([#76](https://github.com/Sthirs/doschei/issues/76)) ([d41a100](https://github.com/Sthirs/doschei/commit/d41a100eb7be8f50e2bb5db02f701916e1560cc7))


### Bug Fixes

* **deps:** update minor and patch updates ([#80](https://github.com/Sthirs/doschei/issues/80)) ([33b51f3](https://github.com/Sthirs/doschei/commit/33b51f32af34581b9c2834b43b217a17717a8f77))

## [1.2.0](https://github.com/Sthirs/doschei/compare/v1.1.0...v1.2.0) (2026-08-18)


### Features

* add group invitation ([#68](https://github.com/Sthirs/doschei/issues/68)) ([3716612](https://github.com/Sthirs/doschei/commit/37166120acda86d7b9392df31aaf0fd5192b2d15))
* new UI ([#65](https://github.com/Sthirs/doschei/issues/65)) ([6eb9357](https://github.com/Sthirs/doschei/commit/6eb9357edffc19b9d302dc52c5a033268d89183a))
* new UI for account view ([#67](https://github.com/Sthirs/doschei/issues/67)) ([6085433](https://github.com/Sthirs/doschei/commit/608543355acfae8d060326b8fb79132731e0e103))
* new UI for login ([#71](https://github.com/Sthirs/doschei/issues/71)) ([a8373ee](https://github.com/Sthirs/doschei/commit/a8373ee4f563e0cad96fca2fe041e41762cff931))


### Bug Fixes

* **deps:** pin dependencies ([#69](https://github.com/Sthirs/doschei/issues/69)) ([ccfd6d7](https://github.com/Sthirs/doschei/commit/ccfd6d75bd805f4901651e736fcba1133f46079e))
* **deps:** update minor and patch updates ([#64](https://github.com/Sthirs/doschei/issues/64)) ([e21e2c8](https://github.com/Sthirs/doschei/commit/e21e2c8ac89c3350c8e0c317b355ad4950091cd4))

## [1.1.0](https://github.com/Sthirs/doschei/compare/v1.0.0...v1.1.0) (2026-08-02)


### Features

* add export functionality ([#62](https://github.com/Sthirs/doschei/issues/62)) ([0eccd03](https://github.com/Sthirs/doschei/commit/0eccd032c04ac8c4d2b03f5810bab8928cd7fca3))

## [1.0.0](https://github.com/Sthirs/doschei/compare/v0.1.12...v1.0.0) (2026-08-01)


### Features

* add settle up ([#39](https://github.com/Sthirs/doschei/issues/39)) ([7a10529](https://github.com/Sthirs/doschei/commit/7a105299f87f67b6c4fda0be7632561462e50fd8))


### Bug Fixes

* **deps:** pin dependencies ([#43](https://github.com/Sthirs/doschei/issues/43)) ([135100b](https://github.com/Sthirs/doschei/commit/135100bbe8315ff3c26dd3519eaf0838689d88b6))
* **deps:** update dependency pinia to v4 ([#55](https://github.com/Sthirs/doschei/issues/55)) ([7c29e51](https://github.com/Sthirs/doschei/commit/7c29e51f9a71cdc7ed0e24bd6c1ec0a933f8f7bc))
* **deps:** update dependency typeorm to v1.1.0 [security] ([#41](https://github.com/Sthirs/doschei/issues/41)) ([20ca3ba](https://github.com/Sthirs/doschei/commit/20ca3ba9c78dcf6974deeb6bf520962307c9de80))
* **deps:** update minor and patch updates ([#57](https://github.com/Sthirs/doschei/issues/57)) ([1c96d6d](https://github.com/Sthirs/doschei/commit/1c96d6dc4a2372219e74cab3eb39f7cd481b0018))


### Miscellaneous Chores

* release 1.0.0 ([fdfaa96](https://github.com/Sthirs/doschei/commit/fdfaa96b40fb84529f79e5736a966a75e4c07c9e))

## [0.1.12](https://github.com/Sthirs/doschei/compare/v0.1.11...v0.1.12) (2026-07-03)


### Features

* **auth:** add options to disable local login and local registration ([#28](https://github.com/Sthirs/doschei/issues/28)) ([0c272a5](https://github.com/Sthirs/doschei/commit/0c272a5628c7e7bb00df42945b1d28c55836dbde))

## [0.1.11](https://github.com/Sthirs/doschei/compare/v0.1.10...v0.1.11) (2026-07-03)


### Bug Fixes

* **oauth2:** build redirect from FRONTEND_URL and trust local proxy ([#26](https://github.com/Sthirs/doschei/issues/26)) ([234e0e3](https://github.com/Sthirs/doschei/commit/234e0e37ca239feef21add772f77ffcf01ec4516))

## [0.1.10](https://github.com/Sthirs/doschei/compare/v0.1.9...v0.1.10) (2026-07-02)


### Features

* add oauth2 support ([#25](https://github.com/Sthirs/doschei/issues/25)) ([74105bd](https://github.com/Sthirs/doschei/commit/74105bd08e3214b0111abd9952a456f2013fb375))
* select user that paid for the expense ([#18](https://github.com/Sthirs/doschei/issues/18)) ([40dbb1e](https://github.com/Sthirs/doschei/commit/40dbb1ed236c5017587f6abbd32e940a17af7581))
* split expense with groups members ([#23](https://github.com/Sthirs/doschei/issues/23)) ([de72653](https://github.com/Sthirs/doschei/commit/de7265346ecc57550f71ce8962a67f95f6e84d5d))


### Bug Fixes

* **deps:** upgrade vuln dep ([#20](https://github.com/Sthirs/doschei/issues/20)) ([99df8d4](https://github.com/Sthirs/doschei/commit/99df8d491aa580a747be7252666841e3f7924c96))

## [0.1.9](https://github.com/Sthirs/doschei/compare/v0.1.8...v0.1.9) (2026-06-07)


### Bug Fixes

* remove unused CHANGELOG ([ea75b6e](https://github.com/Sthirs/doschei/commit/ea75b6e10bdabb8bb1cf2700137897f94bcab72b))

## [0.1.8](https://github.com/Sthirs/doschei/compare/v0.1.7...v0.1.8) (2026-06-07)


### Bug Fixes

* **helm:** improve chart to be production ready ([#15](https://github.com/Sthirs/doschei/issues/15)) ([5c13deb](https://github.com/Sthirs/doschei/commit/5c13deb1e7929fb03d5165d079b9f8d865d79d67))

## [0.1.7](https://github.com/Sthirs/doschei/compare/v0.1.6...v0.1.7) (2026-06-07)


### Bug Fixes

* release action ([bc0e9b6](https://github.com/Sthirs/doschei/commit/bc0e9b644a315340930e985ca670c62acae14fcd))

## [0.1.6](https://github.com/Sthirs/doschei/compare/v0.1.3...v0.1.6) (2026-06-07)


### Features

* add backend, frontend and helm ([#1](https://github.com/Sthirs/doschei/issues/1)) ([e025d87](https://github.com/Sthirs/doschei/commit/e025d8767ef970193860f9ab106fb360f1a7c7e8))


### Bug Fixes

* avoid install dev dep in dockerfile ([7c65c5d](https://github.com/Sthirs/doschei/commit/7c65c5d7b4519826e6d01a80832c854628fc8138))
* release please ([21818fc](https://github.com/Sthirs/doschei/commit/21818fc7d7990a42f0ca1e40e08da9239d64682c))


### Miscellaneous Chores

* release 0.1.2 ([b3c080d](https://github.com/Sthirs/doschei/commit/b3c080dbff4f5aff6091a0a664dfd1f3a0b19287))
* release 0.1.3 ([33448c2](https://github.com/Sthirs/doschei/commit/33448c20519314b8a43c44cce6f57d9b377e6da7))
* release 0.1.5 ([0929d01](https://github.com/Sthirs/doschei/commit/0929d01dc6d892c95064040cf2a37ff4146357f3))
* release 0.1.6 ([2031039](https://github.com/Sthirs/doschei/commit/2031039845ae83aa79674cf61e992a4df1831bbe))

## [0.1.3](https://github.com/Sthirs/doschei/compare/v0.1.2...v0.1.3) (2026-06-06)


### Bug Fixes

* avoid install dev dep in dockerfile ([c65d978](https://github.com/Sthirs/doschei/commit/c65d9783d2bcb2fafda398ff8564427a77eeb404))

## [0.1.2](https://github.com/Sthirs/doschei/compare/v0.1.1...v0.1.2) (2026-06-06)


### Miscellaneous Chores

* release 0.1.2 ([b3c080d](https://github.com/Sthirs/doschei/commit/b3c080dbff4f5aff6091a0a664dfd1f3a0b19287))

## [0.1.1](https://github.com/Sthirs/doschei/compare/v0.1.0...v0.1.1) (2026-06-06)


### Features

* add backend, frontend and helm ([#1](https://github.com/Sthirs/doschei/issues/1)) ([e025d87](https://github.com/Sthirs/doschei/commit/e025d8767ef970193860f9ab106fb360f1a7c7e8))
