## [4.0.2](https://github.com/routup/routup/compare/v4.0.1...v4.0.2) (2025-06-25)


### Bug Fixes

* **deps:** bump negotiator from 0.6.3 to 1.0.0 ([#700](https://github.com/routup/routup/issues/700)) ([84edd77](https://github.com/routup/routup/commit/84edd778b87d8baa9072319909385324f265e8a7))
* **deps:** bump the minorandpatch group with 3 updates ([#758](https://github.com/routup/routup/issues/758)) ([c0117b3](https://github.com/routup/routup/commit/c0117b34c81f3be26f5c60a5ce71e7e81b6ed4ed))

## [6.7.1](https://github.com/routup/routup/compare/v6.7.0...v6.7.1) (2026-12-30)


### Bug Fixes

* **deps-dev:** bump minimatch from 11.0.10 to 11.0.31 ([#1049](https://github.com/routup/routup/issues/1049)) ([26adaa7](https://github.com/routup/routup/commit/26adaa783f379754009a0e243b183986db1aca41))
* **deps:** bump codecov/codecov-action from 7.1.1 to 7.2.0 ([#1048](https://github.com/routup/routup/issues/1048)) ([e086cc2](https://github.com/routup/routup/commit/e086cc2385d01f5b7fa329bbbf0242d7380020d0))
* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#1039](https://github.com/routup/routup/issues/1039)) ([7b70fa7](https://github.com/routup/routup/commit/7b70fa71a9e8574fac6da66f0aefa624b02f30c7))
* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#1047](https://github.com/routup/routup/issues/1047)) ([f0d8d48](https://github.com/routup/routup/commit/f0d8d48abe37a1895991acceaaeeff30dc50102d))
* **deps:** bump the minorandpatch group with 3 updates ([#1042](https://github.com/routup/routup/issues/1042)) ([464cfd0](https://github.com/routup/routup/commit/464cfd0bcbfc3d501556444f6c8fab8f47b0477a))

## [6.7.0](https://github.com/routup/routup/compare/v6.6.0...v6.7.0) (2026-11-30)


### Features

* expose the pending error as event.error ([#1027](https://github.com/routup/routup/issues/1027)) ([cbea75f](https://github.com/routup/routup/commit/cbea75fce3e5555eeefeab9ca65d63aa1635a4ef))


### Bug Fixes

* treat an empty content-type on an unframed request as a body ([#1030](https://github.com/routup/routup/issues/1030)) ([7ca8c02](https://github.com/routup/routup/commit/7ca8c0271ec2c9af0cd3205ae3864b3136edc776))

## [6.6.0](https://github.com/routup/routup/compare/v6.5.1...v6.6.0) (2026-11-30)


### Features

* add hasRequestBody() and match media type patterns ([#1025](https://github.com/routup/routup/issues/1025)) ([dc964e3](https://github.com/routup/routup/commit/dc964e314b9bc718fcba94cbe5ed7a3ea38ca443))

## [6.5.1](https://github.com/routup/routup/compare/v6.5.0...v6.5.1) (2026-11-25)


### Bug Fixes

* **deps:** bump quick-lru from 7.3.0 to 8.0.0 in the majorprod group ([#1015](https://github.com/routup/routup/issues/1015)) ([04d0886](https://github.com/routup/routup/commit/04d08868ac15aecfa39946f55ac74182f6bb75bb))
* **deps:** bump the minorandpatch group with 4 updates ([#1016](https://github.com/routup/routup/issues/1016)) ([11ddf4c](https://github.com/routup/routup/commit/11ddf4cb391065137bee23e6c7225390d2db89c2))
* match content types and leading optional groups consistently ([#1020](https://github.com/routup/routup/issues/1020)) ([5c27e5d](https://github.com/routup/routup/commit/5c27e5d5c1c40a0464626eb43a720b649d64d54e))

## [6.5.0](https://github.com/routup/routup/compare/v6.4.0...v6.5.0) (2026-11-22)


### Features

* **docs:** redesign the landing page on the shared docs theme ([#1001](https://github.com/routup/routup/issues/1001)) ([8c2951e](https://github.com/routup/routup/commit/8c2951efc63c1c9f3d760ab10d9943b46756faf5))
* **request:** add assertRequestContentType ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* **response:** add sendRedirectBack for same-origin referer redirects ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* **response:** add Server-Timing helpers ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* **response:** stream iterables and async generators returned by handlers ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))


### Bug Fixes

* answer 304 and set an etag only for a 2xx GET or HEAD ([5844dc3](https://github.com/routup/routup/commit/5844dc35f7f2dbb364661256d79c268beb1efd14)), closes [#1004](https://github.com/routup/routup/issues/1004)
* keep an explicit content-type when sendFile or the disposition helpers get a file name ([b7fed29](https://github.com/routup/routup/commit/b7fed291984d7fde0b14f794dec9ef335977a73a)), closes [#1007](https://github.com/routup/routup/issues/1007)
* **router:** match static path segments case-sensitively in every router ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* **router:** match wildcards and trailing slashes in TrieRouter like LinearRouter ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* **router:** reject empty path segments in TrieRouter like LinearRouter ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* **router:** reject unsupported path syntax at registration on every router ([c993577](https://github.com/routup/routup/commit/c9935773c9a048be36cc9d7236aed1305e6660e6))
* stop createError storing its options bag as cause ([2b1e0c3](https://github.com/routup/routup/commit/2b1e0c34e4fe930f9e11f759a3e5a2969ff5d6b8)), closes [#1005](https://github.com/routup/routup/issues/1005)

## [6.4.0](https://github.com/routup/routup/compare/v6.3.0...v6.4.0) (2026-11-16)


### Features

* expose the dispatched route on the event ([#999](https://github.com/routup/routup/issues/999)) ([5ed64df](https://github.com/routup/routup/commit/5ed64dff48dcb8bbe6b1d8cd52de3648be218f96))

## [6.3.0](https://github.com/routup/routup/compare/v6.2.0...v6.3.0) (2026-11-12)


### Features

* **event:** rename AppEventCreateContext and add pipeline interfaces ([#998](https://github.com/routup/routup/issues/998)) ([8a72cd3](https://github.com/routup/routup/commit/8a72cd3570827c89a788a9a4183d3cce48077596))


### Bug Fixes

* **deps:** bump actions/checkout from 6 to 7 ([#933](https://github.com/routup/routup/issues/933)) ([141d7f9](https://github.com/routup/routup/commit/141d7f9f67f8f920301910477a31101ac3bef77f))
* return 304 from sendFile and deepen the dispatch modules ([#995](https://github.com/routup/routup/issues/995)) ([fa1a9a0](https://github.com/routup/routup/commit/fa1a9a02160d94477831ab971a21af74b7220c07))


### Performance Improvements

* build responses with srvx FastResponse and trim per-request work ([#993](https://github.com/routup/routup/issues/993)) ([2a718f8](https://github.com/routup/routup/commit/2a718f85e9b556fd81f5ad36428c93958c3ad5be))

## [6.2.0](https://github.com/routup/routup/compare/v6.1.1...v6.2.0) (2026-11-12)


### Features

* add comment support and spec-compliant line breaks to the event stream ([#992](https://github.com/routup/routup/issues/992)) ([708a821](https://github.com/routup/routup/commit/708a8210fe548f8d1c805a5e7ec2726ed4751816))


### Bug Fixes

* **deps:** bump codecov/codecov-action from 7.0.0 to 7.1.1 ([#970](https://github.com/routup/routup/issues/970)) ([5d3933c](https://github.com/routup/routup/commit/5d3933c89523d3ef236fba2b747915e658aadb7e))
* **deps:** bump tada5hi/monoship from 2.1.0 to 2.2.1 ([#991](https://github.com/routup/routup/issues/991)) ([b87ed8b](https://github.com/routup/routup/commit/b87ed8b2944a71edee86feb86f394e3ae75dd27e))
* **node:** make toNodeHandler assignable to http and http2 servers ([#990](https://github.com/routup/routup/issues/990)) ([1f41fa5](https://github.com/routup/routup/commit/1f41fa504f555656010a79305bfe382c3936e022))

## [6.1.1](https://github.com/routup/routup/compare/v6.1.0...v6.1.1) (2026-11-08)


### Bug Fixes

* **deps-dev:** bump @humanfs/node from 0.16.7 to 0.16.8 ([#960](https://github.com/routup/routup/issues/960)) ([3e49551](https://github.com/routup/routup/commit/3e4955132eb379887fa8bba2d76b840573b659c5))
* **deps-dev:** bump brace-expansion from 5.0.5 to 5.0.12 ([#971](https://github.com/routup/routup/issues/971)) ([0a1d8db](https://github.com/routup/routup/commit/0a1d8db47a97766863f7b8b72095a231ea077532))
* **deps:** bump @vue/server-renderer and vue ([#974](https://github.com/routup/routup/issues/974)) ([efa43db](https://github.com/routup/routup/commit/efa43dbdaa292fbcaab2454a006c243a16d75be1))
* **deps:** bump form-data from 4.0.5 to 4.0.6 ([#935](https://github.com/routup/routup/issues/935)) ([3a31085](https://github.com/routup/routup/commit/3a31085d48656df6e1d1bd8977d112725d99dd29))
* **deps:** bump js-yaml from 4.1.1 to 4.3.2 ([#965](https://github.com/routup/routup/issues/965)) ([0e6cef3](https://github.com/routup/routup/commit/0e6cef3a2de76da66f753b588f696d7d70c72cdc))
* **deps:** bump postcss-selector-parser from 7.1.4 to 7.1.6 ([#973](https://github.com/routup/routup/issues/973)) ([b14f24d](https://github.com/routup/routup/commit/b14f24d0e5d97caa945ba175789cd02971450b9a))
* **deps:** bump tada5hi/monoship from 2 to 2.1.0 ([#949](https://github.com/routup/routup/issues/949)) ([710a13c](https://github.com/routup/routup/commit/710a13cae610a641389bdebb7e3ddc3f436f86a3))
* honor suffix ranges and ignore unsupported range forms in sendFile ([#985](https://github.com/routup/routup/issues/985)) ([cb37144](https://github.com/routup/routup/commit/cb371442952722ed0ca63bd61ea96f5556def96b))

## [6.1.0](https://github.com/routup/routup/compare/v6.0.0...v6.1.0) (2026-07-28)


### Features

* **response:** expose createContentDisposition / parseContentDisposition ([#922](https://github.com/routup/routup/issues/922)) ([82a154c](https://github.com/routup/routup/commit/82a154c4d253d90967db00a9e55a78d4030cf5b4))


### Bug Fixes

* **app:** stop re-walking consumed match suffixes in runMatches ([#947](https://github.com/routup/routup/issues/947)) ([2f5f632](https://github.com/routup/routup/commit/2f5f6323e2046432d78f71def5b4c09dcc956b4f))
* **deps:** bump actions/setup-node from 6 to 7 ([#938](https://github.com/routup/routup/issues/938)) ([7f76704](https://github.com/routup/routup/commit/7f76704df62cdae926c3aae74ef192159e581499))
* **deps:** bump codecov/codecov-action from 6.0.1 to 7.0.0 ([#930](https://github.com/routup/routup/issues/930)) ([6b4c72f](https://github.com/routup/routup/commit/6b4c72f65d1a4c791286fcf2c19674759fc8eff2))
* **deps:** bump the minorandpatch group across 1 directory with 10 updates ([#929](https://github.com/routup/routup/issues/929)) ([f2babb6](https://github.com/routup/routup/commit/f2babb6194b875759ad7c9d01a3cfb07f07a72de))
* **deps:** bump the minorandpatch group across 1 directory with 6 updates ([#945](https://github.com/routup/routup/issues/945)) ([622d813](https://github.com/routup/routup/commit/622d8133073d0aad015ff346b18396fd29561ed1))
* **deps:** bump the minorandpatch group across 1 directory with 9 updates ([#939](https://github.com/routup/routup/issues/939)) ([c8b1202](https://github.com/routup/routup/commit/c8b1202aea2a57d1f9a14ba11810685b214c2e16))

## [6.0.0](https://github.com/routup/routup/compare/v5.2.0...v6.0.0) (2026-05-20)


### ⚠ BREAKING CHANGES

* **response:** `sendCreated` and `sendAccepted` are removed. Replace `return sendCreated(event, data)` with `event.response.status = 201; return data;` and `return sendAccepted(event, data)` with `event.response.status = 202; return data;`. See migration-v6.
* **app:** promote plugin surface to IApp; drop dead error class ([#916](https://github.com/routup/routup/issues/916))
* **plugin:** silent-skip install model; add singleton and singletonByPath flags ([#915](https://github.com/routup/routup/issues/915))
* drop clone() from App, IRouter, ICache ([#914](https://github.com/routup/routup/issues/914))
* **app:** app.on() / app.off() / HookName are removed. HandlerOptions.onBefore / onAfter / onError are removed. AppContext no longer accepts a `hooks` field. RouteEntry / AppRouteEntry / HandlerRouteEntry / RouteEntryType are removed (App now stores Route<Handler> directly). Sub-apps mounted with use() are snapshot into the parent at mount time; late additions on the child do not propagate.
* tighten `event.method` and `event.params` typing ([#909](https://github.com/routup/routup/issues/909))
* **router:** drop optional `routes` from the IRouter contract ([#907](https://github.com/routup/routup/issues/907))
* **trie:** feature-complete trie — method bucketing + native parser, drop path-to-regexp from hot path ([#905](https://github.com/routup/routup/issues/905))
* **app:** track routes on App, add setRouter, narrow IRouter contract
* resolve App options at mount time, drop appPath ([#904](https://github.com/routup/routup/issues/904))
* MemoizedRouter has been removed. Migrate by dropping the wrapper and (optionally) configuring the new cache option on your router:
* 

### Features

* **app:** flatten sub-apps on use(), drop hooks ([#912](https://github.com/routup/routup/issues/912)) ([1d151cb](https://github.com/routup/routup/commit/1d151cba53557e679c80bc74a82a3e649adb640b))
* **app:** track routes on App, add setRouter, narrow IRouter contract ([eeac090](https://github.com/routup/routup/commit/eeac090c6a96cfa11c7b7a31ae594609e54d082a))
* per-router pluggable ICache (replaces MemoizedRouter) ([#902](https://github.com/routup/routup/issues/902)) ([79d4d8b](https://github.com/routup/routup/commit/79d4d8ba29298ed5ea60c30239cc0a9fd4bc454a))
* **plugin:** silent-skip install model; add singleton and singletonByPath flags ([#915](https://github.com/routup/routup/issues/915)) ([efe39cd](https://github.com/routup/routup/commit/efe39cd73389b93abcca59ec00b53d9fe1f206e9))
* resolve App options at mount time, drop appPath ([#904](https://github.com/routup/routup/issues/904)) ([8bd5189](https://github.com/routup/routup/commit/8bd51898184059b3be22b59ec52766648dc627fc))
* **router:** add SmartRouter — auto-selects Linear vs Trie at first lookup ([#908](https://github.com/routup/routup/issues/908)) ([425e15b](https://github.com/routup/routup/commit/425e15b7319e0e3dadabd5ff67eae62992845ece))
* **trie:** feature-complete trie — method bucketing + native parser, drop path-to-regexp from hot path ([#905](https://github.com/routup/routup/issues/905)) ([b001a85](https://github.com/routup/routup/commit/b001a85867934d7acc5a9036e1eb33d0966f7513))
* v6 — App rename, pluggable router family, generic IRouter&lt;T&gt; ([#898](https://github.com/routup/routup/issues/898)) ([285aa70](https://github.com/routup/routup/commit/285aa70facc0b558d3a16ad58172d26817c2767c))


### Bug Fixes

* **bench:** update server.mjs to v6 App constructor shape ([#910](https://github.com/routup/routup/issues/910)) ([88c51d3](https://github.com/routup/routup/commit/88c51d3cc730ba94fc0da2bb440b08375edd0769))
* **deps:** bump codecov/codecov-action from 5.4.3 to 6.0.1 ([#918](https://github.com/routup/routup/issues/918)) ([8abd1fa](https://github.com/routup/routup/commit/8abd1faff57f6b89633cd3d1710d799b11eca619))
* **deps:** bump the minorandpatch group across 1 directory with 3 updates ([#906](https://github.com/routup/routup/issues/906)) ([b9d017b](https://github.com/routup/routup/commit/b9d017b4a39529151e61cc57407557a66bf1c373))
* remove unused object helpers ([f3e9585](https://github.com/routup/routup/commit/f3e9585d337c5f6199f3fc8c265be507979ba3ef))


### Performance Improvements

* **dispatch:** reorder toResponse, reuse pipeline context, fast-skip… ([#911](https://github.com/routup/routup/issues/911)) ([1c6471c](https://github.com/routup/routup/commit/1c6471cc11ee97cb2fefef587944a62582a5f492))


### Code Refactoring

* **app:** promote plugin surface to IApp; drop dead error class ([#916](https://github.com/routup/routup/issues/916)) ([efd3754](https://github.com/routup/routup/commit/efd3754cf40bf44e632e87426ae90d352e8205c2))
* drop clone() from App, IRouter, ICache ([#914](https://github.com/routup/routup/issues/914)) ([cd873e0](https://github.com/routup/routup/commit/cd873e06a8828b39bb30d0560fc1f9dad04c26d6))
* **response:** drop sendCreated / sendAccepted helpers ([b7ab571](https://github.com/routup/routup/commit/b7ab571d83a5222b3b186ce662635621172daa40))
* **router:** drop optional `routes` from the IRouter contract ([#907](https://github.com/routup/routup/issues/907)) ([5e144ba](https://github.com/routup/routup/commit/5e144baeafa93ed97b19ef2dba788de168753627))
* tighten `event.method` and `event.params` typing ([#909](https://github.com/routup/routup/issues/909)) ([c90d8a8](https://github.com/routup/routup/commit/c90d8a8f8d7bf8d3a66c0e07f13c3739d5292352))

## [5.2.0](https://github.com/routup/routup/compare/v5.1.1...v5.2.0) (2026-05-12)


### Features

* **router:** add Router.clone() for re-mounting under multiple paths ([#896](https://github.com/routup/routup/issues/896)) ([62a8416](https://github.com/routup/routup/commit/62a84161f14cd17e93c3524076c5e4cd7eb135cd))

## [5.1.1](https://github.com/routup/routup/compare/v5.1.0...v5.1.1) (2026-05-11)


### Bug Fixes

* adopt ebec markInstanceof/hasInstanceof for class markers ([#890](https://github.com/routup/routup/issues/890)) ([e990b13](https://github.com/routup/routup/commit/e990b134c4cda7b6014d80a2fe982313173f33b4))
* **deps:** bump the minorandpatch group across 1 directory with 4 updates ([#888](https://github.com/routup/routup/issues/888)) ([b15155a](https://github.com/routup/routup/commit/b15155a9346ab2c86a1fedc16a783ea19af9d0c3))

## [5.1.0](https://github.com/routup/routup/compare/v5.0.1...v5.1.0) (2026-05-08)


### Features

* align Content-Disposition with RFC 6266 and add inline support ([#885](https://github.com/routup/routup/issues/885)) ([52fae4d](https://github.com/routup/routup/commit/52fae4d6eba23be96b4094d09ea454f753e59216))
* **response:** allow SendFileOptions.stats as a direct value ([286dacc](https://github.com/routup/routup/commit/286dacc5f47d1d450e7bb489aaafaaa20d874d1d))

## [5.0.1](https://github.com/routup/routup/compare/v5.0.0...v5.0.1) (2026-05-05)


### Bug Fixes

* **handler:** advance pipeline when node middleware calls next() without ending the response ([17ed270](https://github.com/routup/routup/commit/17ed2707141ec3229e4ca244ffd2c9e6556bcf6a)), closes [#881](https://github.com/routup/routup/issues/881)

## [5.0.0](https://github.com/routup/routup/compare/v4.1.0...v5.0.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* **plugin:** Plugins no longer declare dependencies. The fields `Plugin.dependencies` and `PluginDependency` are removed, along with `PluginDependencyError`, `satisfiesVersion`, and the entire `src/plugin/semver.ts` utility. `hasPlugin` and `getPluginVersion` now look up only the calling router (no parent traversal, no descent).
* CJS consumers must switch to ESM imports
* node req/res to web api

### Features

* add request timeout (globally and per handler) ([#852](https://github.com/routup/routup/issues/852)) ([a0a6727](https://github.com/routup/routup/commit/a0a672733c42f5812232d74452fd82adeffffc53))
* **docs:** add plugin authoring guide ([8c1a250](https://github.com/routup/routup/commit/8c1a25081a58e3caee0b6ebb249fb9b0622f330e))
* **docs:** link to plugins.routup.dev from the top nav ([43be339](https://github.com/routup/routup/commit/43be33935340fab2d7e78d6bd32205a43f0e5181))
* **docs:** rebuild landing page on marketing-hero pattern ([fc8d6a8](https://github.com/routup/routup/commit/fc8d6a830dc9727d2c2e09d49d0f0d2fb64f90a3))
* **handler:** abort signal on per-handler timeout for cooperative cancellation ([#856](https://github.com/routup/routup/issues/856)) ([59b55ca](https://github.com/routup/routup/commit/59b55ca16f0cf16fda31249b7c4954be9306683a))
* **handler:** redefine undefined-return contract ([#873](https://github.com/routup/routup/issues/873)) ([bf62a35](https://github.com/routup/routup/commit/bf62a35b1aa3eb3413d7b0cb089162430d922aab))
* **hook:** add optional priority parameter to hook listeners ([#851](https://github.com/routup/routup/issues/851)) ([8260e64](https://github.com/routup/routup/commit/8260e64a0f808d54124a07ae614ed0b75df71022))
* **plugin:** add plugin dependency validation at install time ([#862](https://github.com/routup/routup/issues/862)) ([d8b405b](https://github.com/routup/routup/commit/d8b405b963b06a594ec0d9df333be792b1aff035))
* **plugin:** add plugin error class hierarchy ([#859](https://github.com/routup/routup/issues/859)) ([e9b3ec2](https://github.com/routup/routup/commit/e9b3ec2224a963c91e5e2d1b35c4f4ffabe2f422))
* remove readBody helper ([853ecbb](https://github.com/routup/routup/commit/853ecbba94ad81939490a20836baf4d036291f26))
* rewrite framework for runtime-agnostic dispatch ([#832](https://github.com/routup/routup/issues/832)) ([9741aa0](https://github.com/routup/routup/commit/9741aa0203cf22f63b87f447827fbec7e6a4d40a))


### Bug Fixes

* address security vulnerabilities across request/response helpers ([#827](https://github.com/routup/routup/issues/827)) ([fb157d3](https://github.com/routup/routup/commit/fb157d37940d2d62ef73afb1798811c39c85f9dc))
* **deps:** bump the minorandpatch group with 5 updates ([#847](https://github.com/routup/routup/issues/847)) ([a96beeb](https://github.com/routup/routup/commit/a96beeb3ace4925054a797a411a0fa7d5232b246))
* **hook:** prevent hook errors from overwriting original event error ([d1e289b](https://github.com/routup/routup/commit/d1e289bc1f71fee2d2f34a09dd9faef4870829e4))
* **plugin:** expose wrapper-bundled plugins to dependency checks ([#875](https://github.com/routup/routup/issues/875)) ([91f6199](https://github.com/routup/routup/commit/91f6199ec478ffea7858314a7cbd6255036ca854))
* **plugin:** tighten semver and registry semantics ([#872](https://github.com/routup/routup/issues/872)) ([97adf41](https://github.com/routup/routup/commit/97adf4194128df70813bf3ec83b0d556318aea96))
* **request:** restore proxy chain walk in getRequestIP ([#842](https://github.com/routup/routup/issues/842)) ([8604ef6](https://github.com/routup/routup/commit/8604ef61fbbb0cc6921a56062d224f0870cd9abf))
* **response:** handle JSON serialization failure in toResponse ([#849](https://github.com/routup/routup/issues/849)) ([ff52286](https://github.com/routup/routup/commit/ff522861440d5dff0a81c122b09244404262efd0))
* **router:** restore routing state when a child entry yields no response ([274fa34](https://github.com/routup/routup/commit/274fa346fa4a57b6157facc339f49d2b83f2c4d0))
* **router:** use standard HTTP status text instead of arbitrary statu… ([#858](https://github.com/routup/routup/issues/858)) ([635ea2a](https://github.com/routup/routup/commit/635ea2a6b7ff38ef5532c86c28b5e749b05352ee))
* safe url parse in useRequestPath ([4b9ae29](https://github.com/routup/routup/commit/4b9ae293aa5aec369219553a728773eda29bcd5b))


### Build System

* drop CJS output and make package ESM-only ([6a7d296](https://github.com/routup/routup/commit/6a7d2964f7691cbed711cad3c9daba8d15f2a34a))

## [4.1.0](https://github.com/routup/routup/compare/v4.0.2...v4.1.0) (2026-01-30)


### ⚠ BREAKING CHANGES

* remove support for regex as path input
* removed request helper fns
* handler must be defined with helper fn
* interface names changed
* dispatch is now async
* listen method removed
* send, etag fn api changed
* Public API changed

### Features

* add define (error-) handler helpers for intellisense ([2318115](https://github.com/routup/routup/commit/2318115c18955dea7e890344555dc43208200555))
* add send-format helper + test suite ([2a7b0d5](https://github.com/routup/routup/commit/2a7b0d59e16bb3f867617bc54360a349b7526013))
* add swagger generator for api endpoints ([c8ff8a7](https://github.com/routup/routup/commit/c8ff8a78c4e0e8b6399db567ce8b882bac2c1e83))
* allways create new router instance on plugin installation ([e77022f](https://github.com/routup/routup/commit/e77022f55992f79fd6aa639d424443db0bbcedee))
* argument overloading for http method handler registration ([72393c4](https://github.com/routup/routup/commit/72393c4b5cac92e0cda7900b3803101e92b91a62))
* better error handling for no matching route and unhandled error ([252b178](https://github.com/routup/routup/commit/252b17839c0da8f7f15a202ae2ac693ceec0f63f))
* bump path-to-regexp to v7.x ([9a82dc8](https://github.com/routup/routup/commit/9a82dc8975d3227e47f91c676769f616f65dd7be))
* cache request path + extended header constants ([78e039c](https://github.com/routup/routup/commit/78e039c685e12ce64ada04324ac177b649ef3cde))
* changed send-file options api ([8a6c328](https://github.com/routup/routup/commit/8a6c32816b9f6e1a6a6a1ee62f3af5b1d82394bf))
* context (error-) handler style ([72af754](https://github.com/routup/routup/commit/72af754000eb1987229d721626bad1bcf20d0e56))
* contextualize hook listeners ([7c3a7ce](https://github.com/routup/routup/commit/7c3a7ceae05372d8023bccb6495569466bc976d6))
* dispatch pipeline ([#420](https://github.com/routup/routup/issues/420)) ([321b811](https://github.com/routup/routup/commit/321b81169476781c97c1ea64082bb5d34e3d57cb))
* dispatcher event attribute to call next router/handler ([0a1efa7](https://github.com/routup/routup/commit/0a1efa71113217c5ffe6bbd9e97f4449379051a5))
* do not expose utils ([acd451c](https://github.com/routup/routup/commit/acd451c18c5220abbd8491ca0efffa389ed389a3))
* dynamic getter/setter for event dispatched property ([34f0750](https://github.com/routup/routup/commit/34f0750fcd4a8baebf4b7d9adc323be0e1119b7b))
* gone utility helper ([dc4f83b](https://github.com/routup/routup/commit/dc4f83bed20a8a18003e5d4714b47d2a97e56ec5))
* helpers to send web-{blob,response} ([2014da4](https://github.com/routup/routup/commit/2014da43281f251f988c077e74d70d5fa1016669))
* hook system ([#411](https://github.com/routup/routup/issues/411)) ([137b2fa](https://github.com/routup/routup/commit/137b2faea9c20637015726c8044500255d424333))
* implemented plugin system ([808dd72](https://github.com/routup/routup/commit/808dd727fb6102dc22ae18f62daab4d5633d0111))
* implicit and explicit handler definition variant ([02caec8](https://github.com/routup/routup/commit/02caec8992f204667a512db5e5cc5b6fdaa57b52))
* include stream, web- & web-response detection in send helper ([f59977e](https://github.com/routup/routup/commit/f59977e6849e6e913f308099966d03e9bd351d5c))
* initial server-sent events implementation ([67c45c3](https://github.com/routup/routup/commit/67c45c39b8b99d2c3e90c3922f21670e7ee25d96))
* make dispatch call stack async ([21b3388](https://github.com/routup/routup/commit/21b338838baa6040e3014e7b6810c5bb8fc403d1))
* merge core & routup package ([45c32fb](https://github.com/routup/routup/commit/45c32fb839cd345b6c79fe3b33a424ffd4eee830))
* merge dispatcher-event & dispatcher-meta ([ad0afab](https://github.com/routup/routup/commit/ad0afabc729e186c3c7f062c6431c8bb1e41448d))
* method name enum to uppercase & add method property to dispatcher event ([709666e](https://github.com/routup/routup/commit/709666eaea6a0b7f4c5731a969905683c857583f))
* minor internal api changes ([83b46e5](https://github.com/routup/routup/commit/83b46e5f2d09bf58ced2e9e8dc9a8637106746b7))
* polyfill for node path basename & extname ([f3c4af7](https://github.com/routup/routup/commit/f3c4af73a38f0f95004c9291a82d5aa84c5914c0))
* prefix node module imports + replaced smob is-object with local implementation ([70a1a21](https://github.com/routup/routup/commit/70a1a219737fa26224e5494cf74d548712362ea4))
* **rate-limit-redis:** initial release ([5442233](https://github.com/routup/routup/commit/5442233bfe9ff40419a0b281b934549bb6cc945d))
* recognize handlers by type property in addition to the number of fn arguments ([86dcc18](https://github.com/routup/routup/commit/86dcc18a153c2200dbe012debab6cab45a6e570b))
* refactor configuration handling ([63a4101](https://github.com/routup/routup/commit/63a41012b4b89d6d09e119280e4e73bcf33ad085))
* refactor dispatching requests; stack cb- to iteration-style ([7e97e8a](https://github.com/routup/routup/commit/7e97e8a0a16065336bc162efec075aa0878846c8))
* remove body-, cookie- & query-helper ([bcc0347](https://github.com/routup/routup/commit/bcc0347045bf2997c1c1fff02f5cba09cda25fed))
* remove dependence to createServer fn from node:http ([f0b45de](https://github.com/routup/routup/commit/f0b45de9f0bb1091f041260b8a6d95d8a776d761))
* remove env property from options ([7cff979](https://github.com/routup/routup/commit/7cff9799aefaf0fe9ea320e2ee95d6b6b0830b00))
* remove explicit URL import from node:url ([feb3d46](https://github.com/routup/routup/commit/feb3d46667537b894bb5f10f6447f8f3b763d323))
* remove implicit handler recognition ([8d623f1](https://github.com/routup/routup/commit/8d623f1acc855c1a6288abaa20314b6eb68f04f8))
* remove route interface between router and layer ([b149002](https://github.com/routup/routup/commit/b1490027a8d59bb5a7ab7faa6180024d4ecaef9f))
* renamed dispatcher event properties: req -&gt; request, res -> response ([36a2401](https://github.com/routup/routup/commit/36a2401bc9dfee2d3d10d9d3a1821fd173282627))
* replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/routup/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))
* return handler instance on define handler usage ([84dfdd1](https://github.com/routup/routup/commit/84dfdd133ac09e0513778eda3edbfbcfceb29920))
* revert interface renaming + enhanced project structure ([bbab2bc](https://github.com/routup/routup/commit/bbab2bcb9d3e2cf2a29143d19c2650fdd38895bc))
* rewrite to be runtime agnostic ([7680f6a](https://github.com/routup/routup/commit/7680f6a9ed0e6af8ccdda202522a0bc86ed05fff))
* serve swagger ui template on paths with no trail slash ([da780dd](https://github.com/routup/routup/commit/da780dd4b424a2a11311fa04dfe1d3e4cdb8abc8))
* sse emit close & error event ([cb4fdfe](https://github.com/routup/routup/commit/cb4fdfee673d99c8f097e7fcf7383c392de224ef))
* **swagger:** remove resolve-package-path dependency ([d3df1b7](https://github.com/routup/routup/commit/d3df1b77b3d7edd367bdaf7c1efedff02fb782ab))
* use async webcrypto api for etag generation ([eb805d5](https://github.com/routup/routup/commit/eb805d5e5f53cb6cb098c19a9b31c5fcbde79404))
* use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/routup/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))
* utility to set/get property of req/res ([c070a80](https://github.com/routup/routup/commit/c070a808a770abb11d1ddd0b9558032e19307219))
* wrap any error like object & extract error information ([#377](https://github.com/routup/routup/issues/377)) ([59f2a72](https://github.com/routup/routup/commit/59f2a72e7c4e9ffbd7031fdab613d08da2ede1a4))


### Bug Fixes

* add additional type exports of trapi/swagger ([21e2973](https://github.com/routup/routup/commit/21e2973a27ab8cbb203f65b0f202d5a4e280a2bf))
* add missing export for mixed decorators ([a944a56](https://github.com/routup/routup/commit/a944a564dc4894f213ad6a510bbd514935bbcfd4))
* building decorator method arguments ([e1d7139](https://github.com/routup/routup/commit/e1d7139e0fd5d89ed7535d067681e118bc3e7a68))
* bump smob version to v1.4.x ([d42c7e9](https://github.com/routup/routup/commit/d42c7e97f3f1feeb3988b655bc3ad06531d9ad21))
* call handler execution + send-file api ([91bd7dc](https://github.com/routup/routup/commit/91bd7dc68a96bdab6410b268dfd8133dbb84c426))
* change dependency from core to routup package ([b3f203a](https://github.com/routup/routup/commit/b3f203ac1a07190db6913620e620d8b930681e74))
* check dispatched status after hook execution ([1be1d9e](https://github.com/routup/routup/commit/1be1d9eb3ee13197231c6ee9aad0dc6b6c910bf8))
* cleanup cookie and query handler + extended test suites ([1e46be9](https://github.com/routup/routup/commit/1e46be9ff907a1741e80e7135b5f00a984b410a2))
* cleanup router, route & layer ([78aa73d](https://github.com/routup/routup/commit/78aa73d0e2661ab43abe7d52adc01dfd6f7c220f))
* **core:** updated mime dependency ([591252b](https://github.com/routup/routup/commit/591252b369491d1cbfbef6b39fabdf8a271e170b))
* decorator parameter generation (return argument) ([71eb522](https://github.com/routup/routup/commit/71eb52285a642ff69d4bfa7afb703d11c0071418))
* default export for output build ([7f9afbf](https://github.com/routup/routup/commit/7f9afbf6bf1266aeb90cffc2527d20b8a154b580))
* **deps:** buffer library for agnostic runtime ([e9b3843](https://github.com/routup/routup/commit/e9b3843a929d6b294f3ad9917ba008d15a15d6f0))
* **deps:** bump @ebec/http from 0.1.0 to 0.2.2 ([#115](https://github.com/routup/routup/issues/115)) ([d4bf39d](https://github.com/routup/routup/commit/d4bf39db27f0d50a8c79c7856d993554ea94722f))
* **deps:** bump @ebec/http from 0.2.2 to 1.0.0 ([#197](https://github.com/routup/routup/issues/197)) ([5ec751c](https://github.com/routup/routup/commit/5ec751c9a2db6b02cc6396d6794d38c5b5e51445))
* **deps:** bump @ebec/http from 1.0.0 to 1.1.0 ([#272](https://github.com/routup/routup/issues/272)) ([2157d4b](https://github.com/routup/routup/commit/2157d4baab579aa0801387458d4ad9bec148755a))
* **deps:** bump @ebec/http from 2.2.1 to 2.2.2 ([#402](https://github.com/routup/routup/issues/402)) ([737be95](https://github.com/routup/routup/commit/737be95464ed9380ad6e95531cd3ba70a5b73bc2))
* **deps:** bump @ebec/http to v2.3.0 & check for inherited properties ([e8495f0](https://github.com/routup/routup/commit/e8495f0b9494117dcb1fc3700eb129802b16ea05))
* **deps:** bump @trapi/swagger from 1.0.0-alpha.10 to 1.0.0-alpha.12 ([#194](https://github.com/routup/routup/issues/194)) ([7797c00](https://github.com/routup/routup/commit/7797c00ed396ce7932bbff652e6b4f434d35c90d))
* **deps:** bump body-parser from 1.20.1 to 1.20.2 ([#158](https://github.com/routup/routup/issues/158)) ([c23a434](https://github.com/routup/routup/commit/c23a434e75b6cf23ac94b80f05a41569f759ba65))
* **deps:** bump continu from 1.0.5 to 1.3.1 ([#215](https://github.com/routup/routup/issues/215)) ([20e77df](https://github.com/routup/routup/commit/20e77df7ce2c9bdb4645195aa29724ec667f4628))
* **deps:** bump continu from 1.3.1 to 1.3.2 ([#302](https://github.com/routup/routup/issues/302)) ([85eec1f](https://github.com/routup/routup/commit/85eec1f350f616768ae484b6f28c6ba7315a7af1))
* **deps:** bump cookie-es from 0.5.0 to 1.0.0 ([#239](https://github.com/routup/routup/issues/239)) ([c5e7923](https://github.com/routup/routup/commit/c5e7923dab5d9d31f1a7d278d3708e8a5d2d5bcb))
* **deps:** bump cookiejar from 2.1.3 to 2.1.4 ([#98](https://github.com/routup/routup/issues/98)) ([24d9b19](https://github.com/routup/routup/commit/24d9b198211c824d6237178e2deeeaa1e0040e0b))
* **deps:** bump http-cache-semantics from 4.1.0 to 4.1.1 ([#122](https://github.com/routup/routup/issues/122)) ([2faeb37](https://github.com/routup/routup/commit/2faeb3799b220e559a23d8254d1914e67d544dad))
* **deps:** bump mime-explorer from 1.0.0 to 1.1.0 ([#461](https://github.com/routup/routup/issues/461)) ([d9c3ab9](https://github.com/routup/routup/commit/d9c3ab9f957fee45dfbf554b8a53e615d7986fcb))
* **deps:** bump negotiator from 0.6.3 to 1.0.0 ([#700](https://github.com/routup/routup/issues/700)) ([84edd77](https://github.com/routup/routup/commit/84edd778b87d8baa9072319909385324f265e8a7))
* **deps:** bump path-to-regexp from 7.0.0 to 7.1.0 ([#625](https://github.com/routup/routup/issues/625)) ([23fcd28](https://github.com/routup/routup/commit/23fcd2840ea3ebfada8f1222195405718169810a))
* **deps:** bump path-to-regexp to v8.x ([87048a1](https://github.com/routup/routup/commit/87048a16fa149a060f8382286b646a1f0fb49c29))
* **deps:** bump peer-dependencies ([f353d3e](https://github.com/routup/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))
* **deps:** bump qs from 6.11.0 to 6.11.1 ([#177](https://github.com/routup/routup/issues/177)) ([778a74b](https://github.com/routup/routup/commit/778a74bf46b01e2d981e8a7c3cae3c45c6e4427d))
* **deps:** bump readable-stream from 4.4.2 to 4.5.2 ([#482](https://github.com/routup/routup/issues/482)) ([5dab8f3](https://github.com/routup/routup/commit/5dab8f391bf3fe0d8b894344790455deae1db3fe))
* **deps:** bump smob from 0.0.7 to 0.1.0 ([#120](https://github.com/routup/routup/issues/120)) ([5a83923](https://github.com/routup/routup/commit/5a839236ac72232cf1bf0ba693f8d193830876e4))
* **deps:** bump smob from 0.1.0 to 1.0.0 ([#198](https://github.com/routup/routup/issues/198)) ([9a5ca76](https://github.com/routup/routup/commit/9a5ca760e917ebd94a6e5025b0fc9edb635346c5))
* **deps:** bump smob from 1.4.0 to 1.4.1 ([#382](https://github.com/routup/routup/issues/382)) ([c3a19eb](https://github.com/routup/routup/commit/c3a19ebebe52626a4dc6b5c9df1d4983a0876eed))
* **deps:** bump smob from 1.4.1 to 1.5.0 ([#538](https://github.com/routup/routup/issues/538)) ([53bb4ae](https://github.com/routup/routup/commit/53bb4aedb470c28c0f3c9d126334d9fbbbaf7011))
* **deps:** bump swagger-ui-dist from 4.15.5 to 4.18.1 ([#176](https://github.com/routup/routup/issues/176)) ([d4c5423](https://github.com/routup/routup/commit/d4c54230fbe469387fde8b0a5685bb31523975c0))
* **deps:** bump swagger-ui-dist from 4.18.1 to 4.18.2 ([#222](https://github.com/routup/routup/issues/222)) ([ef6fd34](https://github.com/routup/routup/commit/ef6fd34aef5ff077565a25942b09bcf284b323ad))
* **deps:** bump swagger-ui-dist from 4.18.2 to 4.18.3 ([#249](https://github.com/routup/routup/issues/249)) ([82e4d06](https://github.com/routup/routup/commit/82e4d0630d468bc20a52a778e94b636d70d4c71e))
* **deps:** bump the minorandpatch group across 1 directory with 14 updates ([#795](https://github.com/routup/routup/issues/795)) ([252a852](https://github.com/routup/routup/commit/252a852212715b0563461ccf8e0ade446f3361c1))
* **deps:** bump the minorandpatch group with 3 updates ([#758](https://github.com/routup/routup/issues/758)) ([c0117b3](https://github.com/routup/routup/commit/c0117b34c81f3be26f5c60a5ce71e7e81b6ed4ed))
* **deps:** bump vitepress from 1.0.0-alpha.36 to 1.0.0-alpha.38 ([945cc76](https://github.com/routup/routup/commit/945cc7666f1d67e45761723be1b08208abac9fb6))
* **deps:** bump vitepress from 1.0.0-alpha.38 to 1.0.0-alpha.40 ([#96](https://github.com/routup/routup/issues/96)) ([aeeef16](https://github.com/routup/routup/commit/aeeef16dea3dfbaea3822355a1db625e8635ffa1))
* **deps:** bump vitepress from 1.0.0-alpha.40 to 1.0.0-alpha.44 ([#116](https://github.com/routup/routup/issues/116)) ([fc2f07c](https://github.com/routup/routup/commit/fc2f07ced8958f554eb781640b99a4cdc392c44e))
* **deps:** bump vitepress from 1.0.0-alpha.44 to 1.0.0-alpha.45 ([#119](https://github.com/routup/routup/issues/119)) ([305a9b1](https://github.com/routup/routup/commit/305a9b1beb01acad833bc5dce2a22f9a222bd2e1))
* **deps:** bump vitepress from 1.0.0-alpha.45 to 1.0.0-alpha.46 ([#139](https://github.com/routup/routup/issues/139)) ([26eb833](https://github.com/routup/routup/commit/26eb833709eef699643751912edd759da29f13ef))
* **deps:** bump vitepress from 1.0.0-alpha.46 to 1.0.0-alpha.51 ([#171](https://github.com/routup/routup/issues/171)) ([8b70827](https://github.com/routup/routup/commit/8b708275bd046e7f53888a9e0eb4f5b9b1c8e801))
* **deps:** bump vitepress from 1.0.0-alpha.51 to 1.0.0-alpha.54 ([#180](https://github.com/routup/routup/issues/180)) ([a5ef4a8](https://github.com/routup/routup/commit/a5ef4a8634bebddbd1de5e43732c8c8ff7fa4c2a))
* **deps:** bump vitepress from 1.0.0-alpha.54 to 1.0.0-alpha.60 ([#187](https://github.com/routup/routup/issues/187)) ([0cb2c8a](https://github.com/routup/routup/commit/0cb2c8a2e94bc4aebe599080ed7ea99a0137cde2))
* **deps:** bump vitepress from 1.0.0-alpha.60 to 1.0.0-alpha.64 ([#209](https://github.com/routup/routup/issues/209)) ([d17f55a](https://github.com/routup/routup/commit/d17f55a7462a83d51cf29e65965d5d6817f619fa))
* **deps:** bump vitepress from 1.0.0-alpha.64 to 1.0.0-alpha.72 ([#218](https://github.com/routup/routup/issues/218)) ([0338672](https://github.com/routup/routup/commit/0338672083c81e461a430eb8e9b35c7b9932ca96))
* **deps:** bump vitepress from 1.0.0-alpha.72 to 1.0.0-alpha.75 ([#250](https://github.com/routup/routup/issues/250)) ([01a699d](https://github.com/routup/routup/commit/01a699dd064b9ec1e50d9208331d4f7a3f5ef940))
* **deps:** bump vue from 3.2.45 to 3.2.47 ([#126](https://github.com/routup/routup/issues/126)) ([dd7631b](https://github.com/routup/routup/commit/dd7631bce104dc1926e45ddd4ac4c00288e912aa))
* **deps:** bump vue from 3.2.47 to 3.3.1 ([#241](https://github.com/routup/routup/issues/241)) ([7ab5c32](https://github.com/routup/routup/commit/7ab5c32b67192d63a050be3b74f3b02fdbe11aba))
* **deps:** bump zod from 3.20.2 to 3.20.3 ([#133](https://github.com/routup/routup/issues/133)) ([386fec6](https://github.com/routup/routup/commit/386fec6ec9f1415f832e71bc971178af5694adae))
* **deps:** bump zod from 3.20.3 to 3.20.6 ([#135](https://github.com/routup/routup/issues/135)) ([c575c2f](https://github.com/routup/routup/commit/c575c2f1a210b310f81f7c3a57289b8158925418))
* **deps:** bump zod from 3.20.6 to 3.21.4 ([#174](https://github.com/routup/routup/issues/174)) ([356df0f](https://github.com/routup/routup/commit/356df0ff13e2378fc5961e371c63fb90b76aff4b))
* **deps:** remove zod library ([5fd2f04](https://github.com/routup/routup/commit/5fd2f049e4d1acb4ce99b25148ddd63b80aa510e))
* **deps:** updated linting & tsconfig preset ([269685d](https://github.com/routup/routup/commit/269685d395bcb46ec71430b284c7a8a9ca363063))
* dispatching raw/web request ([039ac84](https://github.com/routup/routup/commit/039ac842a21fc85726ec11ad874ebd53032e75eb))
* don't pass plugin options as extra fn argument ([d05e4c9](https://github.com/routup/routup/commit/d05e4c985eb9a0567f73d7500a2abf892b5d2cd9))
* exceeding of byte range for file streaming + added tests ([bec5b1b](https://github.com/routup/routup/commit/bec5b1bdf5186410937a324120a36bf245f73f87))
* export is-file-url ([fabe1fd](https://github.com/routup/routup/commit/fabe1fd008bcab1a8391acef5cd3b24ebc7b15ba))
* mark response as terminated after event stream is closed ([3efdef1](https://github.com/routup/routup/commit/3efdef129c7da542965319d26f8dc8fdc649f0b5))
* minor bug fixes & dispatcher restructuring ([453b5a9](https://github.com/routup/routup/commit/453b5a98256515d116652857a2ac3ce7abc42dc7))
* minor enhancements + added benchmark to README.md ([e7f5276](https://github.com/routup/routup/commit/e7f527688d4883ae2bb7fd73003bacb259b06066))
* peer-dependency definition for trapi/swagger ([b2c374c](https://github.com/routup/routup/commit/b2c374c5785bd39ec11b8e0da79755f5390880c1))
* prefix node modules imports with node: ([a45055a](https://github.com/routup/routup/commit/a45055a15d09e4e299c6772ff2d385f9f62468ad))
* remove cookie/query fn setter ([eb9c6c1](https://github.com/routup/routup/commit/eb9c6c1d60d8373a17614bde7499043f98a1bae0))
* remove dispatch fail hook ([05342d0](https://github.com/routup/routup/commit/05342d0dc255114900d133cf51ad5f4bb60c9f09))
* remove match hook type ([64eaeb6](https://github.com/routup/routup/commit/64eaeb6c5453ee684b0402aedb72e9f1c01003fc))
* remove undocumented timeout router option ([c4b2bae](https://github.com/routup/routup/commit/c4b2baeb7fa25ac2fc5940079d09023d3cdc26b8))
* rename error-proxy to routup-error ([4a6e1b2](https://github.com/routup/routup/commit/4a6e1b29c9ce77c3a818a67612b389beb038d9e6))
* rename handler hooks to child ([888a57d](https://github.com/routup/routup/commit/888a57ddcb7049006308a5d8d8a8df96a5350424))
* rename method constant to method-name ([5e42609](https://github.com/routup/routup/commit/5e4260939e9c28456b2336eccd6af117ff66fb9d))
* renamed getRequestIp to getRequestIP ([8bf44c9](https://github.com/routup/routup/commit/8bf44c9de5bbbeaab03bbafd761f3ccd242487fe))
* return promise.reject instead of throwing error ([a31c68e](https://github.com/routup/routup/commit/a31c68e3cbd1c3332b3b3196621170967e5189cb))
* separate set/extend body payload + added fn overloading for cookie & query ([c27dde4](https://github.com/routup/routup/commit/c27dde43b47f00b4426ff155e9ea57b04c420982))
* set remote address for mock request ([5649d9e](https://github.com/routup/routup/commit/5649d9ec98e8426fc1315fad7d94dcc44862f278))
* set target version to es2022 ([eb7e5cb](https://github.com/routup/routup/commit/eb7e5cbf17994f3601cd0d8937e6dde59c912a09))
* stricter conditions for call handler fn ([102e2b2](https://github.com/routup/routup/commit/102e2b2f299abc1b780b60e86edce01d786b4ffe))
* **swagger:** assets path resolution ([84b62b8](https://github.com/routup/routup/commit/84b62b8e643b243eaf216c2ce4731f605ce22cf4))
* use named imports of proxy-addr lib ([be57140](https://github.com/routup/routup/commit/be57140f3df2706e4a611c4097a95bfd6f3a5b61))
* use sub-package for eslint configuration ([26e8546](https://github.com/routup/routup/commit/26e8546e81729ed75a1e6bc142b92252c23f0b2d))


### Performance Improvements

* use typeof instead of instanceof for instance check ([c98a070](https://github.com/routup/routup/commit/c98a07025b2941f0afbbac6f369fa9977d564ad9))


### Miscellaneous Chores

* set next version ([50935a4](https://github.com/routup/routup/commit/50935a4e255cc5041c37203fbf4be40dd367d67e))


### Code Refactoring

* prefixed node specific interfaces ([b6444e9](https://github.com/routup/routup/commit/b6444e9cef97e7cb39aa0ddfeac26cb2009842e4))

## [4.0.1](https://github.com/routup/routup/compare/v4.0.0...v4.0.1) (2024-09-15)


### Bug Fixes

* **deps:** bump path-to-regexp from 7.0.0 to 7.1.0 ([#625](https://github.com/routup/routup/issues/625)) ([23fcd28](https://github.com/routup/routup/commit/23fcd2840ea3ebfada8f1222195405718169810a))
* **deps:** bump path-to-regexp to v8.x ([87048a1](https://github.com/routup/routup/commit/87048a16fa149a060f8382286b646a1f0fb49c29))

# [4.0.0](https://github.com/routup/routup/compare/v3.3.0...v4.0.0) (2024-06-29)


### Features

* bump path-to-regexp to v7.x ([9a82dc8](https://github.com/routup/routup/commit/9a82dc8975d3227e47f91c676769f616f65dd7be))
* utility to set/get property of req/res ([c070a80](https://github.com/routup/routup/commit/c070a808a770abb11d1ddd0b9558032e19307219))


### BREAKING CHANGES

* remove support for regex as path input

# [3.3.0](https://github.com/routup/routup/compare/v3.2.0...v3.3.0) (2024-03-30)


### Bug Fixes

* **deps:** bump mime-explorer from 1.0.0 to 1.1.0 ([#461](https://github.com/routup/routup/issues/461)) ([d9c3ab9](https://github.com/routup/routup/commit/d9c3ab9f957fee45dfbf554b8a53e615d7986fcb))
* **deps:** bump readable-stream from 4.4.2 to 4.5.2 ([#482](https://github.com/routup/routup/issues/482)) ([5dab8f3](https://github.com/routup/routup/commit/5dab8f391bf3fe0d8b894344790455deae1db3fe))
* **deps:** bump smob from 1.4.1 to 1.5.0 ([#538](https://github.com/routup/routup/issues/538)) ([53bb4ae](https://github.com/routup/routup/commit/53bb4aedb470c28c0f3c9d126334d9fbbbaf7011))
* mark response as terminated after event stream is closed ([3efdef1](https://github.com/routup/routup/commit/3efdef129c7da542965319d26f8dc8fdc649f0b5))


### Features

* initial server-sent events implementation ([67c45c3](https://github.com/routup/routup/commit/67c45c39b8b99d2c3e90c3922f21670e7ee25d96))
* sse emit close & error event ([cb4fdfe](https://github.com/routup/routup/commit/cb4fdfee673d99c8f097e7fcf7383c392de224ef))

# [3.2.0](https://github.com/routup/routup/compare/v3.1.0...v3.2.0) (2023-11-06)


### Features

* include stream, web- & web-response detection in send helper ([f59977e](https://github.com/routup/routup/commit/f59977e6849e6e913f308099966d03e9bd351d5c))

# [3.1.0](https://github.com/routup/routup/compare/v3.0.0...v3.1.0) (2023-10-22)


### Bug Fixes

* check dispatched status after hook execution ([1be1d9e](https://github.com/routup/routup/commit/1be1d9eb3ee13197231c6ee9aad0dc6b6c910bf8))
* **deps:** bump @ebec/http to v2.3.0 & check for inherited properties ([e8495f0](https://github.com/routup/routup/commit/e8495f0b9494117dcb1fc3700eb129802b16ea05))
* remove dispatch fail hook ([05342d0](https://github.com/routup/routup/commit/05342d0dc255114900d133cf51ad5f4bb60c9f09))
* remove match hook type ([64eaeb6](https://github.com/routup/routup/commit/64eaeb6c5453ee684b0402aedb72e9f1c01003fc))
* rename error-proxy to routup-error ([4a6e1b2](https://github.com/routup/routup/commit/4a6e1b29c9ce77c3a818a67612b389beb038d9e6))
* rename handler hooks to child ([888a57d](https://github.com/routup/routup/commit/888a57ddcb7049006308a5d8d8a8df96a5350424))


### Features

* contextualize hook listeners ([7c3a7ce](https://github.com/routup/routup/commit/7c3a7ceae05372d8023bccb6495569466bc976d6))
* dispatch pipeline ([#420](https://github.com/routup/routup/issues/420)) ([321b811](https://github.com/routup/routup/commit/321b81169476781c97c1ea64082bb5d34e3d57cb))
* dispatcher event attribute to call next router/handler ([0a1efa7](https://github.com/routup/routup/commit/0a1efa71113217c5ffe6bbd9e97f4449379051a5))
* dynamic getter/setter for event dispatched property ([34f0750](https://github.com/routup/routup/commit/34f0750fcd4a8baebf4b7d9adc323be0e1119b7b))
* hook system ([#411](https://github.com/routup/routup/issues/411)) ([137b2fa](https://github.com/routup/routup/commit/137b2faea9c20637015726c8044500255d424333))
* merge dispatcher-event & dispatcher-meta ([ad0afab](https://github.com/routup/routup/commit/ad0afabc729e186c3c7f062c6431c8bb1e41448d))
* method name enum to uppercase & add method property to dispatcher event ([709666e](https://github.com/routup/routup/commit/709666eaea6a0b7f4c5731a969905683c857583f))
* renamed dispatcher event properties: req -> request, res -> response ([36a2401](https://github.com/routup/routup/commit/36a2401bc9dfee2d3d10d9d3a1821fd173282627))
* return handler instance on define handler usage ([84dfdd1](https://github.com/routup/routup/commit/84dfdd133ac09e0513778eda3edbfbcfceb29920))

# [3.0.0](https://github.com/routup/routup/compare/v2.0.0...v3.0.0) (2023-10-04)


### Bug Fixes

* cleanup router, route & layer ([78aa73d](https://github.com/routup/routup/commit/78aa73d0e2661ab43abe7d52adc01dfd6f7c220f))
* **deps:** bump @ebec/http from 2.2.1 to 2.2.2 ([#402](https://github.com/routup/routup/issues/402)) ([737be95](https://github.com/routup/routup/commit/737be95464ed9380ad6e95531cd3ba70a5b73bc2))
* **deps:** bump smob from 1.4.0 to 1.4.1 ([#382](https://github.com/routup/routup/issues/382)) ([c3a19eb](https://github.com/routup/routup/commit/c3a19ebebe52626a4dc6b5c9df1d4983a0876eed))
* don't pass plugin options as extra fn argument ([d05e4c9](https://github.com/routup/routup/commit/d05e4c985eb9a0567f73d7500a2abf892b5d2cd9))
* remove undocumented timeout router option ([c4b2bae](https://github.com/routup/routup/commit/c4b2baeb7fa25ac2fc5940079d09023d3cdc26b8))
* set remote address for mock request ([5649d9e](https://github.com/routup/routup/commit/5649d9ec98e8426fc1315fad7d94dcc44862f278))


### Features

* add define (error-) handler helpers for intellisense ([2318115](https://github.com/routup/routup/commit/2318115c18955dea7e890344555dc43208200555))
* allways create new router instance on plugin installation ([e77022f](https://github.com/routup/routup/commit/e77022f55992f79fd6aa639d424443db0bbcedee))
* argument overloading for http method handler registration ([72393c4](https://github.com/routup/routup/commit/72393c4b5cac92e0cda7900b3803101e92b91a62))
* context (error-) handler style ([72af754](https://github.com/routup/routup/commit/72af754000eb1987229d721626bad1bcf20d0e56))
* implemented plugin system ([808dd72](https://github.com/routup/routup/commit/808dd727fb6102dc22ae18f62daab4d5633d0111))
* implicit and explicit handler definition variant ([02caec8](https://github.com/routup/routup/commit/02caec8992f204667a512db5e5cc5b6fdaa57b52))
* recognize handlers by type property in addition to the number of fn arguments ([86dcc18](https://github.com/routup/routup/commit/86dcc18a153c2200dbe012debab6cab45a6e570b))
* remove body-, cookie- & query-helper ([bcc0347](https://github.com/routup/routup/commit/bcc0347045bf2997c1c1fff02f5cba09cda25fed))
* remove implicit handler recognition ([8d623f1](https://github.com/routup/routup/commit/8d623f1acc855c1a6288abaa20314b6eb68f04f8))
* remove route interface between router and layer ([b149002](https://github.com/routup/routup/commit/b1490027a8d59bb5a7ab7faa6180024d4ecaef9f))
* wrap any error like object & extract error information ([#377](https://github.com/routup/routup/issues/377)) ([59f2a72](https://github.com/routup/routup/commit/59f2a72e7c4e9ffbd7031fdab613d08da2ede1a4))


### Performance Improvements

* use typeof instead of instanceof for instance check ([c98a070](https://github.com/routup/routup/commit/c98a07025b2941f0afbbac6f369fa9977d564ad9))


### BREAKING CHANGES

* removed request helper fns
* handler must be defined with helper fn

# [3.0.0-alpha.3](https://github.com/routup/routup/compare/v3.0.0-alpha.2...v3.0.0-alpha.3) (2023-09-29)


### Features

* remove body-, cookie- & query-helper ([bcc0347](https://github.com/routup/routup/commit/bcc0347045bf2997c1c1fff02f5cba09cda25fed))


### BREAKING CHANGES

* removed request helper fns

# [3.0.0-alpha.2](https://github.com/routup/routup/compare/v3.0.0-alpha.1...v3.0.0-alpha.2) (2023-09-29)


### Bug Fixes

* don't pass plugin options as extra fn argument ([d05e4c9](https://github.com/routup/routup/commit/d05e4c985eb9a0567f73d7500a2abf892b5d2cd9))

# [3.0.0-alpha.1](https://github.com/routup/routup/compare/v2.0.0...v3.0.0-alpha.1) (2023-09-29)


### Bug Fixes

* cleanup router, route & layer ([78aa73d](https://github.com/routup/routup/commit/78aa73d0e2661ab43abe7d52adc01dfd6f7c220f))
* **deps:** bump smob from 1.4.0 to 1.4.1 ([#382](https://github.com/routup/routup/issues/382)) ([c3a19eb](https://github.com/routup/routup/commit/c3a19ebebe52626a4dc6b5c9df1d4983a0876eed))
* remove undocumented timeout router option ([c4b2bae](https://github.com/routup/routup/commit/c4b2baeb7fa25ac2fc5940079d09023d3cdc26b8))
* set remote address for mock request ([5649d9e](https://github.com/routup/routup/commit/5649d9ec98e8426fc1315fad7d94dcc44862f278))


### Features

* add define (error-) handler helpers for intellisense ([2318115](https://github.com/routup/routup/commit/2318115c18955dea7e890344555dc43208200555))
* context (error-) handler style ([72af754](https://github.com/routup/routup/commit/72af754000eb1987229d721626bad1bcf20d0e56))
* implemented plugin system ([808dd72](https://github.com/routup/routup/commit/808dd727fb6102dc22ae18f62daab4d5633d0111))
* implicit and explicit handler definition variant ([02caec8](https://github.com/routup/routup/commit/02caec8992f204667a512db5e5cc5b6fdaa57b52))
* recognize handlers by type property in addition to the number of fn arguments ([86dcc18](https://github.com/routup/routup/commit/86dcc18a153c2200dbe012debab6cab45a6e570b))
* remove implicit handler recognition ([8d623f1](https://github.com/routup/routup/commit/8d623f1acc855c1a6288abaa20314b6eb68f04f8))
* remove route interface between router and layer ([b149002](https://github.com/routup/routup/commit/b1490027a8d59bb5a7ab7faa6180024d4ecaef9f))
* wrap any error like object & extract error information ([#377](https://github.com/routup/routup/issues/377)) ([59f2a72](https://github.com/routup/routup/commit/59f2a72e7c4e9ffbd7031fdab613d08da2ede1a4))


### Performance Improvements

* use typeof instead of instanceof for instance check ([c98a070](https://github.com/routup/routup/commit/c98a07025b2941f0afbbac6f369fa9977d564ad9))


### BREAKING CHANGES

* handler must be defined with helper fn

# [2.0.0](https://github.com/routup/routup/compare/v1.0.3...v2.0.0) (2023-09-14)


### Bug Fixes

* call handler execution + send-file api ([91bd7dc](https://github.com/routup/routup/commit/91bd7dc68a96bdab6410b268dfd8133dbb84c426))
* **deps:** buffer library for agnostic runtime ([e9b3843](https://github.com/routup/routup/commit/e9b3843a929d6b294f3ad9917ba008d15a15d6f0))
* **deps:** remove zod library ([5fd2f04](https://github.com/routup/routup/commit/5fd2f049e4d1acb4ce99b25148ddd63b80aa510e))
* dispatching raw/web request ([039ac84](https://github.com/routup/routup/commit/039ac842a21fc85726ec11ad874ebd53032e75eb))
* minor bug fixes & dispatcher restructuring ([453b5a9](https://github.com/routup/routup/commit/453b5a98256515d116652857a2ac3ce7abc42dc7))
* minor enhancements + added benchmark to README.md ([e7f5276](https://github.com/routup/routup/commit/e7f527688d4883ae2bb7fd73003bacb259b06066))
* return promise.reject instead of throwing error ([a31c68e](https://github.com/routup/routup/commit/a31c68e3cbd1c3332b3b3196621170967e5189cb))
* stricter conditions for call handler fn ([102e2b2](https://github.com/routup/routup/commit/102e2b2f299abc1b780b60e86edce01d786b4ffe))


### Code Refactoring

* prefixed node specific interfaces ([b6444e9](https://github.com/routup/routup/commit/b6444e9cef97e7cb39aa0ddfeac26cb2009842e4))


### Features

* better error handling for no matching route and unhandled error ([252b178](https://github.com/routup/routup/commit/252b17839c0da8f7f15a202ae2ac693ceec0f63f))
* changed send-file options api ([8a6c328](https://github.com/routup/routup/commit/8a6c32816b9f6e1a6a6a1ee62f3af5b1d82394bf))
* do not expose utils ([acd451c](https://github.com/routup/routup/commit/acd451c18c5220abbd8491ca0efffa389ed389a3))
* gone utility helper ([dc4f83b](https://github.com/routup/routup/commit/dc4f83bed20a8a18003e5d4714b47d2a97e56ec5))
* helpers to send web-{blob,response} ([2014da4](https://github.com/routup/routup/commit/2014da43281f251f988c077e74d70d5fa1016669))
* make dispatch call stack async ([21b3388](https://github.com/routup/routup/commit/21b338838baa6040e3014e7b6810c5bb8fc403d1))
* polyfill for node path basename & extname ([f3c4af7](https://github.com/routup/routup/commit/f3c4af73a38f0f95004c9291a82d5aa84c5914c0))
* refactor configuration handling ([63a4101](https://github.com/routup/routup/commit/63a41012b4b89d6d09e119280e4e73bcf33ad085))
* refactor dispatching requests; stack cb- to iteration-style ([7e97e8a](https://github.com/routup/routup/commit/7e97e8a0a16065336bc162efec075aa0878846c8))
* remove dependence to createServer fn from node:http ([f0b45de](https://github.com/routup/routup/commit/f0b45de9f0bb1091f041260b8a6d95d8a776d761))
* remove env property from options ([7cff979](https://github.com/routup/routup/commit/7cff9799aefaf0fe9ea320e2ee95d6b6b0830b00))
* remove explicit URL import from node:url ([feb3d46](https://github.com/routup/routup/commit/feb3d46667537b894bb5f10f6447f8f3b763d323))
* revert interface renaming + enhanced project structure ([bbab2bc](https://github.com/routup/routup/commit/bbab2bcb9d3e2cf2a29143d19c2650fdd38895bc))
* rewrite to be runtime agnostic ([7680f6a](https://github.com/routup/routup/commit/7680f6a9ed0e6af8ccdda202522a0bc86ed05fff))
* use async webcrypto api for etag generation ([eb805d5](https://github.com/routup/routup/commit/eb805d5e5f53cb6cb098c19a9b31c5fcbde79404))


### BREAKING CHANGES

* interface names changed
* dispatch is now async
* listen method removed
* send, etag fn api changed

## [1.0.3](https://github.com/routup/routup/compare/v1.0.2...v1.0.3) (2023-09-03)


### Bug Fixes

* use named imports of proxy-addr lib ([be57140](https://github.com/routup/routup/commit/be57140f3df2706e4a611c4097a95bfd6f3a5b61))

## [1.0.2](https://github.com/routup/routup/compare/v1.0.1...v1.0.2) (2023-07-18)


### Bug Fixes

* **deps:** bump @ebec/http from 1.0.0 to 1.1.0 ([#272](https://github.com/routup/routup/issues/272)) ([2157d4b](https://github.com/routup/routup/commit/2157d4baab579aa0801387458d4ad9bec148755a))
* **deps:** bump continu from 1.3.1 to 1.3.2 ([#302](https://github.com/routup/routup/issues/302)) ([85eec1f](https://github.com/routup/routup/commit/85eec1f350f616768ae484b6f28c6ba7315a7af1))

## [1.0.1](https://github.com/routup/routup/compare/v1.0.0...v1.0.1) (2023-05-29)


### Bug Fixes

* bump smob version to v1.4.x ([d42c7e9](https://github.com/routup/routup/commit/d42c7e97f3f1feeb3988b655bc3ad06531d9ad21))
* rename method constant to method-name ([5e42609](https://github.com/routup/routup/commit/5e4260939e9c28456b2336eccd6af117ff66fb9d))

# 1.0.0 (2023-05-15)


### Bug Fixes

* add additional type exports of trapi/swagger ([21e2973](https://github.com/routup/routup/commit/21e2973a27ab8cbb203f65b0f202d5a4e280a2bf))
* add append-response-header helper ([dc0b501](https://github.com/routup/routup/commit/dc0b5016271d2e93f26ae644847b15795bc2cd00))
* add missing export for mixed decorators ([a944a56](https://github.com/routup/routup/commit/a944a564dc4894f213ad6a510bbd514935bbcfd4))
* allow regexp or string for routing path ([f86ccca](https://github.com/routup/routup/commit/f86ccca6918a4924e0682137b505eb6c36b2bce6))
* **body:** set @types/body-parser as dependency instead of dev ([b794926](https://github.com/routup/routup/commit/b7949263ff5cc8e613917e49592436b05e49802e))
* building decorator method arguments ([e1d7139](https://github.com/routup/routup/commit/e1d7139e0fd5d89ed7535d067681e118bc3e7a68))
* change dependency from core to routup package ([b3f203a](https://github.com/routup/routup/commit/b3f203ac1a07190db6913620e620d8b930681e74))
* cleanup cookie and query handler + extended test suites ([1e46be9](https://github.com/routup/routup/commit/1e46be9ff907a1741e80e7135b5f00a984b410a2))
* **cookie:** expose parse- & serialize-options type ([1481e84](https://github.com/routup/routup/commit/1481e84f3ffea52a74884fc7b2a25c5ea181ff1f))
* **cookie:** set & unset helper ([f3f10ee](https://github.com/routup/routup/commit/f3f10ee43eb5b6ebd103b8f01cfff697774ec217))
* **core:** updated mime dependency ([591252b](https://github.com/routup/routup/commit/591252b369491d1cbfbef6b39fabdf8a271e170b))
* decorator parameter generation (return argument) ([71eb522](https://github.com/routup/routup/commit/71eb52285a642ff69d4bfa7afb703d11c0071418))
* **decorators:** add missing exports ([fe571e1](https://github.com/routup/routup/commit/fe571e10e229c4dd33060a446d7b20c60ed30901))
* **decorators:** better naming for bounding controller(s) to a router instance ([5ab435d](https://github.com/routup/routup/commit/5ab435d1f6b18fe3ed9e0c660df565f6907a900b))
* default export for output build ([7f9afbf](https://github.com/routup/routup/commit/7f9afbf6bf1266aeb90cffc2527d20b8a154b580))
* **deps:** bump @ebec/http from 0.1.0 to 0.2.2 ([#115](https://github.com/routup/routup/issues/115)) ([d4bf39d](https://github.com/routup/routup/commit/d4bf39db27f0d50a8c79c7856d993554ea94722f))
* **deps:** bump @ebec/http from 0.2.2 to 1.0.0 ([#197](https://github.com/routup/routup/issues/197)) ([5ec751c](https://github.com/routup/routup/commit/5ec751c9a2db6b02cc6396d6794d38c5b5e51445))
* **deps:** bump @trapi/swagger from 1.0.0-alpha.10 to 1.0.0-alpha.12 ([#194](https://github.com/routup/routup/issues/194)) ([7797c00](https://github.com/routup/routup/commit/7797c00ed396ce7932bbff652e6b4f434d35c90d))
* **deps:** bump body-parser from 1.20.1 to 1.20.2 ([#158](https://github.com/routup/routup/issues/158)) ([c23a434](https://github.com/routup/routup/commit/c23a434e75b6cf23ac94b80f05a41569f759ba65))
* **deps:** bump continu from 1.0.4 to 1.0.5 ([f4f63ea](https://github.com/routup/routup/commit/f4f63ea8d430571e4525cc64ce840af0368960b0))
* **deps:** bump continu from 1.0.5 to 1.3.1 ([#215](https://github.com/routup/routup/issues/215)) ([20e77df](https://github.com/routup/routup/commit/20e77df7ce2c9bdb4645195aa29724ec667f4628))
* **deps:** bump cookie-es from 0.5.0 to 1.0.0 ([#239](https://github.com/routup/routup/issues/239)) ([c5e7923](https://github.com/routup/routup/commit/c5e7923dab5d9d31f1a7d278d3708e8a5d2d5bcb))
* **deps:** bump cookiejar from 2.1.3 to 2.1.4 ([#98](https://github.com/routup/routup/issues/98)) ([24d9b19](https://github.com/routup/routup/commit/24d9b198211c824d6237178e2deeeaa1e0040e0b))
* **deps:** bump http-cache-semantics from 4.1.0 to 4.1.1 ([#122](https://github.com/routup/routup/issues/122)) ([2faeb37](https://github.com/routup/routup/commit/2faeb3799b220e559a23d8254d1914e67d544dad))
* **deps:** bump json5 and @tada5hi/eslint-config-vue-typescript ([7af8503](https://github.com/routup/routup/commit/7af8503789578a0dd89d78579c45dc08d1a217d6))
* **deps:** bump json5 from 1.0.1 to 1.0.2 ([4b27a1e](https://github.com/routup/routup/commit/4b27a1e8d3f7d09b410a3c9a16af6779012411d9))
* **deps:** bump luxon from 1.28.0 to 1.28.1 ([79fdaa4](https://github.com/routup/routup/commit/79fdaa4577fb1c0f69915527a5bed7a66fce2fcc))
* **deps:** bump peer-dependencies ([f353d3e](https://github.com/routup/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))
* **deps:** bump qs from 6.11.0 to 6.11.1 ([#177](https://github.com/routup/routup/issues/177)) ([778a74b](https://github.com/routup/routup/commit/778a74bf46b01e2d981e8a7c3cae3c45c6e4427d))
* **deps:** bump smob from 0.0.6 to 0.0.7 ([ced5d39](https://github.com/routup/routup/commit/ced5d396edb9a242b037b895775e586ce946b134))
* **deps:** bump smob from 0.0.7 to 0.1.0 ([#120](https://github.com/routup/routup/issues/120)) ([5a83923](https://github.com/routup/routup/commit/5a839236ac72232cf1bf0ba693f8d193830876e4))
* **deps:** bump smob from 0.1.0 to 1.0.0 ([#198](https://github.com/routup/routup/issues/198)) ([9a5ca76](https://github.com/routup/routup/commit/9a5ca760e917ebd94a6e5025b0fc9edb635346c5))
* **deps:** bump swagger-ui-dist from 4.15.5 to 4.18.1 ([#176](https://github.com/routup/routup/issues/176)) ([d4c5423](https://github.com/routup/routup/commit/d4c54230fbe469387fde8b0a5685bb31523975c0))
* **deps:** bump swagger-ui-dist from 4.18.1 to 4.18.2 ([#222](https://github.com/routup/routup/issues/222)) ([ef6fd34](https://github.com/routup/routup/commit/ef6fd34aef5ff077565a25942b09bcf284b323ad))
* **deps:** bump swagger-ui-dist from 4.18.2 to 4.18.3 ([#249](https://github.com/routup/routup/issues/249)) ([82e4d06](https://github.com/routup/routup/commit/82e4d0630d468bc20a52a778e94b636d70d4c71e))
* **deps:** bump vitepress from 1.0.0-alpha.27 to 1.0.0-alpha.28 ([929c07b](https://github.com/routup/routup/commit/929c07b7a281ed0b76515345e1ebb2208653e0ba))
* **deps:** bump vitepress from 1.0.0-alpha.28 to 1.0.0-alpha.29 ([a8ba860](https://github.com/routup/routup/commit/a8ba8603b446e90b7cc4d23a5d42baed94b7cf17))
* **deps:** bump vitepress from 1.0.0-alpha.29 to 1.0.0-alpha.30 ([1e8ff5a](https://github.com/routup/routup/commit/1e8ff5a6b6591ce18ac1a906cd300fa15253ba89))
* **deps:** bump vitepress from 1.0.0-alpha.30 to 1.0.0-alpha.31 ([cfdfd0e](https://github.com/routup/routup/commit/cfdfd0eca5cbc805aeea8177a7152aee8822ba15))
* **deps:** bump vitepress from 1.0.0-alpha.31 to 1.0.0-alpha.32 ([dfb6268](https://github.com/routup/routup/commit/dfb6268b3f93cc1c300ed2e715b087a235103fcb))
* **deps:** bump vitepress from 1.0.0-alpha.32 to 1.0.0-alpha.33 ([36d1373](https://github.com/routup/routup/commit/36d1373ee17e2f98ff33f28121ffe242298538bc))
* **deps:** bump vitepress from 1.0.0-alpha.33 to 1.0.0-alpha.34 ([9916108](https://github.com/routup/routup/commit/9916108aa71ae34bfe9c9fa29887a3fde732f5c3))
* **deps:** bump vitepress from 1.0.0-alpha.34 to 1.0.0-alpha.35 ([c574246](https://github.com/routup/routup/commit/c5742469315e3260ba9bbb14c20728d48d579dba))
* **deps:** bump vitepress from 1.0.0-alpha.35 to 1.0.0-alpha.36 ([658ca12](https://github.com/routup/routup/commit/658ca122a4c28f2dd3d6daba5311234c6cc98f5e))
* **deps:** bump vitepress from 1.0.0-alpha.36 to 1.0.0-alpha.38 ([945cc76](https://github.com/routup/routup/commit/945cc7666f1d67e45761723be1b08208abac9fb6))
* **deps:** bump vitepress from 1.0.0-alpha.38 to 1.0.0-alpha.40 ([#96](https://github.com/routup/routup/issues/96)) ([aeeef16](https://github.com/routup/routup/commit/aeeef16dea3dfbaea3822355a1db625e8635ffa1))
* **deps:** bump vitepress from 1.0.0-alpha.40 to 1.0.0-alpha.44 ([#116](https://github.com/routup/routup/issues/116)) ([fc2f07c](https://github.com/routup/routup/commit/fc2f07ced8958f554eb781640b99a4cdc392c44e))
* **deps:** bump vitepress from 1.0.0-alpha.44 to 1.0.0-alpha.45 ([#119](https://github.com/routup/routup/issues/119)) ([305a9b1](https://github.com/routup/routup/commit/305a9b1beb01acad833bc5dce2a22f9a222bd2e1))
* **deps:** bump vitepress from 1.0.0-alpha.45 to 1.0.0-alpha.46 ([#139](https://github.com/routup/routup/issues/139)) ([26eb833](https://github.com/routup/routup/commit/26eb833709eef699643751912edd759da29f13ef))
* **deps:** bump vitepress from 1.0.0-alpha.46 to 1.0.0-alpha.51 ([#171](https://github.com/routup/routup/issues/171)) ([8b70827](https://github.com/routup/routup/commit/8b708275bd046e7f53888a9e0eb4f5b9b1c8e801))
* **deps:** bump vitepress from 1.0.0-alpha.51 to 1.0.0-alpha.54 ([#180](https://github.com/routup/routup/issues/180)) ([a5ef4a8](https://github.com/routup/routup/commit/a5ef4a8634bebddbd1de5e43732c8c8ff7fa4c2a))
* **deps:** bump vitepress from 1.0.0-alpha.54 to 1.0.0-alpha.60 ([#187](https://github.com/routup/routup/issues/187)) ([0cb2c8a](https://github.com/routup/routup/commit/0cb2c8a2e94bc4aebe599080ed7ea99a0137cde2))
* **deps:** bump vitepress from 1.0.0-alpha.60 to 1.0.0-alpha.64 ([#209](https://github.com/routup/routup/issues/209)) ([d17f55a](https://github.com/routup/routup/commit/d17f55a7462a83d51cf29e65965d5d6817f619fa))
* **deps:** bump vitepress from 1.0.0-alpha.64 to 1.0.0-alpha.72 ([#218](https://github.com/routup/routup/issues/218)) ([0338672](https://github.com/routup/routup/commit/0338672083c81e461a430eb8e9b35c7b9932ca96))
* **deps:** bump vitepress from 1.0.0-alpha.72 to 1.0.0-alpha.75 ([#250](https://github.com/routup/routup/issues/250)) ([01a699d](https://github.com/routup/routup/commit/01a699dd064b9ec1e50d9208331d4f7a3f5ef940))
* **deps:** bump vue from 3.2.41 to 3.2.43 ([72968b9](https://github.com/routup/routup/commit/72968b9ddd5a226cd71d860c780146ea11b5352a))
* **deps:** bump vue from 3.2.43 to 3.2.44 ([f0605ca](https://github.com/routup/routup/commit/f0605ca42e316ea74e994ec208f0b7dae32781ba))
* **deps:** bump vue from 3.2.44 to 3.2.45 ([ce76edd](https://github.com/routup/routup/commit/ce76edd41f3c539ae700c7dfb2ac8170f7dc5d38))
* **deps:** bump vue from 3.2.45 to 3.2.47 ([#126](https://github.com/routup/routup/issues/126)) ([dd7631b](https://github.com/routup/routup/commit/dd7631bce104dc1926e45ddd4ac4c00288e912aa))
* **deps:** bump vue from 3.2.47 to 3.3.1 ([#241](https://github.com/routup/routup/issues/241)) ([7ab5c32](https://github.com/routup/routup/commit/7ab5c32b67192d63a050be3b74f3b02fdbe11aba))
* **deps:** bump zod from 3.19.1 to 3.20.0 ([0a92156](https://github.com/routup/routup/commit/0a9215612fd3c66a2a2659e8b8dd326cf654cfad))
* **deps:** bump zod from 3.20.0 to 3.20.2 ([263a600](https://github.com/routup/routup/commit/263a600f634d95d78a2f3276ab34cfced9f634db))
* **deps:** bump zod from 3.20.2 to 3.20.3 ([#133](https://github.com/routup/routup/issues/133)) ([386fec6](https://github.com/routup/routup/commit/386fec6ec9f1415f832e71bc971178af5694adae))
* **deps:** bump zod from 3.20.3 to 3.20.6 ([#135](https://github.com/routup/routup/issues/135)) ([c575c2f](https://github.com/routup/routup/commit/c575c2f1a210b310f81f7c3a57289b8158925418))
* **deps:** bump zod from 3.20.6 to 3.21.4 ([#174](https://github.com/routup/routup/issues/174)) ([356df0f](https://github.com/routup/routup/commit/356df0ff13e2378fc5961e371c63fb90b76aff4b))
* **deps:** updated linting & tsconfig preset ([269685d](https://github.com/routup/routup/commit/269685d395bcb46ec71430b284c7a8a9ca363063))
* exceeding of byte range for file streaming + added tests ([bec5b1b](https://github.com/routup/routup/commit/bec5b1bdf5186410937a324120a36bf245f73f87))
* export is-file-url ([fabe1fd](https://github.com/routup/routup/commit/fabe1fd008bcab1a8391acef5cd3b24ebc7b15ba))
* move is-object util ([1060f66](https://github.com/routup/routup/commit/1060f668316f1edecc629d1eb255a245486381c5))
* peer-dependency definition for trapi/swagger ([b2c374c](https://github.com/routup/routup/commit/b2c374c5785bd39ec11b8e0da79755f5390880c1))
* peer-dependency reference ([243552b](https://github.com/routup/routup/commit/243552b1e1982237fed259045fd88cfc565d9991))
* prefix node modules imports with node: ([a45055a](https://github.com/routup/routup/commit/a45055a15d09e4e299c6772ff2d385f9f62468ad))
* **prometheus:** capture duration for both metrics in sec ([8458cd3](https://github.com/routup/routup/commit/8458cd387cacc750119d84cff2be7645e171777f))
* remove cookie/query fn setter ([eb9c6c1](https://github.com/routup/routup/commit/eb9c6c1d60d8373a17614bde7499043f98a1bae0))
* rename decorator meta fn parameter ([be47a68](https://github.com/routup/routup/commit/be47a6867dc7eaa3196ad83b39d1b7c987a00def))
* renamed getRequestIp to getRequestIP ([8bf44c9](https://github.com/routup/routup/commit/8bf44c9de5bbbeaab03bbafd761f3ccd242487fe))
* **routup:** add missing export + minor README.md fix ([29e3905](https://github.com/routup/routup/commit/29e39052ced2de1783af2ffa16ef95f26b4c5fb0))
* **routup:** add missing handler export ([596b76c](https://github.com/routup/routup/commit/596b76c1c318acf9a5dc1b52410b3eaffe27776b))
* **routup:** add missing res helper exports ([b78e4af](https://github.com/routup/routup/commit/b78e4af3ef228f893b44c8e68d2cfd2d6722ff4f))
* **routup:** add tiny acepted & created response send helpers ([afa4297](https://github.com/routup/routup/commit/afa429757602a42991f7061c28ceabb4260dc1d6))
* **routup:** enhance patch matching for route methods ([188e07a](https://github.com/routup/routup/commit/188e07ab00eb65ee69a97391e436cee017925f25))
* **routup:** handle thrown route middleware error correctly ([43354cb](https://github.com/routup/routup/commit/43354cba99ff1c24f91f3d734e9c1b6170996532))
* **routup:** only timeout request if options is set ([e806d92](https://github.com/routup/routup/commit/e806d92f32c253490b6aeaa6f67bce321f663557))
* **routup:** process handler execution output ([f6d14cb](https://github.com/routup/routup/commit/f6d14cb5e9a7f267a93e382d0b130c66ffca0db2))
* **routup:** remove unnecessary import statement ([50b7069](https://github.com/routup/routup/commit/50b706933d17113a9158183c4b86d6ba6301149f))
* **routup:** set 400 (instead 500) status-code if handler throws error ([9d8d509](https://github.com/routup/routup/commit/9d8d509f3cfc0333525efb57d8721a2f0883d3e9))
* **routup:** use case-sensitive option for path matcher ([e8af7e4](https://github.com/routup/routup/commit/e8af7e4c16e44240862c185d12aee1e06c1a68b9))
* **routup:** use static error option constants ([109da37](https://github.com/routup/routup/commit/109da379286b81dc7e8ca1e63c7103119fa8a027))
* separate set/extend body payload + added fn overloading for cookie & query ([c27dde4](https://github.com/routup/routup/commit/c27dde43b47f00b4426ff155e9ea57b04c420982))
* **static:** add missing return statement ([85cfe01](https://github.com/routup/routup/commit/85cfe01a7f2f4c10199394cd5eb56839ab28cacb))
* **static:** minor fix for etag check ([ce21ec2](https://github.com/routup/routup/commit/ce21ec2fd7264c116c99d773c73caeaf12bbdbae))
* **static:** minor pattern match issues + uri decoding ([f2d2fd2](https://github.com/routup/routup/commit/f2d2fd26c3da6ee8ac9f10e90ff170b5fb6ebbc5))
* **swager:** remove console import ([93f0d8e](https://github.com/routup/routup/commit/93f0d8e1aa621dd85e8b1ebf98fc38c8d3946578))
* **swagger:** assets path resolution ([84b62b8](https://github.com/routup/routup/commit/84b62b8e643b243eaf216c2ce4731f605ce22cf4))
* **urf:** nested routing + added few test cases ([53d26c0](https://github.com/routup/routup/commit/53d26c00591752fa5187a304e65626aa8c84cffe))
* use sub-package for eslint configuration ([26e8546](https://github.com/routup/routup/commit/26e8546e81729ed75a1e6bc142b92252c23f0b2d))


### Features

* add cache & cookie helper ([b20c6f2](https://github.com/routup/routup/commit/b20c6f2f838e7fbf9cb971294135cd3150675de3))
* add send-format helper + test suite ([2a7b0d5](https://github.com/routup/routup/commit/2a7b0d59e16bb3f867617bc54360a349b7526013))
* add static-middleware plugin ([ae633a1](https://github.com/routup/routup/commit/ae633a18530a236257780c0a4bffc926f93381a1))
* add swagger generator for api endpoints ([c8ff8a7](https://github.com/routup/routup/commit/c8ff8a78c4e0e8b6399db567ce8b882bac2c1e83))
* **body:** add body use & set helper ([a7017b7](https://github.com/routup/routup/commit/a7017b7118f5fe215641b0e7d6c841b5fa2b7b4f))
* **body:** add expermintal decorator support ([accf1fd](https://github.com/routup/routup/commit/accf1fd518fd301705175545070c7a2a185b2b99))
* bump version ([4d3fce2](https://github.com/routup/routup/commit/4d3fce2941ce56fa86dc789b81021fffb4a5424c))
* cache request path + extended header constants ([78e039c](https://github.com/routup/routup/commit/78e039c685e12ce64ada04324ac177b649ef3cde))
* **cookie:** add expermintal decorator support ([5af6a50](https://github.com/routup/routup/commit/5af6a5015cd743dff5cabe3f10f7fdcfe1dd4a58))
* **core:** allow range specification for file streaming ([42e93a4](https://github.com/routup/routup/commit/42e93a4f0825909a5c41c1d74e7a251b3257a048))
* create cjs & esm bundle ([5c13568](https://github.com/routup/routup/commit/5c135687d9dc6e7c38905d8e742029064454ab43))
* make request-handler optional for cookie- & query-plugin ([ac07d25](https://github.com/routup/routup/commit/ac07d2592a16de1dafaa5d78b9ba805e3a5d3da9))
* merge core & routup package ([45c32fb](https://github.com/routup/routup/commit/45c32fb839cd345b6c79fe3b33a424ffd4eee830))
* minor internal api changes ([83b46e5](https://github.com/routup/routup/commit/83b46e5f2d09bf58ced2e9e8dc9a8637106746b7))
* new decorator(s) package/plugin ([511524c](https://github.com/routup/routup/commit/511524c854f5cdb7222b4cdea2a252a57c2007d1))
* prefix node module imports + replaced smob is-object with local implementation ([70a1a21](https://github.com/routup/routup/commit/70a1a219737fa26224e5494cf74d548712362ea4))
* **prometheus:** initialized new prometheus plugin ([d41c7ad](https://github.com/routup/routup/commit/d41c7ad82de422e6e6d07da3308cf53ca8078ea8))
* **query:** add expermintal decorator support ([776c78a](https://github.com/routup/routup/commit/776c78acc2e7166747bd4e4eb6a78b825dd798f1))
* **rate-limit-redis:** initial release ([5442233](https://github.com/routup/routup/commit/5442233bfe9ff40419a0b281b934549bb6cc945d))
* **rate-limit:** better options type naming ([bae4288](https://github.com/routup/routup/commit/bae4288aab78a9f600317f4a89dcf59740475c0b))
* **rate-limit:** new package for rate-limit ([7d1c2da](https://github.com/routup/routup/commit/7d1c2dab5826f8bc1d251bef323e5bd93ebf3a77))
* replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/routup/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))
* **routup:** add experimental decroator support ([6c00303](https://github.com/routup/routup/commit/6c00303c25dd06248057d9b98bee7b3e855c1c94))
* **routup:** add request hostname helper fn ([556a79a](https://github.com/routup/routup/commit/556a79a8b6c318565a2e9ffd1b3906faa15b3edb))
* **routup:** add request ip helper fn ([70cdf12](https://github.com/routup/routup/commit/70cdf120fb6db7efb688f716dedb41e5553bbcd8))
* **routup:** add request protocol helper fn ([4516174](https://github.com/routup/routup/commit/451617480ec3991412b76b1e0bb481627c231f61))
* **routup:** add support for head & options requests ([9dd0010](https://github.com/routup/routup/commit/9dd001049f2b2861aa1c6764dcaca560db243d50))
* **routup:** better naming & splitting for request header helpers ([2883c68](https://github.com/routup/routup/commit/2883c681e9828897ec4426fcad2e47827a0b90d5))
* **routup:** enhanced config container + add validations ([8d9cb7f](https://github.com/routup/routup/commit/8d9cb7fe9769d04bd779eb42d6b1bc5facbeeb0d))
* **routup:** global config container to manage options ([208be22](https://github.com/routup/routup/commit/208be2279d1cb6b6877417e133a2b20bc8314793))
* **routup:** use set-immediate to increase concurrent connections ([c240659](https://github.com/routup/routup/commit/c24065952c8c9bf4c804e5c87924166064a9f9ed))
* serve swagger ui template on paths with no trail slash ([da780dd](https://github.com/routup/routup/commit/da780dd4b424a2a11311fa04dfe1d3e4cdb8abc8))
* **static:** ignore-pattern option to prevent serving specific files ([2d4ed0c](https://github.com/routup/routup/commit/2d4ed0ca6cdd82671e0d26a6ca33b2fb9ffaa9de))
* **static:** optimized file scanning ([dd55bbd](https://github.com/routup/routup/commit/dd55bbdee65d793c8cb71bfaed6e6b0f9b6263bd))
* **swagger:** avoid import of swagger-ui-dist ([f0066fe](https://github.com/routup/routup/commit/f0066fe03e00405fb7a1c6039ad572e9c8d4621a))
* **swagger:** initialise project + ui submodule ([48c4944](https://github.com/routup/routup/commit/48c4944241a42a49f0ff2e530b5f875e09470ed9))
* **swagger:** remove resolve-package-path dependency ([d3df1b7](https://github.com/routup/routup/commit/d3df1b77b3d7edd367bdaf7c1efedff02fb782ab))
* use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/routup/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))


### BREAKING CHANGES

* Public API changed

# [1.0.0-alpha.6](https://github.com/routup/routup/compare/v1.0.0-alpha.5...v1.0.0-alpha.6) (2023-05-15)


### Bug Fixes

* separate set/extend body payload + added fn overloading for cookie & query ([c27dde4](https://github.com/routup/routup/commit/c27dde43b47f00b4426ff155e9ea57b04c420982))

# [1.0.0-alpha.5](https://github.com/routup/routup/compare/v1.0.0-alpha.4...v1.0.0-alpha.5) (2023-05-15)


### Bug Fixes

* remove cookie/query fn setter ([eb9c6c1](https://github.com/routup/routup/commit/eb9c6c1d60d8373a17614bde7499043f98a1bae0))

# [1.0.0-alpha.4](https://github.com/routup/routup/compare/v1.0.0-alpha.3...v1.0.0-alpha.4) (2023-05-15)


### Bug Fixes

* cleanup cookie and query handler + extended test suites ([1e46be9](https://github.com/routup/routup/commit/1e46be9ff907a1741e80e7135b5f00a984b410a2))

# [1.0.0-alpha.3](https://github.com/routup/routup/compare/v1.0.0-alpha.2...v1.0.0-alpha.3) (2023-05-14)


### Bug Fixes

* exceeding of byte range for file streaming + added tests ([bec5b1b](https://github.com/routup/routup/commit/bec5b1bdf5186410937a324120a36bf245f73f87))


### Features

* add send-format helper + test suite ([2a7b0d5](https://github.com/routup/routup/commit/2a7b0d59e16bb3f867617bc54360a349b7526013))

# [1.0.0-alpha.2](https://github.com/routup/routup/compare/v1.0.0-alpha.1...v1.0.0-alpha.2) (2023-05-13)


### Bug Fixes

* default export for output build ([7f9afbf](https://github.com/routup/routup/commit/7f9afbf6bf1266aeb90cffc2527d20b8a154b580))

# 1.0.0-alpha.1 (2023-05-13)


### Bug Fixes

* add additional type exports of trapi/swagger ([21e2973](https://github.com/routup/routup/commit/21e2973a27ab8cbb203f65b0f202d5a4e280a2bf))
* add append-response-header helper ([dc0b501](https://github.com/routup/routup/commit/dc0b5016271d2e93f26ae644847b15795bc2cd00))
* add missing export for mixed decorators ([a944a56](https://github.com/routup/routup/commit/a944a564dc4894f213ad6a510bbd514935bbcfd4))
* allow regexp or string for routing path ([f86ccca](https://github.com/routup/routup/commit/f86ccca6918a4924e0682137b505eb6c36b2bce6))
* **body:** set @types/body-parser as dependency instead of dev ([b794926](https://github.com/routup/routup/commit/b7949263ff5cc8e613917e49592436b05e49802e))
* building decorator method arguments ([e1d7139](https://github.com/routup/routup/commit/e1d7139e0fd5d89ed7535d067681e118bc3e7a68))
* change dependency from core to routup package ([b3f203a](https://github.com/routup/routup/commit/b3f203ac1a07190db6913620e620d8b930681e74))
* **cookie:** expose parse- & serialize-options type ([1481e84](https://github.com/routup/routup/commit/1481e84f3ffea52a74884fc7b2a25c5ea181ff1f))
* **cookie:** set & unset helper ([f3f10ee](https://github.com/routup/routup/commit/f3f10ee43eb5b6ebd103b8f01cfff697774ec217))
* **core:** updated mime dependency ([591252b](https://github.com/routup/routup/commit/591252b369491d1cbfbef6b39fabdf8a271e170b))
* decorator parameter generation (return argument) ([71eb522](https://github.com/routup/routup/commit/71eb52285a642ff69d4bfa7afb703d11c0071418))
* **decorators:** add missing exports ([fe571e1](https://github.com/routup/routup/commit/fe571e10e229c4dd33060a446d7b20c60ed30901))
* **decorators:** better naming for bounding controller(s) to a router instance ([5ab435d](https://github.com/routup/routup/commit/5ab435d1f6b18fe3ed9e0c660df565f6907a900b))
* **deps:** bump @ebec/http from 0.1.0 to 0.2.2 ([#115](https://github.com/routup/routup/issues/115)) ([d4bf39d](https://github.com/routup/routup/commit/d4bf39db27f0d50a8c79c7856d993554ea94722f))
* **deps:** bump @ebec/http from 0.2.2 to 1.0.0 ([#197](https://github.com/routup/routup/issues/197)) ([5ec751c](https://github.com/routup/routup/commit/5ec751c9a2db6b02cc6396d6794d38c5b5e51445))
* **deps:** bump @trapi/swagger from 1.0.0-alpha.10 to 1.0.0-alpha.12 ([#194](https://github.com/routup/routup/issues/194)) ([7797c00](https://github.com/routup/routup/commit/7797c00ed396ce7932bbff652e6b4f434d35c90d))
* **deps:** bump body-parser from 1.20.1 to 1.20.2 ([#158](https://github.com/routup/routup/issues/158)) ([c23a434](https://github.com/routup/routup/commit/c23a434e75b6cf23ac94b80f05a41569f759ba65))
* **deps:** bump continu from 1.0.4 to 1.0.5 ([f4f63ea](https://github.com/routup/routup/commit/f4f63ea8d430571e4525cc64ce840af0368960b0))
* **deps:** bump continu from 1.0.5 to 1.3.1 ([#215](https://github.com/routup/routup/issues/215)) ([20e77df](https://github.com/routup/routup/commit/20e77df7ce2c9bdb4645195aa29724ec667f4628))
* **deps:** bump cookie-es from 0.5.0 to 1.0.0 ([#239](https://github.com/routup/routup/issues/239)) ([c5e7923](https://github.com/routup/routup/commit/c5e7923dab5d9d31f1a7d278d3708e8a5d2d5bcb))
* **deps:** bump cookiejar from 2.1.3 to 2.1.4 ([#98](https://github.com/routup/routup/issues/98)) ([24d9b19](https://github.com/routup/routup/commit/24d9b198211c824d6237178e2deeeaa1e0040e0b))
* **deps:** bump http-cache-semantics from 4.1.0 to 4.1.1 ([#122](https://github.com/routup/routup/issues/122)) ([2faeb37](https://github.com/routup/routup/commit/2faeb3799b220e559a23d8254d1914e67d544dad))
* **deps:** bump json5 and @tada5hi/eslint-config-vue-typescript ([7af8503](https://github.com/routup/routup/commit/7af8503789578a0dd89d78579c45dc08d1a217d6))
* **deps:** bump json5 from 1.0.1 to 1.0.2 ([4b27a1e](https://github.com/routup/routup/commit/4b27a1e8d3f7d09b410a3c9a16af6779012411d9))
* **deps:** bump luxon from 1.28.0 to 1.28.1 ([79fdaa4](https://github.com/routup/routup/commit/79fdaa4577fb1c0f69915527a5bed7a66fce2fcc))
* **deps:** bump peer-dependencies ([f353d3e](https://github.com/routup/routup/commit/f353d3e6e0c7f1752b66ba4c70302786e1216165))
* **deps:** bump qs from 6.11.0 to 6.11.1 ([#177](https://github.com/routup/routup/issues/177)) ([778a74b](https://github.com/routup/routup/commit/778a74bf46b01e2d981e8a7c3cae3c45c6e4427d))
* **deps:** bump smob from 0.0.6 to 0.0.7 ([ced5d39](https://github.com/routup/routup/commit/ced5d396edb9a242b037b895775e586ce946b134))
* **deps:** bump smob from 0.0.7 to 0.1.0 ([#120](https://github.com/routup/routup/issues/120)) ([5a83923](https://github.com/routup/routup/commit/5a839236ac72232cf1bf0ba693f8d193830876e4))
* **deps:** bump smob from 0.1.0 to 1.0.0 ([#198](https://github.com/routup/routup/issues/198)) ([9a5ca76](https://github.com/routup/routup/commit/9a5ca760e917ebd94a6e5025b0fc9edb635346c5))
* **deps:** bump swagger-ui-dist from 4.15.5 to 4.18.1 ([#176](https://github.com/routup/routup/issues/176)) ([d4c5423](https://github.com/routup/routup/commit/d4c54230fbe469387fde8b0a5685bb31523975c0))
* **deps:** bump swagger-ui-dist from 4.18.1 to 4.18.2 ([#222](https://github.com/routup/routup/issues/222)) ([ef6fd34](https://github.com/routup/routup/commit/ef6fd34aef5ff077565a25942b09bcf284b323ad))
* **deps:** bump swagger-ui-dist from 4.18.2 to 4.18.3 ([#249](https://github.com/routup/routup/issues/249)) ([82e4d06](https://github.com/routup/routup/commit/82e4d0630d468bc20a52a778e94b636d70d4c71e))
* **deps:** bump vitepress from 1.0.0-alpha.27 to 1.0.0-alpha.28 ([929c07b](https://github.com/routup/routup/commit/929c07b7a281ed0b76515345e1ebb2208653e0ba))
* **deps:** bump vitepress from 1.0.0-alpha.28 to 1.0.0-alpha.29 ([a8ba860](https://github.com/routup/routup/commit/a8ba8603b446e90b7cc4d23a5d42baed94b7cf17))
* **deps:** bump vitepress from 1.0.0-alpha.29 to 1.0.0-alpha.30 ([1e8ff5a](https://github.com/routup/routup/commit/1e8ff5a6b6591ce18ac1a906cd300fa15253ba89))
* **deps:** bump vitepress from 1.0.0-alpha.30 to 1.0.0-alpha.31 ([cfdfd0e](https://github.com/routup/routup/commit/cfdfd0eca5cbc805aeea8177a7152aee8822ba15))
* **deps:** bump vitepress from 1.0.0-alpha.31 to 1.0.0-alpha.32 ([dfb6268](https://github.com/routup/routup/commit/dfb6268b3f93cc1c300ed2e715b087a235103fcb))
* **deps:** bump vitepress from 1.0.0-alpha.32 to 1.0.0-alpha.33 ([36d1373](https://github.com/routup/routup/commit/36d1373ee17e2f98ff33f28121ffe242298538bc))
* **deps:** bump vitepress from 1.0.0-alpha.33 to 1.0.0-alpha.34 ([9916108](https://github.com/routup/routup/commit/9916108aa71ae34bfe9c9fa29887a3fde732f5c3))
* **deps:** bump vitepress from 1.0.0-alpha.34 to 1.0.0-alpha.35 ([c574246](https://github.com/routup/routup/commit/c5742469315e3260ba9bbb14c20728d48d579dba))
* **deps:** bump vitepress from 1.0.0-alpha.35 to 1.0.0-alpha.36 ([658ca12](https://github.com/routup/routup/commit/658ca122a4c28f2dd3d6daba5311234c6cc98f5e))
* **deps:** bump vitepress from 1.0.0-alpha.36 to 1.0.0-alpha.38 ([945cc76](https://github.com/routup/routup/commit/945cc7666f1d67e45761723be1b08208abac9fb6))
* **deps:** bump vitepress from 1.0.0-alpha.38 to 1.0.0-alpha.40 ([#96](https://github.com/routup/routup/issues/96)) ([aeeef16](https://github.com/routup/routup/commit/aeeef16dea3dfbaea3822355a1db625e8635ffa1))
* **deps:** bump vitepress from 1.0.0-alpha.40 to 1.0.0-alpha.44 ([#116](https://github.com/routup/routup/issues/116)) ([fc2f07c](https://github.com/routup/routup/commit/fc2f07ced8958f554eb781640b99a4cdc392c44e))
* **deps:** bump vitepress from 1.0.0-alpha.44 to 1.0.0-alpha.45 ([#119](https://github.com/routup/routup/issues/119)) ([305a9b1](https://github.com/routup/routup/commit/305a9b1beb01acad833bc5dce2a22f9a222bd2e1))
* **deps:** bump vitepress from 1.0.0-alpha.45 to 1.0.0-alpha.46 ([#139](https://github.com/routup/routup/issues/139)) ([26eb833](https://github.com/routup/routup/commit/26eb833709eef699643751912edd759da29f13ef))
* **deps:** bump vitepress from 1.0.0-alpha.46 to 1.0.0-alpha.51 ([#171](https://github.com/routup/routup/issues/171)) ([8b70827](https://github.com/routup/routup/commit/8b708275bd046e7f53888a9e0eb4f5b9b1c8e801))
* **deps:** bump vitepress from 1.0.0-alpha.51 to 1.0.0-alpha.54 ([#180](https://github.com/routup/routup/issues/180)) ([a5ef4a8](https://github.com/routup/routup/commit/a5ef4a8634bebddbd1de5e43732c8c8ff7fa4c2a))
* **deps:** bump vitepress from 1.0.0-alpha.54 to 1.0.0-alpha.60 ([#187](https://github.com/routup/routup/issues/187)) ([0cb2c8a](https://github.com/routup/routup/commit/0cb2c8a2e94bc4aebe599080ed7ea99a0137cde2))
* **deps:** bump vitepress from 1.0.0-alpha.60 to 1.0.0-alpha.64 ([#209](https://github.com/routup/routup/issues/209)) ([d17f55a](https://github.com/routup/routup/commit/d17f55a7462a83d51cf29e65965d5d6817f619fa))
* **deps:** bump vitepress from 1.0.0-alpha.64 to 1.0.0-alpha.72 ([#218](https://github.com/routup/routup/issues/218)) ([0338672](https://github.com/routup/routup/commit/0338672083c81e461a430eb8e9b35c7b9932ca96))
* **deps:** bump vitepress from 1.0.0-alpha.72 to 1.0.0-alpha.75 ([#250](https://github.com/routup/routup/issues/250)) ([01a699d](https://github.com/routup/routup/commit/01a699dd064b9ec1e50d9208331d4f7a3f5ef940))
* **deps:** bump vue from 3.2.41 to 3.2.43 ([72968b9](https://github.com/routup/routup/commit/72968b9ddd5a226cd71d860c780146ea11b5352a))
* **deps:** bump vue from 3.2.43 to 3.2.44 ([f0605ca](https://github.com/routup/routup/commit/f0605ca42e316ea74e994ec208f0b7dae32781ba))
* **deps:** bump vue from 3.2.44 to 3.2.45 ([ce76edd](https://github.com/routup/routup/commit/ce76edd41f3c539ae700c7dfb2ac8170f7dc5d38))
* **deps:** bump vue from 3.2.45 to 3.2.47 ([#126](https://github.com/routup/routup/issues/126)) ([dd7631b](https://github.com/routup/routup/commit/dd7631bce104dc1926e45ddd4ac4c00288e912aa))
* **deps:** bump vue from 3.2.47 to 3.3.1 ([#241](https://github.com/routup/routup/issues/241)) ([7ab5c32](https://github.com/routup/routup/commit/7ab5c32b67192d63a050be3b74f3b02fdbe11aba))
* **deps:** bump zod from 3.19.1 to 3.20.0 ([0a92156](https://github.com/routup/routup/commit/0a9215612fd3c66a2a2659e8b8dd326cf654cfad))
* **deps:** bump zod from 3.20.0 to 3.20.2 ([263a600](https://github.com/routup/routup/commit/263a600f634d95d78a2f3276ab34cfced9f634db))
* **deps:** bump zod from 3.20.2 to 3.20.3 ([#133](https://github.com/routup/routup/issues/133)) ([386fec6](https://github.com/routup/routup/commit/386fec6ec9f1415f832e71bc971178af5694adae))
* **deps:** bump zod from 3.20.3 to 3.20.6 ([#135](https://github.com/routup/routup/issues/135)) ([c575c2f](https://github.com/routup/routup/commit/c575c2f1a210b310f81f7c3a57289b8158925418))
* **deps:** bump zod from 3.20.6 to 3.21.4 ([#174](https://github.com/routup/routup/issues/174)) ([356df0f](https://github.com/routup/routup/commit/356df0ff13e2378fc5961e371c63fb90b76aff4b))
* **deps:** updated linting & tsconfig preset ([269685d](https://github.com/routup/routup/commit/269685d395bcb46ec71430b284c7a8a9ca363063))
* export is-file-url ([fabe1fd](https://github.com/routup/routup/commit/fabe1fd008bcab1a8391acef5cd3b24ebc7b15ba))
* move is-object util ([1060f66](https://github.com/routup/routup/commit/1060f668316f1edecc629d1eb255a245486381c5))
* peer-dependency definition for trapi/swagger ([b2c374c](https://github.com/routup/routup/commit/b2c374c5785bd39ec11b8e0da79755f5390880c1))
* peer-dependency reference ([243552b](https://github.com/routup/routup/commit/243552b1e1982237fed259045fd88cfc565d9991))
* prefix node modules imports with node: ([a45055a](https://github.com/routup/routup/commit/a45055a15d09e4e299c6772ff2d385f9f62468ad))
* **prometheus:** capture duration for both metrics in sec ([8458cd3](https://github.com/routup/routup/commit/8458cd387cacc750119d84cff2be7645e171777f))
* rename decorator meta fn parameter ([be47a68](https://github.com/routup/routup/commit/be47a6867dc7eaa3196ad83b39d1b7c987a00def))
* renamed getRequestIp to getRequestIP ([8bf44c9](https://github.com/routup/routup/commit/8bf44c9de5bbbeaab03bbafd761f3ccd242487fe))
* **routup:** add missing export + minor README.md fix ([29e3905](https://github.com/routup/routup/commit/29e39052ced2de1783af2ffa16ef95f26b4c5fb0))
* **routup:** add missing handler export ([596b76c](https://github.com/routup/routup/commit/596b76c1c318acf9a5dc1b52410b3eaffe27776b))
* **routup:** add missing res helper exports ([b78e4af](https://github.com/routup/routup/commit/b78e4af3ef228f893b44c8e68d2cfd2d6722ff4f))
* **routup:** add tiny acepted & created response send helpers ([afa4297](https://github.com/routup/routup/commit/afa429757602a42991f7061c28ceabb4260dc1d6))
* **routup:** enhance patch matching for route methods ([188e07a](https://github.com/routup/routup/commit/188e07ab00eb65ee69a97391e436cee017925f25))
* **routup:** handle thrown route middleware error correctly ([43354cb](https://github.com/routup/routup/commit/43354cba99ff1c24f91f3d734e9c1b6170996532))
* **routup:** only timeout request if options is set ([e806d92](https://github.com/routup/routup/commit/e806d92f32c253490b6aeaa6f67bce321f663557))
* **routup:** process handler execution output ([f6d14cb](https://github.com/routup/routup/commit/f6d14cb5e9a7f267a93e382d0b130c66ffca0db2))
* **routup:** remove unnecessary import statement ([50b7069](https://github.com/routup/routup/commit/50b706933d17113a9158183c4b86d6ba6301149f))
* **routup:** set 400 (instead 500) status-code if handler throws error ([9d8d509](https://github.com/routup/routup/commit/9d8d509f3cfc0333525efb57d8721a2f0883d3e9))
* **routup:** use case-sensitive option for path matcher ([e8af7e4](https://github.com/routup/routup/commit/e8af7e4c16e44240862c185d12aee1e06c1a68b9))
* **routup:** use static error option constants ([109da37](https://github.com/routup/routup/commit/109da379286b81dc7e8ca1e63c7103119fa8a027))
* **static:** add missing return statement ([85cfe01](https://github.com/routup/routup/commit/85cfe01a7f2f4c10199394cd5eb56839ab28cacb))
* **static:** minor fix for etag check ([ce21ec2](https://github.com/routup/routup/commit/ce21ec2fd7264c116c99d773c73caeaf12bbdbae))
* **static:** minor pattern match issues + uri decoding ([f2d2fd2](https://github.com/routup/routup/commit/f2d2fd26c3da6ee8ac9f10e90ff170b5fb6ebbc5))
* **swager:** remove console import ([93f0d8e](https://github.com/routup/routup/commit/93f0d8e1aa621dd85e8b1ebf98fc38c8d3946578))
* **swagger:** assets path resolution ([84b62b8](https://github.com/routup/routup/commit/84b62b8e643b243eaf216c2ce4731f605ce22cf4))
* **urf:** nested routing + added few test cases ([53d26c0](https://github.com/routup/routup/commit/53d26c00591752fa5187a304e65626aa8c84cffe))
* use sub-package for eslint configuration ([26e8546](https://github.com/routup/routup/commit/26e8546e81729ed75a1e6bc142b92252c23f0b2d))


### Features

* add cache & cookie helper ([b20c6f2](https://github.com/routup/routup/commit/b20c6f2f838e7fbf9cb971294135cd3150675de3))
* add static-middleware plugin ([ae633a1](https://github.com/routup/routup/commit/ae633a18530a236257780c0a4bffc926f93381a1))
* add swagger generator for api endpoints ([c8ff8a7](https://github.com/routup/routup/commit/c8ff8a78c4e0e8b6399db567ce8b882bac2c1e83))
* **body:** add body use & set helper ([a7017b7](https://github.com/routup/routup/commit/a7017b7118f5fe215641b0e7d6c841b5fa2b7b4f))
* **body:** add expermintal decorator support ([accf1fd](https://github.com/routup/routup/commit/accf1fd518fd301705175545070c7a2a185b2b99))
* bump version ([4d3fce2](https://github.com/routup/routup/commit/4d3fce2941ce56fa86dc789b81021fffb4a5424c))
* **cookie:** add expermintal decorator support ([5af6a50](https://github.com/routup/routup/commit/5af6a5015cd743dff5cabe3f10f7fdcfe1dd4a58))
* **core:** allow range specification for file streaming ([42e93a4](https://github.com/routup/routup/commit/42e93a4f0825909a5c41c1d74e7a251b3257a048))
* create cjs & esm bundle ([5c13568](https://github.com/routup/routup/commit/5c135687d9dc6e7c38905d8e742029064454ab43))
* make request-handler optional for cookie- & query-plugin ([ac07d25](https://github.com/routup/routup/commit/ac07d2592a16de1dafaa5d78b9ba805e3a5d3da9))
* merge core & routup package ([45c32fb](https://github.com/routup/routup/commit/45c32fb839cd345b6c79fe3b33a424ffd4eee830))
* minor internal api changes ([83b46e5](https://github.com/routup/routup/commit/83b46e5f2d09bf58ced2e9e8dc9a8637106746b7))
* new decorator(s) package/plugin ([511524c](https://github.com/routup/routup/commit/511524c854f5cdb7222b4cdea2a252a57c2007d1))
* prefix node module imports + replaced smob is-object with local implementation ([70a1a21](https://github.com/routup/routup/commit/70a1a219737fa26224e5494cf74d548712362ea4))
* **prometheus:** initialized new prometheus plugin ([d41c7ad](https://github.com/routup/routup/commit/d41c7ad82de422e6e6d07da3308cf53ca8078ea8))
* **query:** add expermintal decorator support ([776c78a](https://github.com/routup/routup/commit/776c78acc2e7166747bd4e4eb6a78b825dd798f1))
* **rate-limit-redis:** initial release ([5442233](https://github.com/routup/routup/commit/5442233bfe9ff40419a0b281b934549bb6cc945d))
* **rate-limit:** better options type naming ([bae4288](https://github.com/routup/routup/commit/bae4288aab78a9f600317f4a89dcf59740475c0b))
* **rate-limit:** new package for rate-limit ([7d1c2da](https://github.com/routup/routup/commit/7d1c2dab5826f8bc1d251bef323e5bd93ebf3a77))
* replaced rollup,esbuild & ts-jest with swc ([eec4671](https://github.com/routup/routup/commit/eec46710781894532b9be0b0b9d1b911f0c7e937))
* **routup:** add experimental decroator support ([6c00303](https://github.com/routup/routup/commit/6c00303c25dd06248057d9b98bee7b3e855c1c94))
* **routup:** add request hostname helper fn ([556a79a](https://github.com/routup/routup/commit/556a79a8b6c318565a2e9ffd1b3906faa15b3edb))
* **routup:** add request ip helper fn ([70cdf12](https://github.com/routup/routup/commit/70cdf120fb6db7efb688f716dedb41e5553bbcd8))
* **routup:** add request protocol helper fn ([4516174](https://github.com/routup/routup/commit/451617480ec3991412b76b1e0bb481627c231f61))
* **routup:** add support for head & options requests ([9dd0010](https://github.com/routup/routup/commit/9dd001049f2b2861aa1c6764dcaca560db243d50))
* **routup:** better naming & splitting for request header helpers ([2883c68](https://github.com/routup/routup/commit/2883c681e9828897ec4426fcad2e47827a0b90d5))
* **routup:** enhanced config container + add validations ([8d9cb7f](https://github.com/routup/routup/commit/8d9cb7fe9769d04bd779eb42d6b1bc5facbeeb0d))
* **routup:** global config container to manage options ([208be22](https://github.com/routup/routup/commit/208be2279d1cb6b6877417e133a2b20bc8314793))
* **routup:** use set-immediate to increase concurrent connections ([c240659](https://github.com/routup/routup/commit/c24065952c8c9bf4c804e5c87924166064a9f9ed))
* serve swagger ui template on paths with no trail slash ([da780dd](https://github.com/routup/routup/commit/da780dd4b424a2a11311fa04dfe1d3e4cdb8abc8))
* **static:** ignore-pattern option to prevent serving specific files ([2d4ed0c](https://github.com/routup/routup/commit/2d4ed0ca6cdd82671e0d26a6ca33b2fb9ffaa9de))
* **static:** optimized file scanning ([dd55bbd](https://github.com/routup/routup/commit/dd55bbdee65d793c8cb71bfaed6e6b0f9b6263bd))
* **swagger:** avoid import of swagger-ui-dist ([f0066fe](https://github.com/routup/routup/commit/f0066fe03e00405fb7a1c6039ad572e9c8d4621a))
* **swagger:** initialise project + ui submodule ([48c4944](https://github.com/routup/routup/commit/48c4944241a42a49f0ff2e530b5f875e09470ed9))
* **swagger:** remove resolve-package-path dependency ([d3df1b7](https://github.com/routup/routup/commit/d3df1b77b3d7edd367bdaf7c1efedff02fb782ab))
* use rollup + swc for transpiling and bundle code for esm/cjs ([aeabf06](https://github.com/routup/routup/commit/aeabf06d2372f315bdbe33546ea5dacb74ce6d9d))


### BREAKING CHANGES

* Public API changed
