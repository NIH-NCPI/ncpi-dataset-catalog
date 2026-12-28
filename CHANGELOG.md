# Changelog

## [0.22.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.22.0...v0.22.1) (2026-12-28)


### Bug Fixes

* clear the `minimatch` and `glob` alerts with scoped overrides on jest 30 ([#621](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/621), [#622](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/622)) ([#690](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/690)) ([e9844bf](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/e9844bfe3d151087a63138c0b782144a54997fe7))
* **deps:** bump sentence-transformers to 5.7.0 in both backend lock files, and anyio to 4.14.2 in `backend/generate_embeddings` ([#641](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/641)) ([60d3f3e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/60d3f3ef8b7d166d82d62f0b315cd5990a24af70))
* **deps:** bump transformers to 5.10.1 in `backend/uv.lock` ([#651](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/651)) ([49935e3](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/49935e3904e8a40e1df16ee0a1093e887131634b))
* make `tsvparser` compile with `csv-parse` 7 types ([#645](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/645)) ([#649](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/649)) ([b6b61b0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b6b61b0d51426719c61de060f41e3df0b2cd5ea5))
* on a phone, show the Research page's conversation and results as two tabs ([#688](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/688)) ([ddbafa7](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ddbafa7491fa26ac961374f84d74c5ef136b6cc6))
* send the `chat_submitted` analytics event from the site's search provider ([#692](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/692)) ([#694](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/694)) ([38811fc](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/38811fc1acdb016706d4cbd78b62652fd0c94c12))


### Chores

* bump `typescript-eslint` to 8.75.0 to clear a `minimatch` advisory path ([#501](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/501)) ([#674](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/674)) ([b0d17c8](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b0d17c8dfdc2e301e6724382960e76051ff50e54))
* **deps-dev:** bump semver from 7.8.5 to 7.8.6 ([#703](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/703)) ([5d49ab9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5d49ab959ff3ea0e16e96b788d1eda3ef8c48048))
* **deps:** bump anyio from 4.12.1 to 4.14.2 in /backend ([#628](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/628)) ([b9489fa](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b9489fa0404ac2722eccdb30080ba71245c404e0))
* **deps:** bump cryptography from 46.0.5 to 50.0.0 in /backend ([#598](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/598)) ([4e892c7](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4e892c77c0b4d650cbf46c76a27178f56e6b219f))
* **deps:** bump csv-parse from 5.6.0 to 7.0.3 ([#579](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/579)) ([9e87c93](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9e87c9353674986ade0bab34b99a1fe1e1cd938e))
* **deps:** bump fastapi from 0.135.1 to 0.165.0 in /backend ([#529](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/529)) ([d509945](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/d509945f2f19b18ec0264e1ad8665fde7928ac8a))
* **deps:** bump filelock from 3.25.1 to 4.3.0 in /backend/generate_embeddings ([#627](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/627)) ([245ac39](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/245ac39144741ae70443384326cddbbb4544b4e4))
* **deps:** bump filelock from 3.25.1 to 4.3.2 in /backend ([#659](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/659)) ([6e83598](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6e835986c4fcd6f3d49edc400819505e12736fd3))
* **deps:** bump fsspec from 2026.2.0 to 2026.6.0 in /backend ([#629](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/629)) ([2fac153](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2fac1539da34915a478aa25be35beaf4bd260efa))
* **deps:** bump idna from 3.11 to 3.15 in /backend/generate_embeddings ([#671](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/671)) ([2dbbd8c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2dbbd8c822e7419f162ee22696e8c50babce505d))
* **deps:** bump oauthlib from 3.3.1 to 4.0.1 in /analytics ([#670](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/670)) ([3f26097](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3f260970852af18f33f2e0c8cd761a846d014fa8))
* **deps:** bump pydantic-settings from 2.13.1 to 2.14.2 in /backend ([#635](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/635)) ([3440863](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/34408630f58b78d1f452fab0373948c0578b4a53))
* **deps:** bump pygments from 2.19.2 to 2.20.0 in /backend ([#672](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/672)) ([0c112f5](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/0c112f5695cde65f85b465b91ad84814cb8a92c1))
* **deps:** bump pygments from 2.19.2 to 2.20.0 in /backend/generate_embeddings ([#637](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/637)) ([c46e988](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c46e9881ef8e92c29d9930643f845bd8edc3a732))
* **deps:** bump python-multipart from 0.0.22 to 0.0.31 in /backend ([#631](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/631)) ([b29d681](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b29d6817695ef2cef6082b6228fd9d6dd9a0b2e5))
* **deps:** bump setuptools from 82.0.1 to 84.1.0 in /backend ([#594](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/594)) ([7dd82eb](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7dd82eb68966a0cb0837ded5d609cf1b882e0c84))
* **deps:** bump setuptools from 82.0.1 to 84.1.0 in /backend/generate_embeddings ([#626](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/626)) ([84f4d20](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/84f4d202602970cc3f27ba91184187121848912e))
* **deps:** bump torch from 2.10.0 to 2.13.0 in /backend ([#673](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/673)) ([5344bd6](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5344bd68745243c3aac66403489797e04167506e))
* **deps:** bump torch from 2.10.0 to 2.13.0 in /backend/generate_embeddings ([#633](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/633)) ([3f88d18](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3f88d189187814ed7177ff2a35f374978de694ff))
* **deps:** bump transformers from 5.10.1 to 5.25.0 in /backend/generate_embeddings ([#708](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/708)) ([3d09d19](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3d09d196549385980bed952251a3c229282fc8a4))
* **deps:** bump transformers from 5.3.0 to 5.10.1 in /backend/generate_embeddings ([#630](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/630)) ([85e604e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/85e604eaf63e654813f2890ce382dba06ccd3197))
* generate the analytics report with data-browser's shared template, for November 2026 ([#681](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/681)) ([4bd047f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4bd047f5a987d9f61bb02ef4452effa5a8aac60a))
* move analytics and classification from pip to uv ([#625](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/625)) ([#642](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/642)) ([7d0991b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7d0991b2e120230ccb791ef28790aaaba0d97f6e))
* move the analytics report to `analytics-6.2.0` and regenerate November 2026 ([#698](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/698)) ([64bfc5a](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/64bfc5a7d574955f6b5001a456590eb397652181))
* move to Node 26 and make `npm` refuse other Node versions with `engine-strict` ([#689](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/689)) ([#700](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/700)) ([901b2eb](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/901b2eb0d01ae46d2648e2903304b903b5676c15))
* upgrade findable-ui to v64 and render research filters with `CriterionChip` ([#498](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/498)) ([#643](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/643)) ([d0d02bb](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/d0d02bbcc2e7cbc3e4d9dead381cb753fdbec32e))
* upgrade findable-ui to v65 and MUI 9, and import components directly ([#695](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/695)) ([#699](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/699)) ([1dda736](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1dda7365bd195c8afd21b566944a3c9ae621b758))


### Code Refactoring

* let `parseContentRows` infer the `cast` callback's types, dropping `CastingContext` ([#682](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/682)) ([#684](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/684)) ([583d3b4](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/583d3b410fd79fb9750c844f2929c08b2a661421))


### Tests

* cover `csv-parse`'s quote, comma-delimiter and dbGaP CSV paths ([#683](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/683)) ([#686](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/686)) ([0e67c6b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/0e67c6bb64e9b946f8cc4fbe6819961101cabaa7))
* cover the certifi, pydantic-settings and oauthlib uses found untested ([#596](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/596), [#693](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/693)) ([#704](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/704)) ([09a1fd1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/09a1fd154ae3be64eff4c4ae8797862a8e66f363))
* cover the HTTP layer of the concept search API ([#653](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/653)) ([#676](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/676)) ([b60d01f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b60d01fd1cee21ce74a74ba6b2f8d6a6d43c9997))
* cover the package uses the Dependabot security pass found untested ([#636](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/636)) ([#647](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/647)) ([20a6b38](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/20a6b3853d287649b4b0b1dd32ff9a73645b3ef4))
* make the empty-query e2e test assert no search request is sent ([#587](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/587)) ([#644](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/644)) ([f930a33](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f930a339f23f2ab2112b7c8309973c1f76f61ad4))

## [0.22.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.21.2...v0.22.0) (2026-12-06)


### Features

* consolidate studies tables around an identity column with tag chips ([#458](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/458)) ([#464](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/464)) ([316db15](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/316db15056502f5993ceb50ecab954975a107ed2))
* consolidate variable views around a concept identity column ([#459](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/459)) ([#465](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/465)) ([b5a2b70](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b5a2b70c583f3db75810123b337177908d28052a))


### Bug Fixes

* analytics page tooltip background, logo size and released stylesheet ([#467](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/467)) ([#475](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/475)) ([86dd6ff](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/86dd6ff1615e546fc8d03e6197db6dc79e70cc91))
* count each outbound link once and generate the September 2026 analytics report ([#457](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/457)) ([8072e41](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/8072e4163e292b049801db153ffd1052d98b03e8))
* input placeholder truncated — support multi-line placeholder in search input ([#265](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/265)) ([#474](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/474)) ([5bd33e9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5bd33e9830f75954ac844d2836d6cc44b34e688b))
* read the GA4 OAuth client secret from `.credentials/` ([#450](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/450)) ([526636c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/526636c7e8fb1ab2af45d3b0b972f3338fcd4a25))


### Chores

* add Dependabot version updates for every package ecosystem ([#502](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/502)) ([1b544d3](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1b544d3c0f473d2450cc2e221840de09a6a2d394))
* bump `eslint-plugin-sonarjs` to 4.2.3 to clear the `minimatch` advisory ([#500](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/500)) ([#586](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/586)) ([2515cfa](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2515cfa2e454c2b4bd35c8c0312083507455315c))
* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#593](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/593)) ([741d0f2](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/741d0f2dd802fcb1ba51817cac11ed21ff8a03ed))
* **deps-dev:** bump pytest from 9.0.2 to 9.2.0 in /backend ([#541](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/541)) ([cf152a1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/cf152a1c5e56d6add6186eeef0df35bde15ff214))
* **deps:** bump certifi from 2026.2.25 to 2026.10.18 in /backend ([#590](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/590)) ([981a71f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/981a71f7db3406a4faaeedbe0fe1bba37c9105f3))
* **deps:** bump certifi from 2026.2.25 to 2026.10.18 in /backend/generate_embeddings ([#495](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/495)) ([a3133ff](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a3133ff021e21f1e810e9314b2f49f2a044428b4))
* **deps:** bump certifi from 2026.7.22 to 2026.11.20 in /analytics ([#555](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/555)) ([bde81bc](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/bde81bca1f1ef18a60c82a2ea5ce7096b36a19fe))
* **deps:** bump fsspec from 2026.2.0 to 2026.6.0 in /backend/generate_embeddings ([#597](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/597)) ([06a2f1e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/06a2f1e82861c6aaecebe1f91aeb4acfb33889c3))
* **deps:** bump mcp from 1.26.0 to 1.30.0 in /backend ([#497](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/497)) ([1959c70](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1959c705e7283478cd95898a0e01406f1afd9479))
* **deps:** bump opentelemetry-api from 1.40.0 to 1.45.2 in /backend ([#494](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/494)) ([3d6ad37](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3d6ad37399e3aab69489bfad403fc08f2209a5a9))
* **deps:** bump pyasn1 from 0.6.4 to 0.6.5 in /analytics ([#491](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/491)) ([df72692](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/df72692c99049bade71f57c5917604ac63215a8b))
* **deps:** bump pydantic-ai-slim from 1.67.0 to 1.107.7 in /backend ([#595](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/595)) ([0daf63f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/0daf63f13324786c76357dde67c10d61bb164eb3))
* **deps:** bump pyjwt from 2.11.0 to 2.15.0 in /backend ([#592](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/592)) ([27ad24b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/27ad24b43d0190dcd01d370527ca6c12562c83a9))
* **deps:** bump terser from 5.48.0 to 5.51.4 ([#591](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/591)) ([61d680d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/61d680d1768cde32bf5ca5c44ad908ad595ce003))
* **deps:** bump urllib3 from 2.7.0 to 2.8.0 in /analytics ([#557](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/557)) ([d953456](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/d9534568e82336762d0748525505012df8c599d4))
* **deps:** bump urllib3 from 2.7.0 to 2.8.0 in /backend ([#600](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/600)) ([634ca2e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/634ca2eb3112eea287271897dfd95d3034ff9846))
* **deps:** bump werkzeug from 3.1.8 to 3.1.9 in /backend ([#599](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/599)) ([3664429](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/36644297f55dc4b1b3279e9a8d8cdff27d1b561a))
* remove legacy google sheets analytics report generator ([#451](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/451)) ([#452](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/452)) ([de37cc1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/de37cc11014bbcd976c0e05df88c993690617745))
* replace `esrun` with `tsx` ([#499](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/499)) ([#624](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/624)) ([6f38d22](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6f38d22130acdc749e79bb2535906cde51cb4188))
* upgrade @databiosphere/findable-ui to v57.0.0 ([#460](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/460)) ([#463](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/463)) ([86f87a7](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/86f87a7333cb1bcdc84b70e3e2aa2dd53f2baa28))
* upgrade @databiosphere/findable-ui to v58.0.0 ([#472](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/472)) ([#473](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/473)) ([161062f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/161062f16709aff049716354202343bf97310f08))
* upgrade `@databiosphere/findable-ui` to v63.0.0 ([#478](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/478)) ([#479](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/479)) ([c472b03](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c472b03a91b3ae8e8095c8959cba773e3f2b32b0))
* upgrade findable-ui to v60.0.0, bump next to 16.4.5 and run npm audit fix ([#476](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/476)) ([#477](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/477)) ([bcbe7ed](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/bcbe7ed2daa7f4662ed1f5833b84388f2a023bc9))
* upgrade next.js and its packages to a release with the security fix ([#468](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/468)) ([#469](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/469)) ([7686d68](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7686d680de5a5a796802a5f1494e9cbc307003e0))
* use non-editable install for analytics package ([#454](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/454)) ([#455](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/455)) ([6eb8062](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6eb80622b0819a5073f87904b4e397f2fc374e2f))


### Code Refactoring

* replace local seeddatabase copies with findable-ui's seeddatabase ([#462](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/462)) ([#466](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/466)) ([faacb46](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/faacb46eba834aedd6bfc63cde442ec4a0627f81))


### Tests

* update playwright e2e tests that have drifted from the app ([#470](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/470)) ([#471](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/471)) ([d3c963f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/d3c963fabca436038636512aa1214c14a5be23d0))

## [0.21.2](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.21.1...v0.21.2) (2026-07-22)


### Bug Fixes

* never commit intent=ambiguous with a non-empty query ([#441](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/441)) ([#445](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/445)) ([5602663](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/560266361378fb3f671e854a89a206134aa3c3d3))


### Chores

* ignore coverage/ in ESLint config ([#446](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/446)) ([#447](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/447)) ([9f26b4b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9f26b4b917b245aa1a6c7114cdf5ea80e694d649))
* reduce npm install deprecation warnings ([#437](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/437)) ([#442](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/442)) ([16e3dff](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/16e3dffd6d7c85b0031e2c7ac792a0c9e79dd976))

## [0.21.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.21.0...v0.21.1) (2026-07-22)


### Bug Fixes

* turn-aware history truncation to prevent orphaned tool-return 400 ([#438](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/438)) ([#439](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/439)) ([3e99c30](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3e99c3039fc47575f6007613b3c20bad9f1b12ad))

## [0.21.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.20.0...v0.21.0) (2026-07-17)


### Features

* stage 0: ssg output-shape guardrail (lock in current blank-html baseline) ([#426](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/426)) ([#431](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/431)) ([4dd8e12](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4dd8e120e5488772867f293a765ae474db79085a))
* stage 1: thread the study through getstaticprops (no-op for users) ([#428](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/428)) ([#433](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/433)) ([6be7100](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6be7100f5dd2ebe8dd9a1172999bb361e8ac50d8))
* stage 2: delete the _app entities gate + dead workflows store ([#429](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/429)) ([#434](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/434)) ([a97da11](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a97da115786fc06391fccae2d55e23d5082dc8e0))
* stage 3a: switch studies list to ss_fetch_cs_filtering (full json, no slimming) ([#427](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/427)) ([#432](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/432)) ([4d5145e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4d5145e3a39dd1cc299bad8ddd6275346088ea4a))
* stage 3b: slim + minify the studies list json artifact ([#430](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/430)) ([#435](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/435)) ([70fdbbb](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/70fdbbb54eee3fa2e9634ab10643d6bc6fcb7ede))


### Bug Fixes

* intra-facet OR returns zero results; explain impossible same-facet AND ([#363](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/363)) ([#417](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/417)) ([b68d297](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b68d29740f4605ec35582e2fe109df47de052b82))
* typecheck fails while dev server is running ([#419](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/419)) ([#424](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/424)) ([7e37ce2](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7e37ce20be1e79cfe292bb8eefd860469976665b))


### Chores

* delete prompt files orphaned by the pipeline removal ([#421](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/421)) ([#423](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/423)) ([e0fb4a4](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/e0fb4a49ef34574910d02d699006b08187b2a053))

## [0.20.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.19.0...v0.20.0) (2026-07-09)


### Features

* /search/agent endpoint (wire orchestrator + session store) ([#379](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/379)) ([003dc31](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/003dc31da5f96a1de0bdffbc3df3f015dba15944))
* add bot traffic filtering and engaged sessions metric ([#357](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/357)) ([cd13f9e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/cd13f9e9be3540a7fcc258047a8874292a03397b))
* add session store abstraction + in-memory conversation store ([#360](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/360)) ([#361](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/361)) ([e624cfa](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/e624cfac2db03b6afc8e1f3d390dac7a86c27f0d))
* agent orchestrator + session state (no endpoint) ([#375](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/375)) ([b9bffbc](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b9bffbcf6906d6953fb2d9cc22fdc436915b8b60))
* agent search mode behind ?agent=1 URL flag ([#384](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/384)) ([3aeba3e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3aeba3eea08f2fdda94a3cfa534392689dd2fa8b))
* **analytics:** add static analytics site generator [#341](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/341) ([#340](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/340)) ([6cf17f2](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6cf17f22a1f55591268d9627f2a95c9b3b9c52e3))
* **analytics:** update analytics page for April 2026 ([#353](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/353)) ([a5a652d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a5a652dc3e7cfeeb4fc3e8cc5b68e978a114804a))
* constrain agent reply markdown vocabulary + ignore backend/.venv in eslint ([#381](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/381)) ([#388](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/388)) ([f9c6903](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f9c6903b1de2c4c1cee47f486e7e7dee93e0a788))
* defense-in-depth prompt-injection hardening for /search/agent ([#364](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/364)) ([#409](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/409)) ([1bb3e46](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1bb3e46effc27acaea31725703aeb32ba6e4c4c8))
* DynamoDB SessionStore backend for agent-loop persistence ([#400](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/400)) ([#402](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/402)) ([68f8434](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/68f8434abda3f601331343e302327c3b0e3013e5))
* make agent search the only frontend path; remove ?agent=1 flag (part 1 of [#410](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/410)) ([#411](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/411)) ([5683adc](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5683adcdf329d8035d05853337014f625085533a))
* remove deterministic /search + promote agent loop to /search (part 2 of [#410](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/410)) ([#412](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/412)) ([0df0d22](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/0df0d22cb9d98d1e1baae38be0c9f2f780811b83))


### Bug Fixes

* deploy scripts read Node pin from .nvmrc + scrub local env overrides ([#403](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/403)) ([#405](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/405)) ([487713d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/487713df5f9101c3c1c29d8ae2ef485c4efb675c))
* drop blank dbGapId from study_ids set in variable lookup ([#371](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/371)) ([e4c769e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/e4c769ec6a338ca33dfab18abcce760b8cf0e02e))
* filter-chip removal in agent mode via POST /search/agent/filter ([#382](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/382)) ([#404](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/404)) ([9e138c9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9e138c9c354670f9ab36abaa407c913e742b6a1a))
* home-page search 422 — hoist MultiTurnQueryProvider so all entry points send sessionId ([#415](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/415)) ([#416](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/416)) ([70d9373](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/70d93734ebf9800424dd9bc09acd5d6a09686e6e))
* move state providers inside errorboundary to prevent crash loop ([#348](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/348)) ([#349](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/349)) ([4b079ea](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4b079eafc20b09f58af0b7f119c1ee4c9f177b61))
* render assistant markdown in findable-ui assistantmessage (part 1 of [#381](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/381)) ([#392](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/392)) ([fd1b7e5](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/fd1b7e5709b9c1d445ba5d99d70a85ff8d7332cc))
* revert providers outside ErrorBoundary and upgrade findable-ui to v51.1.0 ([#351](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/351)) ([519bc6b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/519bc6bc1992bf8893d80f58ec9ae1634a97344e))


### Chores

* add link-findable and unlink-findable npm scripts ([#337](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/337)) ([2cba075](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2cba07584badb67f025dd1c6bc5b76264cf4f82c))
* bump findable-ui to ^50.6.1 ([#336](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/336)) ([1916f77](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1916f774f6248f80f8637dd40c77b8fec543905a))
* disable duos access request option for ncpi studies ([#355](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/355)) ([#356](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/356)) ([38737f0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/38737f0c2ea1a8b63a700939405af323b4a34786))
* drop next-compose-plugins and clear `browserdebuginfointerminal` deprecation warning ([#385](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/385)) ([#391](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/391)) ([7104ed0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7104ed068b6afd29bff2c271f0fe8553c6697bdb))
* enable `prettier-plugin-organize-imports` ([#342](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/342)) ([#344](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/344)) ([c961136](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c96113644851a208f5a65070d54adea633d04cdc))
* regenerate package-lock to drop stale next-auth ([#389](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/389)) ([#390](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/390)) ([f55629b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f55629b40eb6e4005ec04d5aee452701524bc50e))
* remove deprecated /search/agent* aliases ([#413](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/413)) ([#414](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/414)) ([5845af9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5845af904fd18f0c328e8e8589aef9d274243787))
* untrack next-env.d.ts; typegen before tsc ([#406](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/406)) ([#407](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/407)) ([bf5a6a9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/bf5a6a924e1fd2bfe0934796a4978fe0eb1fb323))
* update analytics to May 2026 ([#359](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/359)) ([b6f2549](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b6f25497d3b8939d2bffe1d7bdf5c8aa4583a362))
* upgrade findable-ui from ^50.3.0 to ^50.6.0 ([#335](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/335)) ([fc2e3a0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/fc2e3a0d7dec93d64029d572c605e1c5f1e2a433))
* upgrade findable-ui to 51.0.1, remove next-auth ([#346](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/346)) ([#347](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/347)) ([fc08d16](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/fc08d16d1a7ce9b3d34a072d5aaf5e5a97d6dd17))
* upgrade to next.js 16 + new findable-ui major (phase 2 from findable-ui[#952](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/952)) ([#372](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/372)) ([#376](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/376)) ([506b989](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/506b989a10e37d7065ce0d4de39a9e2fb5d954c2))


### Code Refactoring

* extract execute_query_model + query-structure helper from /search ([#367](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/367)) ([22b05b0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/22b05b00b58c75084e94870bc361f569a65c677f))


### Continuous Integration

* add backend lint + unit-test checks ([#370](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/370)) ([2053b7a](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2053b7a59dc5ec6e372d55236f00381671990a83))
* add GitHub Actions workflow for analytics site deployment [#341](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/341) ([#345](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/345)) ([aaa5b78](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/aaa5b7878e5a10beb996bfa5fbff5bb5c1946044))

## [0.19.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.18.0...v0.19.0) (2026-04-02)


### Features

* cross-facet disambiguation for ambiguous mentions ([#326](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/326)) ([adc0d97](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/adc0d97aa8e48d7098f1cf0b53607d69023170aa))
* refactor example queries page ([#317](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/317)) ([#325](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/325)) ([6d08025](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6d08025bd4a6934c5dc705b877d9deb0604f75b3))

### Bug Fixes

* e2e test over-constrained query produces zero results [#331](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/331) ([8a4bd95](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/8a4bd95c497f3b5b00755077f423276802117e67))

## [0.18.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.17.0...v0.18.0) (2026-03-29)


### Features

* add Open Graph meta tags for social link previews ([#319](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/319)) ([4508275](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/450827514432d47232970449d29d6c94dbd71e97))
* add Open Graph meta tags for social link previews ([#320](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/320)) ([ebac5ca](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ebac5ca79057c610cfdb00e45d000665a848c597))
* ensure About page follows standard findable-ui text layout ([#304](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/304)) ([#316](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/316)) ([7ff4a5f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7ff4a5ff50a552c5965290d67510265be988f6e7))


### Bug Fixes

* move GIT_SHA to bottom of Dockerfile for layer caching ([#312](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/312)) ([f3f57bc](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f3f57bc147084d07a4461335ed7a801ee7fd7a38))
* responsive styles for example queries page ([#317](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/317)) ([#318](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/318)) ([1dbe73f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1dbe73fcd98bdf3d754aa5170915abcb0c4f72a7))


### Chores

* upgrade findable-ui to ^50.3.0 and next to ^15.5.13 ([#324](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/324)) ([a92727c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a92727c536c97da99fb0ff1aee56a11f7baad901))

## [0.17.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.16.1...v0.17.0) (2026-03-26)


### Features

* add Playwright e2e tests for research chat UI [#299](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/299) ([#300](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/300)) ([3311dea](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3311dea8d1d4cbcbf0affe012fa475989aa38b46))
* implement home page ([#286](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/286)) ([#294](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/294)) ([3d3e81e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3d3e81e0c4cde01bf0e70b2821ea21c6351d8c1a))
* response summary, query structure, and empty-results recovery ([#287](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/287)) ([c2f9b4b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c2f9b4b82887fe959d1d1d0a9dffc94718af8d03))
* single header with transparent prop and scroll transitions ([#298](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/298)) ([33f438a](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/33f438a5f27eea7e50182830b8e106179f28e02e))


### Bug Fixes

* chip filter removal not triggering requery [#295](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/295) ([#296](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/296)) ([9abd397](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9abd397247ba735f244e6120aab9bd8c6209eb93))
* commit topmed-harmonized as files, not embedded repo [#291](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/291) ([#293](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/293)) ([2a85a1c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2a85a1c69112ab96d62db8ae519ed53d0b58a830))
* console.error: column with id 'measurement' does not exist in category key ([#283](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/283)) ([#284](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/284)) ([ba461be](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ba461befc550c55cb2e23a9028e5a24fa5736982))
* inject previousQuery on follow-up submissions ([#310](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/310)) ([a30c720](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a30c7201f84d3280175f6b92ebf320b673a82601))


### Documentation

* reusable backend PRD and request flow documentation [#291](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/291) ([#292](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/292)) ([2e35535](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2e3553551b5ea793f55b87a166df2982dc01e0ef))


### Code Refactoring

* rename intent "auto" to "ambiguous" [#289](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/289) ([#290](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/290)) ([6a0fa35](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6a0fa35432153ccacf00a1497f48fa4c81901773))

## [0.16.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.16.0...v0.16.1) (2026-03-11)


### Bug Fixes

* slim Docker image with CPU-only PyTorch ([#280](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/280)) ([ecdfc76](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ecdfc76957076428ffb14c38fd88600a17683857))


### Chores

* add ruff for Python linting and formatting ([#276](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/276)) ([7ad9716](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7ad9716aea1ec7bbd988a4bc1a00286e89b7803a))
* migrate Python package management from pip to uv ([#278](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/278)) ([15e9ca3](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/15e9ca306f1162144e85f09bd83fabce20a0319a))
* update Claude Code hooks to new schema format ([9b07f27](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9b07f27718484f7fb0c6ec52eb8f1c9b5d050db6))

## [0.16.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.15.0...v0.16.0) (2026-03-10)


### Features

* axis-based consent filtering with tag expansion [#273](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/273) ([#274](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/274)) ([8a2f3f0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/8a2f3f035affd901c555b14d60fd1ad42c76adfa))
* conversation routing for multi-turn search [#268](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/268) ([#271](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/271)) ([924ba75](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/924ba75c4d3f01290d976842527ccc6bbac57126))
* disambiguation output for ambiguous measurements [#264](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/264) ([#267](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/267)) ([904c8b4](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/904c8b44b0a0c50c900ae24d8d05417d695128f4))
* multi-turn search with client-side state round-tripping ([#261](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/261)) ([172230f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/172230f44b45c193b5f24f55c0cbc71b90d83653))


### Documentation

* add consent codes and key capabilities to home page brief [#298](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/298) ([5bb1740](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5bb1740ac3e373714a16325af638f174cefde374))
* rewrite home page design brief as actionable connector-focused spec [#298](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/298) ([85a46d5](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/85a46d5508719b83d5b11e9d291a1b7f1a3df3a6))
* update home page brief to use /research/studies route [#298](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/298) ([67027f6](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/67027f68e3d003fc54333b56c99d43178303ff2d))

## [0.15.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.14.0...v0.15.0) (2026-03-07)


### Features

* cache concept embeddings with content hash [#256](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/256) ([#258](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/258)) ([c1b90f4](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c1b90f47b36eb04c8b7069e0baf3ac2e88735555))
* cache embeddings and pre-build DuckDB for Docker [#257](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/257) ([#259](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/259)) ([2f22e07](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2f22e07bd81a0e907b6bb3a199c53127b17bdc23))


### Bug Fixes

* allow env var to override ai.url for local dev ([#253](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/253)) ([8059555](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/805955500cb6e3daef63b266e6bd8c0159007749))
* link variable study column to local study detail page ([#252](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/252)) ([4f12a37](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4f12a372452cdd653db7f2df0f19d4fe86134ae5))


### Documentation

* expand About page with search methodology and study details ([#254](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/254)) ([d1583b7](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/d1583b7e9c719d519b65f36755a09ff588ff7cfd))

## [0.14.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.13.1...v0.14.0) (2026-03-05)


### Features

* add Variables tab to research section study detail ([#246](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/246)) ([c940922](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c94092277df7f8f78b2d451cb0990c56dc307798))


### Bug Fixes

* deep-link to specific dbGaP variable from research view ([#247](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/247)) ([6dff704](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6dff704589d0eac4a679080511d83169c3e7b139))

## [0.13.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.13.0...v0.13.1) (2026-03-04)


### Bug Fixes

* correct variable summary source path ([#241](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/241)) ([e5cc665](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/e5cc665ff6d5fcaa8f1aaac21f1b09d3f6b68c39))

## [0.13.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.12.0...v0.13.0) (2026-03-04)


### Features

* add About page to header navigation ([#228](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/228)) ([0b06f56](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/0b06f5652a307b7c0f7eb88d9e55260ad5194768))
* add API health status page with footer link ([#229](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/229)) ([14e9bc9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/14e9bc9c4f8ae375e27f9c67422293017f8736e1))
* add MeSH ISA hierarchy for focus/disease facet ([#230](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/230)) ([54b0fd9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/54b0fd9b9dc3894fa603c535dda9346cc315a01b))
* add variables tab to study detail page ([#207](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/207)) ([abb2802](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/abb2802c39726fb5cd15ad9d765bc272818a98ac))
* embedding vector search for focus/disease resolution ([#236](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/236)) ([d529815](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/d529815a706e6c3765f111dd7e1a6bb047172f1b))


### Bug Fixes

* bake DuckDB cache into Docker image to fix cold-start timeout ([#239](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/239)) ([51f0370](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/51f03703d661f2acaa1445a22d0126d5d031945a))


### Chores

* rebuild catalog with publications ([#240](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/240)) ([52f1520](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/52f152059d021a9b32e387708943a94e2b4c3332))
* update findable to latest, add tracking to research mode ([#232](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/232)) ([#234](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/234)) ([9401d5d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9401d5d1deddd4b6fb6a9e0826c54c631b52b148))


### Tests

* expand consent eligibility coverage for GA4GH DUO rules ([#237](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/237)) ([ea431fc](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ea431fc6002e61a75c53a34edfb4e47215a70611))

## [0.12.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.11.1...v0.12.0) (2026-03-03)


### Features

* embedding vector search for measurement resolution ([#221](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/221)) ([05a804f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/05a804f446af361d327f8c5b04a672d600af1939))


### Bug Fixes

* override ai.url in prod config to use prod backend ([#223](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/223)) ([10cac7c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/10cac7cc12954beb9e64d1fcd53a108cee512b8f))

## [0.11.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.11.0...v0.11.1) (2026-03-03)


### Bug Fixes

* extract medication mentions and speed up S3 deploys ([#219](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/219)) ([8fe8f80](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/8fe8f8008592f0b32770f59384b90ed48a7196dc))

## [0.11.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.10.0...v0.11.0) (2026-03-03)


### Features

* add consent code eligibility logic for search API ([#199](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/199)) ([bc8d7df](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/bc8d7df74cf6b7e532cd5cd538042bd652a97089))
* add selected publications to research dataset study detail page ([#211](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/211)) ([#215](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/215)) ([901b4af](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/901b4af03b5037638cc63f58133de76026ad479a))
* classify 438K dbGaP variables into concept hierarchy with archetypes [#204](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/204) ([#208](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/208)) ([ef52f6a](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ef52f6a006cbf5e4ab025fa6f4b260ffeca885df))
* create research datasets and dataset study pages ([#209](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/209)) ([#210](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/210)) ([1086f74](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1086f7401f8a54f2d437fd6d4721c9cab24ecd3d))
* MCP catalog discovery server, deploy fixes, and log tailing [#213](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/213) ([#217](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/217)) ([f7600a2](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f7600a259416a5d8b85ad7ecce67a184934080bb))
* resolve agent result cache ([#200](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/200)) ([#202](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/202)) ([604196d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/604196de4d08a8da7f317690b501686558b00636))
* the new chat feature should be under "studies" path, not "datasets" ([#216](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/216)) ([#218](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/218)) ([1353ff7](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1353ff71506c0285b9cab9f45a231164584d3211))
* UMLS concept pipeline with namespaced ISA hierarchy [#177](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/177) ([#203](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/203)) ([673cdcd](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/673cdcdf7ac76381929ed7d29794884fd885caa4))


### Chores

* remove unused Google Sign-In script ([#206](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/206)) ([2d8d6e8](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2d8d6e827a0121d45f87d34ae106e9ad5266e8b9))

## [0.10.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.9.0...v0.10.0) (2026-02-21)


### Features

* add bot protection for chat search endpoint ([#184](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/184)) ([def292a](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/def292a79de8703ebe1aea9ded13d5074857ee21))
* add variable-level search with intent detection ([#197](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/197)) ([ea821bf](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ea821bfd42c28427a7b59be89eaf4b97e8325675))
* extract and integrate demographics into search API ([#189](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/189)) ([cc71aea](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/cc71aea564c3c6f707167554e226a6bbfd2b49bb))
* extract per-study demographic distributions from dbGaP ([#187](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/187)) ([3d910be](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3d910be6fa3772b5603243fbcf2a0f82a7ce38b3))
* up-arrow recalls previous query in chat input ([#193](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/193)) ([fb98c1d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/fb98c1d1e9af0f7e3c9f9b6e059c70b102639090))

## [0.9.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.8.0...v0.9.0) (2026-02-20)


### Features

* add platform deep links for BDC, CRDC, and KFDRC [#165](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/165) ([#166](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/166)) ([ebc913a](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ebc913a884b0a74a4eae37d1c18fb4b4ca97b59c))
* add Schema.org Dataset JSON-LD for Google Dataset Search ([#171](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/171)) ([7aa147c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7aa147cbc7078c70e3adfb07e41ccb2ce7075c18))
* generate robots.txt to block dev site from search engines [#175](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/175) ([#176](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/176)) ([81c2c1f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/81c2c1fb403b6d75e5757b714051b837d4d8dff1))
* NLP search API, concept pipeline, and research mode design docs [#178](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/178) ([#180](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/180)) ([1702813](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/170281317eab4ab15d8f2f7fc5ef01eaf8721217))


### Bug Fixes

* add search API URL to dev site config ([#181](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/181)) ([67c2e8c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/67c2e8c6343e31162c788c466da6506e3aca44dd))

## [0.8.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.7.0...v0.8.0) (2026-02-10)


### Features

* show publication count on selected publications tab ([#167](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/167)) ([#168](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/168)) ([cdfaea5](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/cdfaea57840d194788230946320753845044642a))

## [0.7.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.6.0...v0.7.0) (2026-02-09)


### Features

* add parent-child study relationships to catalog ([#159](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/159)) ([1812dad](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1812dadf2e6127d536affbf243f0dfba67a7c395))
* add Selected Publications tab to study detail pages ([#164](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/164)) ([db1e24c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/db1e24cd3ef34f8dadf370d88a9bf816b270ff83))
* replace “n tag” on platforms with link to filtered studies list ([#151](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/151)) ([#153](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/153)) ([c7924aa](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c7924aaf43dcc7e53a2b2d3f6608b099e456a421))


### Bug Fixes

* add dbGapUrl to CSV-built catalog studies ([#157](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/157)) ([6312633](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6312633b4f83da22331a0c06bab3274b4dfc014b))


### Chores

* update findable-ui to latest ([#149](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/149)) ([#150](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/150)) ([9b637da](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9b637da8fdf92643c53fdcbcbbe8035d684bbd4b))


### Documentation

* add PRD and planning documents for all-dbGaP feature ([#161](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/161)) ([cd99570](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/cd99570d24c2ad34fd09c3bd43b0ea4f32b0516b))

## [0.6.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.5.1...v0.6.0) (2026-01-31)


### Features

* updated build to use CSV and FTP [#122](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/122) ([#147](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/147)) ([c2b846d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c2b846d1a9c0c45a1fd66895444f38c9c9e1f53c))

## [0.5.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.5.0...v0.5.1) (2026-01-16)


### Chores

* update catalog content for 2026-01 ([#127](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/127)) ([#145](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/145)) ([af7a822](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/af7a8224dcbbb486ba6a5b3afeadb1ccc5eb8fd2))

## [0.5.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.4.1...v0.5.0) (2026-01-13)


### Features

* use temp login in scripts ([#142](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/142)) ([#143](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/143)) ([9859657](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/98596574fdfcf464aa2460f52067a7797ef20c79))

## [0.4.1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.4.0...v0.4.1) (2025-12-21)


### Chores

* update deploy scripts ([7d2587b](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7d2587b1803ac11571cc0511e9515b88f9333653))

## [0.4.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.3.0...v0.4.0) (2025-12-16)


### Features

* add chart view ([#81](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/81)) ([#83](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/83)) ([1b6c81e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1b6c81e69ef4dcf3c5f4defad09beaa6ce7c5407))
* added ncpi catalog data dictionary [#93](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/93) ([#97](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/97)) ([6c04474](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6c044749741a4569ab5a733833ece0fd9256ec70))
* added range filters [#87](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/87) ([#96](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/96)) ([7ca8678](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/7ca867894ebeb9f3f1ab1ac0093927b062ecdd34))


### Bug Fixes

* look only at current commit for version tag ([#77](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/77)) ([#78](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/78)) ([79b1973](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/79b1973a7e3874ca600813effedc238fcca790ab))


### Chores

* make march 2025 analytics report using upgraded package ([#68](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/68)) ([#74](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/74)) ([766ee9c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/766ee9c818a01ae839db764d433b6f73f88168e2))
* update catalog content ([#126](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/126)) ([#137](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/137)) ([2162e38](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/2162e38cfca6946e19915f6ed43abf00b3938c9c))
* update catalog content for 2025-04 ([#70](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/70)) ([#75](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/75)) ([3453795](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/34537955dcea08c033ab3cd39f0815244c3e9e6c))
* update catalog content for 2025-06 ([#90](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/90)) ([#91](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/91)) ([1de5fd0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/1de5fd0cadb6df3cca21008322f00aed8eb149f1))
* update catalog content for 2025-08 ([#103](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/103)) ([#106](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/106)) ([493f1ab](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/493f1ab6ea214612fe586d20f02f5c7456db7a0a))
* update catalog content for 2025-10 ([#111](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/111)) ([#124](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/124)) ([3612e43](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3612e43a3805e8738d68507672d85d1baa63d3d0))
* update catalog content for 2025-11 ([#123](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/123)) ([#134](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/134)) ([a9162c7](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a9162c7823be885aa31750858db16d8ee27431ff))
* update catalog content for september 2025 ([#110](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/110)) ([#112](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/112)) ([56bbe24](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/56bbe243b3fb717b449974d2fd06d9fdf361395c))
* update finable-ui to latest version v27.0.0 ([#80](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/80)) ([#82](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/82)) ([ee5235e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/ee5235e4b2a4533874eb231038033028511a52f9))
* update findable to 36.0.0 ([#92](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/92)) ([#95](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/95)) ([5237b71](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/5237b71c4f3b171fd966ee410bfd1d67c75f7692))
* update findable-ui to latest v42.0.1 ([#104](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/104)) ([#105](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/105)) ([9ba5e38](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9ba5e38afa981cfbf4adb0d281c995b9c13ccc3a))
* update findable-ui to latest version 38.1.1 ([#99](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/99)) ([#100](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/100)) ([4f67661](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/4f67661fcaed12794620d5b831fc6588ab07a209))
* update findable-ui to latest version 46.1.3 ([#135](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/135)) ([#136](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/136)) ([6c7e183](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/6c7e183e1a084e19381b12389f5d382a93757747))
* update findable-ui to latest version v28.0.0 ([#84](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/84)) ([#85](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/85)) ([f2b7def](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f2b7defcaacf1ba436a8ce1b3b08aebb8eaecf86))

## [0.3.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.2.0...v0.3.0) (2025-04-03)


### Features

* add duos id to study data ([#57](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/57)) ([#71](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/71)) ([60a9447](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/60a9447ab9d7b953315ba6a16dba2f8d3960ccce))
* request access via duos [#26](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/26) ([#73](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/73)) ([183b2e9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/183b2e96e111ee118ee8f1141b6b53e9057556dd))

## [0.2.0](https://github.com/NIH-NCPI/ncpi-dataset-catalog/compare/v0.1.0...v0.2.0) (2025-03-28)


### Features

* add feedback link ([#21](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/21)) ([#28](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/28)) ([a219945](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a219945a4279d2ef89f0712d117814de6991da54))
* added favicons ([#9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/9)) ([#16](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/16)) ([329c020](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/329c0203ecb0f7ce462355f720e8f6d24eefefc7))
* added socials [#64](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/64) ([#65](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/65)) ([878149e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/878149e4b4839db0d191c7761c4a504b01ca881a))
* Analytics reports for December & January ([#3](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/3)) ([#4](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/4)) ([#14](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/14)) ([67b61de](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/67b61deab8ec53b9a56dc7c5cbc8a66b92bc29b9))
* get anvil dbgap ids from azul api ([#24](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/24)) ([#52](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/52)) ([8dd734e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/8dd734e0d5908a0f0df268fa9f57531bb1a2c0bb))
* link back to anvil for each study ([#31](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/31)) ([#54](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/54)) ([b904f70](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b904f705bdcb7ff041588e57a749e16dcfde8cb4))
* update catalog content ([#23](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/23)) ([#53](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/53)) ([85e6489](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/85e6489a457526ca39ae22bdf94f6bea4513c9fd))


### Chores

* 5 refresh ncpi catalog content ([#15](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/15)) ([54489a5](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/54489a535ee031afd57f1ed7217ba4d07ce8ab0c))
* added feature issue template [#22](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/22) ([a2c008f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a2c008f38f6559f62ac668707d9f4277cf0e7494))
* refactored files/ folder ([#13](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/13)) ([#17](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/17)) ([430ccaf](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/430ccaf6d6d70af6cb9cc612a12c6a98e8e72620))
* remove release as after first commit from RP config ([#67](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/67)) ([9bcaaed](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/9bcaaedfbed696c676ff8807649f57807a79fe8a))
* update findable-ui to latest v22.0.0 ([#61](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/61)) ([#62](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/62)) ([c64e3cb](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/c64e3cbf90679a213f5be68e048a7aa2b2902d34))
* upgrade findable-ui package to the latest ([#56](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/56)) ([#58](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/58)) ([f9ee790](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f9ee790f5db76d63920dbb23f75737f51c750bb6))


### Continuous Integration

* update build scritps for new pacage.json ([#10](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/10)) ([#11](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/11)) ([f571b4c](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/f571b4c547ee630f99fb32af6dc2962c588ba0fd))

## 0.1.0 (2025-02-05)


### Features

* add browser urls to configs ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) ([b5ddc6f](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/b5ddc6f8cd26664312ba557c72d85b5abac964f9))


### Bug Fixes

* prettier formatting ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) ([a620c5e](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/a620c5ea2458c2b13ed41eeacc245cb37b7e7408))
* restore file needed for building catalog ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) ([10b357d](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/10b357d2853cefe6a79739fbbd05077199ec5002))


### Chores

* add `out` folder with gitkeep ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) ([8f487be](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/8f487bebcfc5290b584c9c1642868e67393c4dae))
* add content from `data-browser` stripped down to ncpi content ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) ([e689ba9](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/e689ba939b7a8717df72185feecfc4d69c1445d6))
* add content from data-browser stripped down to ncpi content ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) [#2](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/2) ([3c7d068](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/3c7d0683a1b4c7a49ab0d92080baa0ccbbe82c21))
* rename dev and build npm scripts ([#1](https://github.com/NIH-NCPI/ncpi-dataset-catalog/issues/1)) ([0449264](https://github.com/NIH-NCPI/ncpi-dataset-catalog/commit/04492647d61e039adc817c368366bdb7fd576fc1))
