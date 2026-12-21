/**
 * Capacitor Home Indicator Plugin for controlling home indicator visibility on iOS and navigation bar visibility on Android.
 * On iOS, this controls the horizontal home bar at the bottom of devices without a physical home button. On Android, this controls the system navigation bars.
 *
 * @since 0.0.1
 */
export interface HomeIndicatorPlugin {
  /**
   * Hide the home indicator on iOS and navigation bars on Android.
   *
   * On iOS, this visually hides the home indicator bar until the user swipes up.
   * On Android 11+ (API 30+), this hides the system navigation bars (not the status bar)
   * via `WindowInsetsController` with transient swipe-to-show behavior. On Android 8 to 10
   * (API 26 to 29), it sets `View.SYSTEM_UI_FLAG_HIDE_NAVIGATION` without an immersive flag,
   * so user interaction can restore the navigation bar. On web, resolves without effect.
   *
   * @returns Promise that resolves when the home indicator is hidden
   * @throws Error if hiding the indicator fails
   * @since 0.0.1
   * @example
   * ```typescript
   * await HomeIndicator.hide();
   * ```
   */
  hide(): Promise<void>;

  /**
   * Show the home indicator on iOS and navigation bars on Android.
   *
   * Restores the default iOS home indicator visibility and Android system navigation bars.
   * On Android 8 to 10 (API 26 to 29), this clears only the decor view's
   * `View.SYSTEM_UI_FLAG_HIDE_NAVIGATION` flag, so if another view still requests hiding the
   * navigation bar, the bar can remain hidden. On web, resolves without effect.
   *
   * @returns Promise that resolves when the home indicator is shown
   * @throws Error if showing the indicator fails
   * @since 0.0.1
   * @example
   * ```typescript
   * await HomeIndicator.show();
   * ```
   */
  show(): Promise<void>;

  /**
   * Check whether the home indicator (iOS) or navigation bar (Android) is currently hidden.
   *
   * On iOS, returns the stored `hide()`/`show()` preference set through the plugin rather than
   * live observed bar visibility after a user swipe. On Android 11+ (API 30+), reads navigation
   * bar visibility from the decor view's root window insets. On Android 8 to 10 (API 26 to 29),
   * reads only the decor view's requested `View.SYSTEM_UI_FLAG_HIDE_NAVIGATION` flag rather than
   * combined window visibility, so it can return `{ hidden: false }` if another view hides the
   * navigation bar while the decor view's flag is clear. On web, resolves with the fixed value
   * `{ hidden: true }` rather than observed visibility.
   *
   * @returns Promise that resolves with an object containing the hidden status
   * @throws Error if checking the status fails
   * @since 0.0.1
   * @example
   * ```typescript
   * const { hidden } = await HomeIndicator.isHidden();
   * if (hidden) {
   *   console.log('Home indicator is hidden');
   * } else {
   *   console.log('Home indicator is visible');
   * }
   * ```
   */
  isHidden(): Promise<{ hidden: boolean }>;

  /**
   * Get the native Capacitor plugin version.
   *
   * @returns Promise that resolves with the plugin version
   * @throws Error if getting the version fails
   * @since 0.0.1
   * @example
   * ```typescript
   * const { version } = await HomeIndicator.getPluginVersion();
   * console.log('Plugin version:', version);
   * ```
   */
  getPluginVersion(): Promise<{ version: string }>;
}
