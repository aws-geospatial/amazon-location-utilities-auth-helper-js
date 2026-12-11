# 1.3.4

- Bumped fast-xml-parser and @aws-sdk/xml-builder [#120](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/120)
- Resolved security vulnerabilities in dependencies [#103](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/103), [#106](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/106), [#108](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/108), [#116](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/116), [#119](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/119)
- Bumped several development dependencies, including shell-quote, markdown-it, brace-expansion, cross-spawn, @babel/core and vite [#95](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/95), [#96](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/96), [#99](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/99), [#100](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/100), [#101](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/101), [#104](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/104), [#105](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/105), [#107](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/107), [#109](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/109), [#110](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/110), [#111](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/111), [#112](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/112), [#113](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/113), [#114](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/114), [#115](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/115), [#117](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/117), [#118](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/118), [#121](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/121)
- Fixed incorrect package names in README examples [#98](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/98)

# 1.3.3

### ✨ 🐞 Bug fixes

- Added identity pool ID validation to ensure IDs follow the expected `region:guid` format [#93](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/93)
- Updated minimum Node.js version requirement from 16.x to 20.x [#93](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/93)

# 1.3.2

- Bumped picomatch from 2.3.1 to 2.3.2 [#87](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/87)
- Bumped yaml from 2.7.1 to 2.8.3 [#88](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/88)
- Bumped brace-expansion from 1.1.12 to 1.1.13 [#89](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/89)
- Bumped fast-xml-parser and @aws-sdk/xml-builder [#90](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/90)

# 1.3.1

- Bumped fast-xml-parser and @aws-sdk/xml-builder [#75](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/75), [#81](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/81), [#85](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/85)
- Bumped ajv from 6.12.6 to 6.14.0 [#76](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/76)
- Bumped rollup from 4.40.2 to 4.59.0 [#78](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/78)
- Bumped minimatch from 3.1.2 to 3.1.5 [#80](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/80)
- Bumped flatted from 3.3.3 to 3.4.2 [#82](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/82), [#84](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/84)

# 1.3.0

### ✨ Features and improvements

- Added support for `withCredentialProvider` method, allowing users to provide custom credential providers for authentication [#73](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/73)

# 1.2.5

- Bumped fast-xml-parser and @aws-sdk/credential-providers [#69](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/69)
- Bumped diff from 4.0.2 to 4.0.4 [#68](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/68)
- Bumped js-yaml from 3.14.1 to 3.14.2 [#67](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/67)

# 1.2.4

- Several dependency version updates

# 1.2.3

- Several dependency version updates
- Updated brace-expansion to latest patched version to fix security vulnerability [#58] (https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/58)
- Added permissions at the root level to ensure that the workflow does not inadvertently gain unnecessary write permissions [#57](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/57)

# 1.2.2

### ✨ Features and improvements

- Updated all dependencies to latest versions as part of resolving @smithy/core conflict [#55](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/55)

# 1.2.1

### ✨ Features and improvements

- Extended map authentication support to handle dual-stack endpoints [#52](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/52)

# 1.2.0

### ✨ Features and improvements

- Added support for Amazon Cognito when using standalone Maps SDK URLs [#48](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/48)
- Modified `withAPIKey` API to be used synchronously [#49](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/49)

# 1.1.0

### ✨ Features and improvements

- Added support for new standalone Maps, Places, and Routes SDKs
- Added optional region field to the withAPIKey method
- Added `getClientConfig()` method that can be used when constructing all supported clients (new Maps/Places/Routes clients + LocationClient)
- Updated README with usage examples for all the new clients

# 1.0.7

### ✨ Features and improvements

- Refined the transform interceptor to only match Amazon Location Service URLs [#39](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/39)

### 🐞 Bug fixes

- Dependency updates for security fix [#40](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/40)

# 1.0.6

### ✨ Features and improvements

- Reduced dependencies size [#29](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/issues/29)

# 1.0.5

### ✨ Features and improvements

- Extended withIdentityPoolId signature to allow usage of authenticated identities [#30](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/30)
- Dependabot updates to dependencies [#33](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/33)

# 1.0.4

### ✨ Features and improvements

- Added an empty credentials config value withAPIKey [#31](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/31)
- Improved README documentation

# 1.0.3

### ✨ Features and improvements

- Improved browser bundling [#22](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/22)
- Dependabot updates to dependencies [#26](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/26), [#27](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/27)

# 1.0.2

### ✨ 🐞 Bug fixes

- Fixed URL signing for maps when using Cognito [#24](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/24)

# 1.0.1

### ✨ Features and improvements

- Improved version references in README [#18](https://github.com/aws-geospatial/amazon-location-utilities-auth-helper-js/pull/18)

# 1.0.0

### ✨ Features and improvements

- Initial release
