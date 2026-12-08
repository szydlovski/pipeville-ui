// Pipeville UI: the Porcelain design system for Pipeville apps.
// Styles: import '@pipeville/ui/fonts.css' and '@pipeville/ui/styles.css' once at the app root.

export { UIProvider, UILink, useUI, defaultErrorMessage, cx, type LinkComponent, type UIConfig } from './provider';
export { getTheme, applyTheme, type Theme } from './theme';
export * from './icons';

// Buttons
export { Button, ButtonLink, IconButton, CopyButton, buttonClass, type ButtonProps, type ButtonVariant, type ButtonSize } from './components/Button';

// UI kit
export { Spinner, Alert, ErrorAlert, InlineError, Skeleton, SkeletonRows, Empty, LoadError, type AlertKind } from './components/feedback';
export { Field, Switch, Checkbox, type FieldProps } from './components/form';
export { Dialog, ConfirmDialog } from './components/Dialog';
export { ToastProvider, useToast, type ToastFn, type ToastKind } from './components/Toast';
export { Brand, ThemeToggle } from './components/Brand';
export { Card, Pill, Avatar, initials, type PillTone } from './components/display';

// View headers
export { PageHeader, PageTitle, CardHeader, SectionHeader } from './components/headers';

// App shells
export { CenteredShell, AuthCard, FullPageLoader, CardLoader } from './shells/CenteredShell';
export { TopBarShell, TopBar, UserMenu, MenuItem, MenuSeparator } from './shells/TopBarShell';
export { SidebarShell, NavItem, NavLabel, SidebarUser } from './shells/SidebarShell';
