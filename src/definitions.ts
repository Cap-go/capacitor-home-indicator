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
   * On Android, this hides the system navigation bars via WindowInsets for an immersive
   * full-screen experience. Not implemented on web.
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
   * Not implemented on web.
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
   * Returns the current visibility state on iOS and Android.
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
