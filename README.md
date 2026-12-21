# Capacitor Home Indicator Plugin: Hide and Show the Home Bar

<a id="capgocapacitor-home-indicator"></a>

Hide or show the home indicator bar from your Capacitor app for immersive screens like video, games and kiosks.
`@capgo/capacitor-home-indicator` runs on **iOS** (home indicator) and **Android** (navigation bar and safe-area CSS variables; see MainActivity setup below). **Web** is not implemented. Use it in **Ionic** and plain **Capacitor** apps.

<a href="https://capgo.app/?ref=plugin_home_indicator"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-home-indicator" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_home_indicator">➡️ Get started for free</a></h2>
  <p>14-day free trial</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_home_indicator) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-home-indicator` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-home-indicator to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_home_indicator) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_home_indicator)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-home-indicator/main/assets/github-social-preview.png" alt="Capacitor Home Indicator plugin hide and show the iOS home bar in Ionic and Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Hide**: `hide()` hides the iOS home indicator (`prefersHomeIndicatorAutoHidden`) and Android navigation bars (`WindowInsetsController` on Android 11+ / API 30+, or `SYSTEM_UI_FLAG_HIDE_NAVIGATION` on API 26 to 29 where user interaction can restore the bar).
- **Show**: `show()` restores the home indicator on iOS and navigation bars on Android (on API 26 to 29, clears only the decor view's hide flag, so another view's hide request can still keep the bar hidden).
- **State**: `isHidden()` returns the stored `hide()`/`show()` request on iOS (not live observed visibility after a user swipe), root window insets navigation bar visibility on Android 11+ (API 30+), and the decor view's requested hide flag on API 26 to 29 (which can report `false` if another view hides the bar).
- **Android layout**: on Android 11+ (API 30+), injects `--safe-area-inset-bottom`, `--safe-area-inset-top`, `--safe-area-inset-left`, and `--safe-area-inset-right` for immersive fullscreen layouts.
- **Platforms**: iOS and Android native implementations. On web, `hide()` and `show()` resolve without effect and `isHidden()` resolves with the fixed value `{ hidden: true }` (they call `this.unimplemented(...)` without throwing). Android immersive fullscreen also needs the `MainActivity` and `styles.xml` changes below.

## Android

To be able to hide the home indicator on Android, you need to
update your `MainActivity.java` file to add the following code:

```java
// ...

import android.os.Build;
import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    void fixSafeArea() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        fixSafeArea();
    }
    // on resume
    @Override
    public void onResume() {
        super.onResume();
        fixSafeArea();
    }

    // on pause
    @Override
    public void onPause() {
        super.onPause();
        fixSafeArea();
    }
}
```

And the update styles.xml to add the following code:

```xml
        <item name="android:statusBarColor">
            @android:color/transparent
        </item>
```

## Documentation

Read the full [Capacitor Home Indicator plugin documentation](https://capgo.app/docs/plugins/home-indicator/) and [getting started guide](https://capgo.app/docs/plugins/home-indicator/getting-started/) on the Capgo docs.

## Capacitor version compatibility

<a id="compatibility"></a>

On Capacitor 8? See [Migrating from v8 to v9](#migrating-from-v8-to-v9).

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\* | v9.\*.\* | ✅ |
| v8.\*.\* | v8.\*.\* | On demand |
| v7.\*.\*       | v7.\*.\*                | On demand   |
| v6.\*.\*       | v6.\*.\*                | ❌          |
| v5.\*.\*       | v5.\*.\*                | ❌          |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (e.g., plugin v9 for Capacitor 9). Only the latest major version is actively maintained.

## Install the Capacitor Home Indicator plugin

<a id="install"></a>

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-home-indicator` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
bun add @capgo/capacitor-home-indicator
bunx cap sync
```

## Migrating from v8 to v9

<a id="migrating-from-v8-to-v9"></a>

v9 of `@capgo/capacitor-home-indicator` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-home-indicator@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Related & complementary Capgo plugins

- [`@capgo/capacitor-edge-to-edge`](https://github.com/Cap-go/capacitor-edge-to-edge) ([docs](https://capgo.app/docs/plugins/edge-to-edge/)) — Hiding and showing the iOS bottom home indicator (`hide`/`show`/`isHidden`) for fullscreen immersive views. iOS counterpart to `capacitor-navigation-bar`'s Android `hide`/`show`, complementing `capacitor-edge-to-edge`.
- [`@capgo/capacitor-navigation-bar`](https://github.com/Cap-go/capacitor-navigation-bar) ([docs](https://capgo.app/docs/plugins/navigation-bar/)) — Hide/show the bottom system bar on Android with `capacitor-navigation-bar` and on iOS with `capacitor-home-indicator`.

<!-- capgo-related-plugins:end -->

## Capacitor Home Indicator plugin API

<a id="api"></a>

<docgen-index>

* [`hide()`](#hide)
* [`show()`](#show)
* [`isHidden()`](#ishidden)
* [`getPluginVersion()`](#getpluginversion)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

Capacitor Home Indicator Plugin for controlling home indicator visibility on iOS and navigation bar visibility on Android.
On iOS, this controls the horizontal home bar at the bottom of devices without a physical home button. On Android, this controls the system navigation bars.

### hide()

```typescript
hide() => Promise<void>
```

Hide the home indicator on iOS and navigation bars on Android.

On iOS, this visually hides the home indicator bar until the user swipes up.
On Android 11+ (API 30+), this hides the system navigation bars (not the status bar)
via `WindowInsetsController` with transient swipe-to-show behavior. On Android 8 to 10
(API 26 to 29), it sets `View.SYSTEM_UI_FLAG_HIDE_NAVIGATION` without an immersive flag,
so user interaction can restore the navigation bar. On web, resolves without effect.

**Since:** 0.0.1

--------------------


### show()

```typescript
show() => Promise<void>
```

Show the home indicator on iOS and navigation bars on Android.

Restores the default iOS home indicator visibility and Android system navigation bars.
On Android 8 to 10 (API 26 to 29), this clears only the decor view's
`View.SYSTEM_UI_FLAG_HIDE_NAVIGATION` flag, so if another view still requests hiding the
navigation bar, the bar can remain hidden. On web, resolves without effect.

**Since:** 0.0.1

--------------------


### isHidden()

```typescript
isHidden() => Promise<{ hidden: boolean; }>
```

Check whether the home indicator (iOS) or navigation bar (Android) is currently hidden.

On iOS, returns the stored `hide()`/`show()` preference set through the plugin rather than
live observed bar visibility after a user swipe. On Android 11+ (API 30+), reads navigation
bar visibility from the decor view's root window insets. On Android 8 to 10 (API 26 to 29),
reads only the decor view's requested `View.SYSTEM_UI_FLAG_HIDE_NAVIGATION` flag rather than
combined window visibility, so it can return `{ hidden: false }` if another view hides the
navigation bar while the decor view's flag is clear. On web, resolves with the fixed value
`{ hidden: true }` rather than observed visibility.

**Returns:** <code>Promise&lt;{ hidden: boolean; }&gt;</code>

**Since:** 0.0.1

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version.

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

**Since:** 0.0.1

--------------------

</docgen-api>

### CSS Variables

You can use `--safe-area-inset-bottom` to make sure your content is not hidden by the home indicator
This variable is injected by the plugin for android.
It's useful if you set real fullscreen mode on android.
with :
```java
getWindow().setDecorFitsSystemWindows(false);
```


# Credits

This plugin was created originally for [Kick.com](https://kick.com) by [Capgo](https://capgo.app)