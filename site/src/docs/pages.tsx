import type { ComponentType, ReactNode } from 'react';
import { ColorsPage, CssClassesPage, IconsPage, TypographyPage } from './Foundations';
import { GettingStarted } from './GettingStarted';

export interface ExampleRef { id: string; title: string; description?: ReactNode; /** Render in an iframe of this height (shells, full pages). */ frame?: number }
/** [prop, type, default, description] */
export type PropRow = [string, string, string, ReactNode];
export interface PropTable { name: string; rows: PropRow[] }
export interface DocPage {
  slug: string; title: string; group: string; summary: ReactNode;
  /** Names imported from '@pipeville/ui'. */
  imports?: string[];
  examples?: ExampleRef[];
  props?: PropTable[];
  notes?: ReactNode;
  render?: ComponentType;
}

const children: PropRow = ['children', 'ReactNode', '—', 'Content.'];

export const PAGES: DocPage[] = [
  // ---------- Getting started ----------
  { slug: 'getting-started', title: 'Getting started', group: 'Overview', render: GettingStarted,
    summary: 'Install the package, import the styles once, and wrap the app in UIProvider.' },

  // ---------- Foundations ----------
  { slug: 'colors', title: 'Colors & tokens', group: 'Foundations', render: ColorsPage,
    summary: 'Porcelain is a set of CSS custom properties with light and dark values. Components only use these tokens, so the theme switches without re-rendering.' },
  { slug: 'typography', title: 'Typography', group: 'Foundations', render: TypographyPage,
    summary: 'Inter for interface text, IBM Plex Mono for codes, IDs and meta. A small, fixed type scale.' },
  { slug: 'icons', title: 'Icons', group: 'Foundations', render: IconsPage,
    summary: 'Inline stroke icons drawn on a 24px grid with a 1.8px stroke and round caps. They follow currentColor.' },
  { slug: 'css-classes', title: 'CSS classes', group: 'Foundations', render: CssClassesPage,
    summary: 'The classes behind the components are public too. Use them for markup that has no component yet: rows, key-value lists, chips, segmented controls, grid tables and panels.' },

  // ---------- Buttons ----------
  { slug: 'button', title: 'Button', group: 'Buttons', imports: ['Button'],
    summary: 'The primary action element, in four variants and three sizes. `busy` shows a spinner and blocks clicks while an action runs.',
    examples: [
      { id: 'button/Variants', title: 'Variants', description: 'Primary for the main action of a view, secondary for everything else, danger for destructive confirmations, ghost for low-emphasis inline actions.' },
      { id: 'button/Sizes', title: 'Sizes', description: 'Default (40px) for forms and cards, `sm` (34px) for headers and toolbars, `xs` (30px) inside section headers and rows.' },
      { id: 'button/States', title: 'Busy and disabled', description: 'Click the button: it stays busy for a moment, the way it would while a request runs.' },
      { id: 'button/WithIcons', title: 'With icons', description: 'Put an icon before the label. Icons size at 14px in small buttons.' },
      { id: 'button/Block', title: 'Full width', description: 'For the single action at the bottom of a card.' },
      { id: 'button/DangerSecondary', title: 'Secondary danger', description: 'A secondary button with the `danger` class: destructive but not the main action of the screen.' },
    ],
    props: [{ name: 'Button', rows: [
      ['variant', "'primary' | 'secondary' | 'danger' | 'ghost'", "'primary'", 'Visual style.'],
      ['size', "'sm' | 'xs'", '—', 'Smaller heights. Omit for the default 40px.'],
      ['block', 'boolean', 'false', 'Full width.'],
      ['busy', 'boolean', 'false', 'Shows a spinner, sets aria-busy and disables the button.'],
      ['type', "'button' | 'submit' | 'reset'", "'button'", 'Defaults to button, so it never submits a form by accident.'],
      ['…rest', 'ButtonHTMLAttributes', '—', 'Passed to the <button>.'],
    ] }] },
  { slug: 'button-link', title: 'ButtonLink', group: 'Buttons', imports: ['ButtonLink', 'buttonClass'],
    summary: 'A link that looks like a button. It renders through the link component given to UIProvider, so it navigates with your router.',
    examples: [
      { id: 'button/ButtonLinks', title: 'ButtonLink', description: 'Same variants and sizes as Button.' },
      { id: 'button/ButtonClass', title: 'buttonClass()', description: 'The class list on its own, for any element that should look like a button.' },
    ],
    props: [
      { name: 'ButtonLink', rows: [
        ['href', 'string', '—', 'Required. Passed to the link component.'],
        ['variant', "'primary' | 'secondary' | 'danger' | 'ghost'", "'primary'", 'Visual style.'],
        ['size', "'sm' | 'xs'", '—', 'Smaller heights.'],
        ['block', 'boolean', 'false', 'Full width.'],
      ] },
      { name: 'buttonClass(options)', rows: [
        ['variant', 'ButtonVariant', "'primary'", ''], ['size', 'ButtonSize', '—', ''], ['block', 'boolean', '—', ''], ['className', 'string', '—', 'Extra classes appended.'],
      ] },
    ] },
  { slug: 'icon-button', title: 'IconButton', group: 'Buttons', imports: ['IconButton'],
    summary: 'A square, borderless button for a single icon. `label` is required: it becomes the accessible name and the tooltip.',
    examples: [{ id: 'button/IconButtons', title: 'Icon buttons' }],
    props: [{ name: 'IconButton', rows: [
      ['label', 'string', '—', 'Required. aria-label, and the title unless `title` is given.'],
      ['children', 'ReactNode', '—', 'The icon.'],
      ['…rest', 'ButtonHTMLAttributes', '—', 'Passed to the <button>.'],
    ] }] },
  { slug: 'copy-button', title: 'CopyButton', group: 'Buttons', imports: ['CopyButton'],
    summary: 'Copies a value to the clipboard and confirms with a check for a moment. If the clipboard is blocked it shows an error toast.',
    examples: [
      { id: 'button/Copy', title: 'With a label' },
      { id: 'button/CopyIcon', title: 'Icon only', description: 'Next to a value, e.g. a client ID.' },
    ],
    props: [{ name: 'CopyButton', rows: [
      ['value', 'string', '—', 'Required. The text to copy.'],
      ['label', 'string', "'Copy'", 'Button text (or tooltip when icon only).'],
      ['variant', "'primary' | 'secondary'", "'secondary'", ''],
      ['size', "'sm' | 'xs'", '—', ''],
      ['iconOnly', 'boolean', 'false', 'Renders an IconButton.'],
      ['ariaLabel', 'string', '—', 'Accessible name when the label alone is ambiguous.'],
    ] }] },

  // ---------- Forms ----------
  { slug: 'field', title: 'Field', group: 'Forms', imports: ['Field'],
    summary: 'A labelled text input with optional hint, error and an aside on the label row. It wires up the id, aria-describedby and aria-invalid for you.',
    examples: [
      { id: 'form/FieldBasic', title: 'Basic' },
      { id: 'form/FieldHintError', title: 'Hint and error', description: 'The error replaces nothing: it sits above the hint and marks the input invalid.' },
      { id: 'form/FieldAside', title: 'Aside', description: 'Right-aligned on the label row, e.g. a "Forgot password?" link.' },
      { id: 'form/FieldVariants', title: 'Input classes', description: '`inputClass` takes `md` (38px), `sm` (34px) and `mono`. Read-only and disabled inputs sink into the background.' },
      { id: 'form/RawInputs', title: 'Select and textarea', description: 'There is no component for these yet: use the `.in` class directly.' },
    ],
    props: [{ name: 'Field', rows: [
      ['label', 'ReactNode', '—', 'Required.'],
      ['hint', 'ReactNode', '—', 'Help text below the input.'],
      ['error', 'ReactNode', '—', 'Error text; also sets aria-invalid.'],
      ['aside', 'ReactNode', '—', 'Right side of the label row.'],
      ['inputClass', 'string', '—', "Extra classes for the input: 'md', 'sm', 'mono'."],
      ['id', 'string', 'auto', 'Generated with useId when omitted.'],
      ['…rest', 'InputHTMLAttributes', '—', 'Passed to the <input>.'],
    ] }] },
  { slug: 'switch', title: 'Switch', group: 'Forms', imports: ['Switch'],
    summary: 'An on/off toggle for settings that apply right away. It is a checkbox with role="switch" underneath.',
    examples: [{ id: 'form/Switches', title: 'Switch in a row' }],
    props: [{ name: 'Switch', rows: [
      ['checked', 'boolean', '—', 'Required.'],
      ['onChange', '(value: boolean) => void', '—', 'Required.'],
      ['label', 'string', '—', 'Required accessible name (the switch has no visible label of its own).'],
      ['disabled', 'boolean', 'false', ''],
    ] }] },
  { slug: 'checkbox', title: 'Checkbox', group: 'Forms', imports: ['Checkbox'],
    summary: 'A checkbox with its label. Use it for confirmations and choices submitted with a form.',
    examples: [{ id: 'form/Checkboxes', title: 'Checkboxes' }],
    props: [{ name: 'Checkbox', rows: [
      ['children', 'ReactNode', '—', 'The label.'],
      ['className', 'string', '—', 'Classes for the <label>.'],
      ['…rest', 'InputHTMLAttributes', '—', 'Passed to the <input type="checkbox">.'],
    ] }] },

  // ---------- Feedback ----------
  { slug: 'alert', title: 'Alert', group: 'Feedback', imports: ['Alert', 'ErrorAlert', 'InlineError'],
    summary: 'Inline messages. Alert has four kinds; ErrorAlert formats a thrown value with the app’s errorMessage; InlineError is the quieter form for a single field or step.',
    examples: [
      { id: 'feedback/AlertKinds', title: 'Kinds', description: 'error, ok, info and warn. Error alerts use role="alert", the others role="status".' },
      { id: 'feedback/ErrorAlerts', title: 'ErrorAlert', description: 'Pass whatever was thrown. Renders nothing for a falsy error, so it can sit in the tree permanently.' },
      { id: 'feedback/InlineErrors', title: 'InlineError' },
    ],
    props: [
      { name: 'Alert', rows: [['kind', "'error' | 'ok' | 'info' | 'warn'", "'error'", ''], ['title', 'ReactNode', '—', 'Bold lead-in.'], children] },
      { name: 'ErrorAlert', rows: [['error', 'unknown', '—', 'Formatted with UIProvider’s errorMessage.']] },
      { name: 'InlineError', rows: [children] },
    ] },
  { slug: 'toast', title: 'Toast', group: 'Feedback', imports: ['useToast'],
    summary: 'Short confirmations at the bottom of the screen. Up to three at once; each disappears after a few seconds. UIProvider hosts them.',
    examples: [{ id: 'feedback/Toasts', title: 'useToast' }],
    props: [{ name: 'toast(message, kind?)', rows: [
      ['message', 'string', '—', ''],
      ['kind', "'ok' | 'err'", "'ok'", 'Errors are red and announced with role="alert".'],
    ] }] },
  { slug: 'spinner', title: 'Spinner', group: 'Feedback', imports: ['Spinner'],
    summary: 'A small spinner that inherits the text colour. Buttons show one when busy.',
    examples: [{ id: 'feedback/Spinners', title: 'Spinners' }],
    props: [{ name: 'Spinner', rows: [['label', 'string', '—', 'When set, the spinner is announced as a status with this name.']] }] },
  { slug: 'skeleton', title: 'Skeleton', group: 'Feedback', imports: ['Skeleton', 'SkeletonRows'],
    summary: 'Placeholders that keep the layout stable while data loads.',
    examples: [
      { id: 'feedback/Skeletons', title: 'Skeleton' },
      { id: 'feedback/SkeletonList', title: 'SkeletonRows', description: 'Avatar-and-two-lines rows for lists and tables.' },
    ],
    props: [
      { name: 'Skeleton', rows: [['w', 'number | string', "'100%'", 'Width.'], ['h', 'number', '14', 'Height in px.'], ['style', 'CSSProperties', '—', 'E.g. a radius for round placeholders.']] },
      { name: 'SkeletonRows', rows: [['rows', 'number', '4', ''], ['pad', 'string', "'12px 18px'", 'Row padding, to match the real rows.']] },
    ] },
  { slug: 'empty', title: 'Empty & LoadError', group: 'Feedback', imports: ['Empty', 'LoadError'],
    summary: 'Empty states for lists, and the same shape for a failed load with a retry.',
    examples: [
      { id: 'feedback/EmptyStates', title: 'Empty' },
      { id: 'feedback/LoadErrors', title: 'LoadError', description: 'Retry calls your loader again.' },
    ],
    props: [
      { name: 'Empty', rows: [['title', 'ReactNode', '—', 'Required.'], ['icon', 'ReactNode', '—', 'Shown in a soft tile.'], ['action', 'ReactNode', '—', 'A button under the text.'], children] },
      { name: 'LoadError', rows: [['error', 'unknown', '—', 'Formatted with errorMessage.'], ['onRetry', '() => void', '—', 'Shows a "Try again" button.'], ['title', 'ReactNode', "\"Couldn't load this\"", '']] },
    ] },

  // ---------- Overlays ----------
  { slug: 'dialog', title: 'Dialog', group: 'Overlays', imports: ['Dialog'],
    summary: 'A modal dialog rendered in a portal. It traps focus, closes on Escape and backdrop click, locks body scroll and gives focus back on close.',
    examples: [
      { id: 'overlay/DialogBasic', title: 'Basic' },
      { id: 'overlay/DialogForm', title: 'With a form', description: '`wide` for dialogs with more content. The first input gets focus.' },
    ],
    props: [{ name: 'Dialog', rows: [
      ['title', 'ReactNode', '—', 'Required. Labels the dialog.'],
      ['description', 'ReactNode', '—', 'Muted text under the title.'],
      ['children', 'ReactNode', '—', 'Body.'],
      ['footer', 'ReactNode', '—', 'Right-aligned buttons.'],
      ['onClose', '() => void', '—', 'Required. Escape, backdrop click.'],
      ['wide', 'boolean', 'false', '560px instead of 440px.'],
      ['labelledBy', 'string', '—', 'Use your own heading id instead of the title.'],
    ] }],
    notes: <>Buttons marked <code>data-close</code> are skipped when choosing the element to focus first.</> },
  { slug: 'confirm-dialog', title: 'ConfirmDialog', group: 'Overlays', imports: ['ConfirmDialog'],
    summary: 'A ready-made confirmation. onConfirm may be async: the confirm button stays busy, and if it throws, the error appears inside the dialog instead of closing it. Optionally asks for the password again.',
    examples: [
      { id: 'overlay/Confirm', title: 'Confirm' },
      { id: 'overlay/ConfirmDanger', title: 'Danger with password', description: 'The confirm button stays disabled until a password is typed. Any password but "porcelain" fails.' },
    ],
    props: [{ name: 'ConfirmDialog', rows: [
      ['title', 'ReactNode', '—', 'Required.'],
      ['description', 'ReactNode', '—', ''],
      ['confirmLabel', 'string', '—', 'Required.'],
      ['cancelLabel', 'string', "'Cancel'", ''],
      ['danger', 'boolean', 'false', 'Red confirm button.'],
      ['password', 'boolean', 'false', 'Adds a password field; its value is passed to onConfirm.'],
      ['passwordLabel', 'ReactNode', "'Confirm with your password'", ''],
      ['onConfirm', '(password: string) => Promise<void> | void', '—', 'Required. Throw to keep the dialog open with an error.'],
      ['onClose', '() => void', '—', 'Required.'],
      ['children', 'ReactNode', '—', 'Extra content above the password field.'],
    ] }] },
  { slug: 'user-menu', title: 'UserMenu', group: 'Overlays', imports: ['UserMenu', 'MenuItem', 'MenuSeparator'],
    summary: 'The avatar button and dropdown used in the top bar. It closes on outside click, Escape, or picking an item.',
    examples: [{ id: 'overlay/Menu', title: 'User menu', description: 'Open it: the menu aligns to the right edge of the avatar.' }],
    props: [
      { name: 'UserMenu', rows: [['initials', 'string', '—', 'Required.'], ['name', 'ReactNode', '—', 'Heading of the menu.'], ['email', 'ReactNode', '—', ''], ['label', 'string', "'Account menu'", 'Accessible name of the button.'], children] },
      { name: 'MenuItem', rows: [['href', 'string', '—', 'A link when set, otherwise a button.'], ['icon', 'ReactNode', '—', ''], ['onClick', '() => void', '—', ''], children] },
    ] },

  // ---------- Display ----------
  { slug: 'card', title: 'Card', group: 'Display', imports: ['Card', 'SectionHeader'],
    summary: 'The bordered surface everything sits on. Compose it with SectionHeader and the row classes.',
    examples: [
      { id: 'display/Cards', title: 'Card with sections' },
      { id: 'display/DangerCard', title: 'Danger card', description: '`danger` tints the border and header for destructive settings.' },
    ],
    props: [{ name: 'Card', rows: [
      ['as', "'div' | 'section'", "'div'", ''],
      ['lg', 'boolean', 'false', 'Larger radius (account pages).'],
      ['danger', 'boolean', 'false', 'Danger zone styling.'],
      ['…rest', 'HTMLAttributes', '—', ''],
    ] }] },
  { slug: 'pill', title: 'Pill', group: 'Display', imports: ['Pill'],
    summary: 'A status label. Five tones, optionally with a dot.',
    examples: [{ id: 'display/Pills', title: 'Tones' }],
    props: [{ name: 'Pill', rows: [['tone', "'ok' | 'admin' | 'off' | 'warn' | 'bad'", "'off'", ''], ['dot', 'boolean', 'false', 'Leading dot.'], children] }] },
  { slug: 'avatar', title: 'Avatar', group: 'Display', imports: ['Avatar', 'initials'],
    summary: 'Round initials. `initials()` derives two letters from a name, or from the email when there is no name.',
    examples: [
      { id: 'display/Avatars', title: 'Sizes and tones' },
      { id: 'display/Initials', title: 'initials()', description: 'Type a name or an email.' },
    ],
    props: [
      { name: 'Avatar', rows: [['initials', 'string', '—', 'Required.'], ['size', "'sm' | 'lg'", '—', '24px / 48px (default 30px).'], ['dark', 'boolean', 'false', 'Inverted, for the signed-in user.']] },
      { name: 'initials(name, email?)', rows: [['name', 'string | null | undefined', '—', ''], ['email', 'string', '—', 'Fallback: the part before @.']] },
    ] },
  { slug: 'brand', title: 'Brand', group: 'Display', imports: ['Brand'],
    summary: 'The Pipeville wordmark: logo, name, an optional product tag, and the blinking caret.',
    examples: [{ id: 'display/Brands', title: 'Variants' }],
    props: [{ name: 'Brand', rows: [
      ['tag', 'string', '—', 'Product tag, e.g. "id", "dash".'],
      ['name', 'string', "'Pipeville'", ''],
      ['small', 'boolean', 'false', 'For sidebars.'],
      ['href', 'string', '—', 'Makes it a home link.'],
      ['caret', 'boolean', 'true', 'The blinking caret (static with reduced motion).'],
      ['label', 'string', 'name + TAG', 'Accessible name.'],
    ] }] },
  { slug: 'theme', title: 'Theme', group: 'Display', imports: ['ThemeToggle', 'getTheme', 'applyTheme'],
    summary: 'System, light or dark. The choice is stored under the pv-theme key in localStorage and applied as data-theme on <html>.',
    examples: [{ id: 'display/Theme', title: 'ThemeToggle and applyTheme' }],
    props: [
      { name: 'ThemeToggle', rows: [['compact', 'boolean', 'false', '28px instead of 32px.']] },
      { name: 'Functions', rows: [['getTheme()', "() => 'system' | 'light' | 'dark'", '—', 'Reads the stored choice.'], ['applyTheme(t)', '(t: Theme) => void', '—', 'Applies and stores it.']] },
    ],
    notes: <>Call <code>applyTheme(getTheme())</code> before the first render to avoid a flash of the wrong theme.</> },

  // ---------- Headers ----------
  { slug: 'page-header', title: 'PageHeader', group: 'View headers', imports: ['PageHeader'],
    summary: 'The header of a view inside the sidebar shell: breadcrumbs, title, description and actions.',
    examples: [{ id: 'headers/PageHeaders', title: 'PageHeader' }],
    props: [{ name: 'PageHeader', rows: [['title', 'ReactNode', '—', 'Required.'], ['description', 'ReactNode', '—', ''], ['actions', 'ReactNode', '—', 'Right side; wraps under the title on narrow screens.'], ['crumbs', 'ReactNode', '—', 'Above the title.']] }] },
  { slug: 'page-title', title: 'PageTitle', group: 'View headers', imports: ['PageTitle'],
    summary: 'A large title for single-column pages under the top bar.',
    examples: [{ id: 'headers/PageTitles', title: 'PageTitle' }],
    props: [{ name: 'PageTitle', rows: [['title', 'ReactNode', '—', 'Required.'], ['subtitle', 'ReactNode', '—', '']] }] },
  { slug: 'card-header', title: 'CardHeader', group: 'View headers', imports: ['CardHeader'],
    summary: 'The title block of a centered card (sign-in, reset, consent). `above` sits over the title, e.g. a context pill.',
    examples: [{ id: 'headers/CardHeaders', title: 'CardHeader' }],
    props: [{ name: 'CardHeader', rows: [['title', 'ReactNode', '—', 'Required.'], ['subtitle', 'ReactNode', '—', ''], ['above', 'ReactNode', '—', '']] }] },
  { slug: 'section-header', title: 'SectionHeader', group: 'View headers', imports: ['SectionHeader'],
    summary: 'The header row of a card section: title with an optional count on the left, actions on the right.',
    examples: [{ id: 'headers/SectionHeaders', title: 'SectionHeader' }],
    props: [{ name: 'SectionHeader', rows: [['title', 'ReactNode', '—', 'Required.'], ['count', 'ReactNode', '—', 'Muted number after the title.'], ['actions', 'ReactNode', '—', ''], ['id', 'string', '—', 'For aria-labelledby on the section.'], ['as', "'h2' | 'h3'", "'h2'", ''], ['lg', 'boolean', 'false', 'Roomier, for account pages.']] }] },

  // ---------- Shells ----------
  { slug: 'centered-shell', title: 'CenteredShell', group: 'App shells', imports: ['CenteredShell', 'AuthCard', 'FullPageLoader', 'CardLoader'],
    summary: 'A centered single column for sign-in style flows: brand on top, cards in the middle, a footer line. AuthCard is the card that goes in it.',
    examples: [
      { id: 'shells/Centered', title: 'CenteredShell with AuthCard', frame: 560 },
      { id: 'shells/CenteredNotice', title: 'Notice above, centered card', description: '`top` renders between the brand and the column. `center` centers the card contents.', frame: 520 },
      { id: 'shells/Loaders', title: 'CardLoader', description: 'FullPageLoader is the same, without the card, for the whole page.', frame: 360 },
    ],
    props: [
      { name: 'CenteredShell', rows: [['brand', 'ReactNode', '—', 'Required.'], ['tools', 'ReactNode', '<ThemeToggle compact />', 'Right of the brand. null hides it.'], ['top', 'ReactNode', '—', 'Between brand and content.'], ['footer', 'ReactNode', '—', 'Mono footer line.'], children] },
      { name: 'AuthCard', rows: [['wide', 'boolean', 'false', '408px instead of 392px.'], ['center', 'boolean', 'false', 'Centered content.'], ['className', 'string', '—', ''], children] },
      { name: 'FullPageLoader / CardLoader', rows: [['label', 'string', "'Loading…'", '']] },
    ] },
  { slug: 'top-bar-shell', title: 'TopBarShell', group: 'App shells', imports: ['TopBarShell', 'TopBar', 'UserMenu', 'MenuItem', 'MenuSeparator'],
    summary: 'A sticky top bar over a centered 760px column. For account-style pages with one main task.',
    examples: [{ id: 'shells/TopBarExample', title: 'TopBarShell', frame: 620 }],
    props: [
      { name: 'TopBarShell', rows: [['topBar', 'ReactNode', '—', 'Required. Usually <TopBar>.'], ['column', 'boolean', 'true', 'false leaves layout to the children.'], children] },
      { name: 'TopBar', rows: [['brand', 'ReactNode', '—', 'Required.'], ['children', 'ReactNode', '—', 'Right side.']] },
    ] },
  { slug: 'sidebar-shell', title: 'SidebarShell', group: 'App shells', imports: ['SidebarShell', 'NavItem', 'NavLabel', 'SidebarUser'],
    summary: 'A left sidebar and a content column, for admin areas and tools. Under 900px the sidebar becomes a drawer behind a mobile bar: open the example in its own tab and narrow the window to see it.',
    examples: [{ id: 'shells/Sidebar', title: 'SidebarShell', frame: 640 }],
    props: [
      { name: 'SidebarShell', rows: [
        ['brand', 'ReactNode', '—', 'Required. Shown in the sidebar and the mobile bar.'],
        ['nav', 'ReactNode', '—', 'Required. NavItem and NavLabel elements.'],
        ['footer', 'ReactNode', '—', 'Bottom of the sidebar, e.g. SidebarUser.'],
        ['onSearch', '() => void', '—', 'Shows a search button.'],
        ['searchLabel', 'string', "'Search'", ''],
        ['searchHint', 'ReactNode', '⌘K / Ctrl K', ''],
        ['closeKey', 'unknown', '—', 'The drawer closes when this changes: pass the pathname.'],
        ['label', 'string', "'Main'", 'Accessible name of the <nav>.'],
        children,
      ] },
      { name: 'NavItem', rows: [['href', 'string', '—', 'A link when set, otherwise a button.'], ['icon', 'ReactNode', '—', ''], ['count', 'ReactNode', '—', 'Right-aligned mono count.'], ['active', 'boolean', 'false', 'aria-current="page".'], ['onClick', '() => void', '—', ''], children] },
      { name: 'SidebarUser', rows: [['initials', 'string', '—', 'Required.'], ['name', 'ReactNode', '—', 'Required.'], ['meta', 'ReactNode', '—', 'Mono line under the name.'], ['actions', 'ReactNode', '—', 'E.g. a ThemeToggle.']] },
    ] },
  { slug: 'provider', title: 'UIProvider', group: 'App shells', imports: ['UIProvider', 'UILink', 'useUI'],
    summary: 'The root provider. It hands the kit your router’s link component and your error formatter, and hosts toasts.',
    examples: [{ id: 'shells/Provider', title: 'Custom errorMessage', description: 'ErrorAlert and LoadError below go through the nearest provider’s errorMessage.' }],
    props: [
      { name: 'UIProvider', rows: [
        ['link', 'ComponentType<AnchorHTMLAttributes & { href: string }>', 'plain <a>', 'Renders every link the kit draws.'],
        ['errorMessage', '(error: unknown) => string', 'defaultErrorMessage', 'Turns a thrown value into a message.'],
        children,
      ] },
    ] },
];

export const GROUP_ORDER = ['Overview', 'Foundations', 'Buttons', 'Forms', 'Feedback', 'Overlays', 'Display', 'View headers', 'App shells'];
