/**
 * Catppuccin for DeepSeek Harness Web.
 *
 * The host theme service exposes two extension points: `register()` for a new
 * theme id, and `overrideTokens(source, tokens)` for a palette layer stacked on
 * top of the active theme. A registered id is neither listed in Settings nor
 * persisted (the durable preference schema only accepts light/dark/system), so
 * this bundle uses an override layer instead: the user keeps choosing Light,
 * Dark, or System in Settings > General > Appearance, and Catppuccin Latte
 * paints light mode while Catppuccin Mocha paints dark mode.
 *
 * Every override value is a `{ light, dark }` pair, as the service requires.
 * Values are alias/specific-layer colors plus the syntax (shiki) and onboarding
 * tokens, so the palette is complete without touching the static design ramp
 * that components read directly for artwork.
 */

window.__ModuleLoader__.load({
  id: '@local/catppuccin-theme',
  factory() {
    /** Catppuccin Latte (light). */
    const LATTE = {
      rosewater: '#dc8a78',
      flamingo: '#dd7878',
      pink: '#ea76cb',
      mauve: '#8839ef',
      red: '#d20f39',
      maroon: '#e64553',
      peach: '#fe640b',
      yellow: '#df8e1d',
      green: '#40a02b',
      teal: '#179299',
      sky: '#04a5e5',
      sapphire: '#209fb5',
      blue: '#1e66f5',
      lavender: '#7287fd',
      text: '#4c4f69',
      subtext1: '#5c5f77',
      subtext0: '#6c6f85',
      overlay2: '#7c7f93',
      overlay1: '#8c8fa1',
      overlay0: '#9ca0b0',
      surface2: '#acb0be',
      surface1: '#bcc0cc',
      surface0: '#ccd0da',
      base: '#eff1f5',
      mantle: '#e6e9ef',
      crust: '#dce0e8',
    }

    /** Catppuccin Mocha (dark). */
    const MOCHA = {
      rosewater: '#f5e0dc',
      flamingo: '#f2cdcd',
      pink: '#f5c2e7',
      mauve: '#cba6f7',
      red: '#f38ba8',
      maroon: '#eba0ac',
      peach: '#fab387',
      yellow: '#f9e2af',
      green: '#a6e3a1',
      teal: '#94e2d5',
      sky: '#89dceb',
      sapphire: '#74c7ec',
      blue: '#89b4fa',
      lavender: '#b4befe',
      text: '#cdd6f4',
      subtext1: '#bac2de',
      subtext0: '#a6adc8',
      overlay2: '#9399b2',
      overlay1: '#7f849c',
      overlay0: '#6c7086',
      surface2: '#585b70',
      surface1: '#45475a',
      surface0: '#313244',
      base: '#1e1e2e',
      mantle: '#181825',
      crust: '#11111b',
    }

    /** One token value for both color schemes. */
    const pair = (light, dark) => ({ light, dark })

    /** `color-mix` shorthand: `percent` of `color` over `base`. */
    const mix = (color, percent, base = 'transparent') =>
      `color-mix(in srgb, ${color} ${percent}%, ${base})`

    /** Alias-token overrides, grouped by the surface they paint. */
    const TOKENS = {
      // Surfaces -----------------------------------------------------------------
      '--dsw-alias-bg-base': pair(LATTE.base, MOCHA.base),
      '--dsw-alias-bg-document-preview': pair(LATTE.mantle, MOCHA.crust),
      '--dsw-alias-label-document-preview': pair(LATTE.subtext0, MOCHA.subtext0),
      '--dsw-alias-bg-document-selection': pair(
        mix(LATTE.blue, 35), mix(MOCHA.blue, 35),
      ),
      '--dsw-alias-bg-layer-1': pair('#f7f8fa', '#232434'),
      '--dsw-alias-bg-layer-2': pair('#ffffff', '#2a2b3d'),
      '--dsw-alias-bg-layer-3': pair('#ffffff', MOCHA.surface0),
      '--dsw-alias-bg-mask-1': pair('rgba(17, 17, 27, 0.24)', 'rgba(17, 17, 27, 0.5)'),
      '--dsw-alias-bg-mask-2': pair('rgba(17, 17, 27, 0.12)', 'rgba(17, 17, 27, 0.2)'),
      '--dsw-alias-bg-mask-3': pair('rgba(17, 17, 27, 0.48)', 'rgba(17, 17, 27, 0.48)'),
      '--dsw-alias-bg-mask-photo': pair('rgba(17, 17, 27, 0.88)', 'rgba(17, 17, 27, 0.88)'),
      '--dsw-alias-bg-mask-drop': pair('rgba(239, 241, 245, 0.7)', 'rgba(24, 24, 37, 0.7)'),
      '--dsw-alias-bg-module-platform': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-alias-bg-multi-select': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-alias-bg-overlay': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-alias-bg-skeleton': pair(mix(LATTE.text, 6), mix(MOCHA.text, 8)),

      // Borders ------------------------------------------------------------------
      '--dsw-alias-border-inverted2': pair('rgba(239, 241, 245, 0)', 'rgba(239, 241, 245, 0.08)'),
      '--dsw-alias-border-inverted': pair('rgba(239, 241, 245, 0)', 'rgba(239, 241, 245, 0.06)'),
      '--dsw-alias-border-l1': pair('rgba(76, 79, 105, 0.1)', 'rgba(205, 214, 244, 0.08)'),
      '--dsw-alias-border-l2-darkmode-thin': pair('rgba(76, 79, 105, 0.12)', 'rgba(205, 214, 244, 0.08)'),
      '--dsw-alias-border-l2': pair('rgba(76, 79, 105, 0.16)', 'rgba(205, 214, 244, 0.14)'),
      '--dsw-alias-border-l3': pair('rgba(76, 79, 105, 0.2)', 'rgba(205, 214, 244, 0.18)'),
      '--dsw-alias-border-l4': pair('rgba(76, 79, 105, 0.26)', 'rgba(205, 214, 244, 0.24)'),
      '--dsw-alias-border-selected': pair(LATTE.lavender, MOCHA.lavender),

      // Brand and buttons --------------------------------------------------------
      '--dsw-alias-brand-primary-invert': pair(LATTE.base, MOCHA.crust),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-brand-primary': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-brand-text': pair(LATTE.text, MOCHA.text),
      '--dsw-alias-button-contrast-fill': pair(LATTE.text, MOCHA.text),
      '--dsw-alias-button-elevated-fill': pair('#ffffff', MOCHA.surface0),
      '--dsw-alias-button-floating-fill': pair('#ffffff', '#2a2b3d'),
      '--dsw-alias-button-floating-hover': pair('#f7f8fa', MOCHA.surface0),
      '--dsw-alias-button-ghost-active-border': pair(LATTE.overlay0, MOCHA.overlay0),
      '--dsw-alias-button-ghost-active-fill': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-alias-button-ghost-active-hover': pair(LATTE.mantle, MOCHA.surface1),
      '--dsw-alias-button-info-fill': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-button-info-hover': pair('#4a86f7', MOCHA.lavender),
      '--dsw-alias-button-primary-dimmed': pair(LATTE.crust, MOCHA.surface1),
      '--dsw-alias-button-primary-fill': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-button-primary-hover': pair('#1a5be0', MOCHA.lavender),
      '--dsw-alias-button-tool-bar-fill-invisible': pair('rgba(17, 17, 27, 0.36)', 'rgba(17, 17, 27, 0.36)'),
      '--dsw-alias-button-tool-bar-fill': pair('rgba(69, 71, 90, 0.5)', 'rgba(88, 91, 112, 0.5)'),
      '--dsw-alias-button-tool-bar-hover': pair('rgba(69, 71, 90, 0.6)', 'rgba(88, 91, 112, 0.6)'),

      // Cards and charts ---------------------------------------------------------
      '--dsw-alias-card-fill': pair('#f7f8fa', '#232434'),
      '--dsw-alias-card-fill-hover': pair(LATTE.base, '#2a2b3d'),
      '--dsw-alias-card-tile-fill': pair(mix('#ffffff', 55), mix(MOCHA.text, 5)),
      '--dsw-alias-chart-messages': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-chart-system': pair(LATTE.overlay0, MOCHA.overlay0),
      '--dsw-alias-chart-tools': pair(LATTE.mauve, MOCHA.mauve),

      // Hover cards (dark in both palettes) --------------------------------------
      '--dsw-alias-hovercard-bg': pair(MOCHA.surface0, MOCHA.surface0),
      '--dsw-alias-hovercard-label-primary': pair(LATTE.base, MOCHA.text),
      '--dsw-alias-hovercard-label-secondary': pair(LATTE.surface0, MOCHA.subtext1),
      '--dsw-alias-hovercard-label-tertiary': pair(LATTE.overlay0, MOCHA.subtext0),
      '--dsw-alias-hovercard-state-done': pair(LATTE.mauve, MOCHA.mauve),
      '--dsw-alias-hovercard-state-error': pair(LATTE.red, MOCHA.red),

      // Illustration artwork -----------------------------------------------------
      '--dsw-alias-illustration-background': pair(LATTE.mantle, '#232434'),
      '--dsw-alias-illustration-backing': pair(LATTE.surface0, MOCHA.surface0),
      '--dsw-alias-illustration-detail': pair(LATTE.surface1, MOCHA.surface1),
      '--dsw-alias-illustration-surface': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-alias-illustration-inset': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-alias-illustration-shadow': pair(LATTE.crust, MOCHA.surface0),

      // Interactive washes -------------------------------------------------------
      '--dsw-alias-interactive-bg-active': pair('rgba(76, 79, 105, 0.12)', 'rgba(205, 214, 244, 0.14)'),
      '--dsw-alias-interactive-bg-hover-accent': pair('rgba(76, 79, 105, 0.16)', 'rgba(205, 214, 244, 0.22)'),
      '--dsw-alias-interactive-bg-hover-danger': pair('rgba(210, 15, 57, 0.08)', 'rgba(243, 139, 168, 0.15)'),
      '--dsw-alias-interactive-bg-hover-solid': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-alias-interactive-bg-hover': pair('rgba(76, 79, 105, 0.07)', 'rgba(205, 214, 244, 0.08)'),

      // JSON tree ----------------------------------------------------------------
      '--dsw-alias-json-tree-hover': pair('rgba(76, 79, 105, 0.04)', 'rgba(205, 214, 244, 0.05)'),
      '--dsw-alias-json-tree-icon': pair(LATTE.subtext0, MOCHA.overlay2),
      '--dsw-alias-json-tree-keyword': pair(LATTE.mauve, MOCHA.mauve),
      '--dsw-alias-json-tree-number': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-json-tree-property': pair(LATTE.sapphire, MOCHA.sapphire),
      '--dsw-alias-json-tree-punctuation': pair(LATTE.text, MOCHA.text),
      '--dsw-alias-json-tree-string': pair('#2f7d1f', MOCHA.green),

      // Labels and links ---------------------------------------------------------
      '--dsw-alias-label-caption': pair(LATTE.overlay1, MOCHA.overlay0),
      '--dsw-alias-label-deep-diving': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-label-deep-diving-shimmer': pair(
        mix(LATTE.blue, 35, LATTE.base), mix(MOCHA.blue, 65, MOCHA.text),
      ),
      '--dsw-alias-label-dimmed': pair(LATTE.surface1, MOCHA.surface2),
      '--dsw-alias-label-on-color': pair('#ffffff', MOCHA.crust),
      '--dsw-alias-label-primary-bluish': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-label-primary-dimmed': pair(LATTE.text, MOCHA.text),
      '--dsw-alias-label-primary-foreground': pair(LATTE.base, MOCHA.base),
      '--dsw-alias-label-primary-inverted': pair('#ffffff', '#232434'),
      '--dsw-alias-label-primary': pair(LATTE.text, MOCHA.text),
      '--dsw-alias-label-secondary': pair(LATTE.subtext1, MOCHA.subtext1),
      '--dsw-alias-label-shimmer': pair(mix(LATTE.text, 30), mix('#eff1f5', 45)),
      '--dsw-alias-label-tertiary': pair(LATTE.subtext0, MOCHA.subtext0),
      '--dsw-alias-link': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-menu-icon': pair(LATTE.subtext1, MOCHA.text),

      // Markdown and code blocks -------------------------------------------------
      '--dsw-alias-markdown-citation': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-alias-markdown-code-block-banner': pair(LATTE.mantle, '#232434'),
      '--dsw-alias-markdown-code-block': pair(LATTE.mantle, MOCHA.mantle),
      '--dsw-alias-markdown-code-segment-selected': pair('#ffffff', MOCHA.surface0),
      '--dsw-alias-markdown-code-segment-unselected': pair(LATTE.crust, MOCHA.mantle),
      '--dsw-alias-markdown-inline-code': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-alias-markdown-placeholder': pair(LATTE.surface0, '#232434'),
      '--dsw-alias-markdown-tag': pair(LATTE.crust, MOCHA.surface0),

      // Scrollbars ---------------------------------------------------------------
      '--dsw-alias-scrollbar-bg-l1': pair(LATTE.surface0, MOCHA.surface1),
      '--dsw-alias-scrollbar-bg-l2': pair(LATTE.surface0, MOCHA.surface1),
      '--dsw-alias-scrollbar-hover-l1': pair(LATTE.surface1, MOCHA.surface2),
      '--dsw-alias-scrollbar-hover-l2': pair(LATTE.surface1, MOCHA.surface2),

      // Semantic states ----------------------------------------------------------
      '--dsw-alias-state-business-primary': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-state-business-tertiary': pair(
        mix(LATTE.blue, 12, LATTE.base), mix(MOCHA.blue, 18, MOCHA.mantle),
      ),
      '--dsw-alias-state-done-primary': pair(LATTE.mauve, MOCHA.mauve),
      '--dsw-alias-state-error-primary': pair(LATTE.red, MOCHA.red),
      '--dsw-alias-state-error-secondary': pair(LATTE.maroon, MOCHA.maroon),
      '--dsw-alias-state-idle-primary': pair(LATTE.surface0, MOCHA.surface2),
      '--dsw-alias-state-success-primary': pair(LATTE.green, MOCHA.green),
      '--dsw-alias-state-success-secondary': pair(LATTE.green, MOCHA.green),
      '--dsw-alias-state-success-tertiary': pair(
        mix(LATTE.green, 15, LATTE.base), mix(MOCHA.green, 16, MOCHA.mantle),
      ),
      '--dsw-alias-state-warn-label': pair('#b8740f', MOCHA.yellow),
      '--dsw-alias-state-warn-primary': pair(LATTE.yellow, MOCHA.yellow),
      '--dsw-alias-state-warn-secondary': pair(LATTE.peach, MOCHA.peach),
      '--dsw-alias-state-warn-tertiary': pair(
        mix(LATTE.yellow, 16, LATTE.base), mix(MOCHA.yellow, 16, MOCHA.mantle),
      ),
      '--dsw-alias-code-diff-added': pair(mix(LATTE.green, 10), mix(MOCHA.green, 12)),
      '--dsw-alias-code-diff-deleted': pair(mix(LATTE.red, 10), mix(MOCHA.red, 12)),
      '--dsw-alias-file-diff-added-bg': pair(
        mix(LATTE.green, 14, LATTE.base), mix(MOCHA.green, 14, MOCHA.base),
      ),
      '--dsw-alias-file-diff-added-gutter': pair(
        mix(LATTE.green, 8, LATTE.base), mix(MOCHA.green, 8, MOCHA.base),
      ),
      '--dsw-alias-file-diff-added-marker': pair(LATTE.green, MOCHA.green),
      '--dsw-alias-file-diff-deleted-bg': pair(
        mix(LATTE.red, 12, LATTE.base), mix(MOCHA.red, 14, MOCHA.base),
      ),
      '--dsw-alias-file-diff-deleted-gutter': pair(
        mix(LATTE.red, 6, LATTE.base), mix(MOCHA.red, 8, MOCHA.base),
      ),
      '--dsw-alias-file-diff-deleted-marker': pair(LATTE.red, MOCHA.red),

      // Overlays and notices -----------------------------------------------------
      '--dsw-alias-switch-thumb': pair('#ffffff', MOCHA.overlay1),
      '--dsw-alias-toast-action': pair(LATTE.sky, MOCHA.sky),
      '--dsw-alias-toast-bg': pair(MOCHA.surface0, MOCHA.surface0),
      '--dsw-alias-toast-label': pair(LATTE.base, MOCHA.text),
      '--dsw-alias-tooltip-bg': pair(MOCHA.surface0, MOCHA.surface0),
      '--dsw-alias-tooltip-key-bg': pair(
        'color-mix(in srgb, #313244, white 18%)',
        'color-mix(in srgb, #313244, white 18%)',
      ),
      '--dsw-alias-tooltip-label': pair(LATTE.base, MOCHA.text),
      '--dsw-alias-trajectory-accent': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-turn-trigger-bg': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-alias-turn-trigger-bg-hover': pair(LATTE.crust, MOCHA.surface1),

      // Feature-owned aliases ----------------------------------------------------
      '--dsw-specific-bubble-highlight': pair(LATTE.crust, MOCHA.surface1),
      '--dsw-specific-bubble': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-specific-file-upload-track': pair('rgba(17, 17, 27, 0.08)', 'rgba(17, 17, 27, 0.08)'),
      '--dsw-specific-guide-hero': pair(LATTE.surface0, MOCHA.surface1),
      '--dsw-specific-sidebar-right-flash': pair(LATTE.blue, MOCHA.text),
      '--dsw-specific-input-major': pair('#ffffff', '#2a2b3d'),
      '--dsw-specific-login-input': pair('#f7f8fa', MOCHA.mantle),
      '--dsw-menu-surface-fill': pair('rgba(255, 255, 255, 0.72)', 'rgba(24, 24, 37, 0.72)'),
      '--dsw-alias-menu-group-header-fill': pair('rgba(239, 241, 245, 0.94)', 'rgba(24, 24, 37, 0.94)'),
      '--dsw-specific-menu': pair('rgba(255, 255, 255, 0.72)', 'rgba(24, 24, 37, 0.72)'),
      '--dsw-specific-selector': pair(LATTE.mantle, MOCHA.surface0),
      '--dsw-specific-sidebar-fill': pair(LATTE.mantle, MOCHA.mantle),
      '--dsw-specific-sidebar-nav-item-active-accent': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-specific-sidebar-nav-item-active': pair(LATTE.crust, MOCHA.surface0),
      '--dsw-specific-tip': pair(LATTE.mantle, '#2a2b3d'),

      // macOS vibrancy sidebar (only read on darwin) ------------------------------
      '--dsw-specific-sidebar-glass-collapsed-fill': pair('transparent', 'rgba(205, 214, 244, 0.15)'),
      '--dsw-specific-sidebar-glass-collapsed-hover': pair('rgba(76, 79, 105, 0.07)', 'rgba(205, 214, 244, 0.08)'),
      '--dsw-specific-sidebar-glass-fill': pair('rgba(239, 241, 245, 0.55)', 'rgba(205, 214, 244, 0.15)'),
      '--dsw-specific-sidebar-glass-hover': pair('rgba(239, 241, 245, 0.3)', 'rgba(205, 214, 244, 0.2)'),
      '--dsw-specific-sidebar-tint': pair(
        'color-mix(in srgb, color-mix(in srgb, #e6e9ef 97%, #7287fd) 40%, transparent)',
        'color-mix(in srgb, #181825 50%, transparent)',
      ),
      '--dsw-specific-sidebar-wash-bottom': pair('rgba(203, 166, 247, 0.09)', 'rgba(203, 166, 247, 0.07)'),
      '--dsw-specific-sidebar-wash-bottom-clear': pair('rgba(203, 166, 247, 0)', 'rgba(203, 166, 247, 0)'),
      '--dsw-specific-sidebar-wash-top': pair('rgba(114, 135, 253, 0.1)', 'rgba(114, 135, 253, 0.08)'),
      '--dsw-specific-sidebar-wash-top-clear': pair('rgba(114, 135, 253, 0)', 'rgba(114, 135, 253, 0)'),

      // Onboarding ---------------------------------------------------------------
      '--dsw-alias-onboarding-accent': pair(LATTE.blue, MOCHA.blue),
      '--dsw-alias-onboarding-card-fill': pair(
        mix(LATTE.base, 80), mix(MOCHA.mantle, 80),
      ),
      '--dsw-alias-onboarding-secondary-fill': pair('#ffffff', MOCHA.surface0),
      '--dsw-alias-onboarding-checkbox-border': pair(
        mix(LATTE.text, 25), 'rgba(205, 214, 244, 0.16)',
      ),
      '--dsw-gradient-onboarding-violet-stops': pair(
        '#8839ef 33%, #7287fd 51%, #b4befe 85%, #8839ef',
        '#cba6f7 33%, #b4befe 51%, #f5c2e7 85%, #cba6f7',
      ),
      '--dsw-gradient-onboarding-blue-stops': pair(
        '#1e66f5 19%, #209fb5 52%, #04a5e5 86%, #1e66f5',
        '#89b4fa 19%, #74c7ec 52%, #89dceb 86%, #89b4fa',
      ),
      '--dsw-gradient-onboarding-cyan-stops': pair(
        '#179299 21%, #04a5e5 51%, #89dceb 85%, #179299',
        '#94e2d5 21%, #89dceb 51%, #b4befe 85%, #94e2d5',
      ),

      // Syntax highlighting (shiki css-variables) --------------------------------
      '--shiki-token-constant': pair(LATTE.peach, MOCHA.peach),
      '--shiki-token-string': pair(LATTE.green, MOCHA.green),
      '--shiki-token-comment': pair(LATTE.overlay2, MOCHA.overlay0),
      '--shiki-token-keyword': pair(LATTE.mauve, MOCHA.mauve),
      '--shiki-token-parameter': pair(LATTE.maroon, MOCHA.maroon),
      '--shiki-token-function': pair(LATTE.blue, MOCHA.blue),
      '--shiki-token-string-expression': pair(LATTE.teal, MOCHA.teal),
      '--shiki-token-punctuation': pair(LATTE.subtext1, MOCHA.subtext1),
      '--shiki-token-link': pair(LATTE.sky, MOCHA.sky),
    }

    return {
      // The theme service must exist before the palette layers onto it.
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(
          () => ctx.theme.overrideTokens('catppuccin', TOKENS),
          'catppuccin: palette override',
        )
      },
    }
  },
})
