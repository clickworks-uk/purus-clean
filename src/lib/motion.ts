/**
 * Global motion settings.
 *
 * `SPEED` scales every scroll reveal: its duration and its stagger delay.
 * Raise it to make the site feel calmer, lower it to make it snappier.
 * Changing this one number moves the whole site together, so sections stay
 * in step with each other.
 */
export const SPEED = 1.7;

/** Base duration, in seconds, before scaling. */
export const BASE_DURATION = 0.55;

/** Shared easing — a slow settle rather than a snap. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const dur = (seconds: number) => seconds * SPEED;
