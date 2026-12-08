import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export function lerp(t: number, a: number, b: number): number {
  return a + (b - a) * t;
}

export function unlerp(v: number, a: number, b: number): number {
  return (v - a) / (b - a);
}

export function remap(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return lerp(unlerp(v, inMin, inMax), outMin, outMax);
}

export interface StoreSupply<T> {
  get: () => T;
  subscribe: (fn: (val: T) => void) => () => void;
  subscribeLazy: (fn: (val: T) => void) => () => void;
}

export class Store<T> {
  private value: T;
  private subscribers = new Set<(val: T) => void>();
  private onStarted?: (set: (val: T) => void) => (() => void) | void;
  private onStopped?: (() => void) | void;

  constructor(
    initialValue: T,
    onStarted?: (set: (val: T) => void) => (() => void) | void
  ) {
    this.value = initialValue;
    this.onStarted = onStarted;
  }

  static neq<U>(a: U, b: U): boolean {
    return a !== a
      ? b === b
      : a !== b ||
          (a !== null && typeof a === "object") ||
          typeof a === "function";
  }

  get supply(): StoreSupply<T> {
    return {
      get: () => this.get(),
      subscribe: (fn) => this.subscribe(fn),
      subscribeLazy: (fn) => this.subscribeLazy(fn),
    };
  }

  get(): T {
    return this.value;
  }

  set = (next: T) => {
    if (Store.neq(this.value, next)) {
      this.value = next;
      this.trigger();
    }
  };

  update(updater: (prev: T) => T) {
    this.set(updater(this.get()));
  }

  trigger() {
    if (this.subscribers.size <= 0) return;
    this.subscribers.forEach((fn) => {
      fn(this.value);
    });
  }

  subscribe(fn: (val: T) => void): () => void {
    fn(this.value);
    return this.subscribeLazy(fn);
  }

  subscribeLazy(fn: (val: T) => void): () => void {
    this.subscribers.add(fn);
    if (this.subscribers.size <= 1 && this.onStarted) {
      this.onStopped = this.onStarted(this.set);
    }
    return () => {
      this.subscribers.delete(fn);
      if (this.subscribers.size <= 0 && this.onStopped) {
        this.onStopped();
        this.onStopped = undefined;
      }
    };
  }
}
