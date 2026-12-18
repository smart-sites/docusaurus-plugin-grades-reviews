// Types for the theme component: import GradesReviews from '@theme/GradesReviews'.

declare module '@theme/GradesReviews' {
  import type { ReactElement, CSSProperties } from 'react';

  export interface Props {
    /** A saved widget id from my.grades.com > Review Widgets, or a publishable key starting with gk_. */
    widget?: string;
    /** A publishable website key, for a widget described by its type and settings. */
    publishableKey?: string;
    /** The layout, such as "carousel", "grid", "list", "badge" or "pill". */
    type?: string;
    /** More widget settings, written as data attributes. Other props work too. */
    options?: Record<string, string | number | boolean>;
    className?: string;
    style?: CSSProperties;
    id?: string;
    [setting: string]: unknown;
  }

  export default function GradesReviews(props: Props): ReactElement;
}
