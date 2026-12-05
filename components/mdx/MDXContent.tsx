import * as runtime from "react/jsx-runtime";
import type { ComponentType, ReactNode } from "react";

type Components = Record<string, ComponentType<never>>;
type MDXModule = (props: { components?: Components }) => ReactNode;

const cache = new Map<string, MDXModule>();

/** Velite compiles MDX to a function body at build time; this turns it into a render function. */
function compile(code: string): MDXModule {
  let render = cache.get(code);
  if (!render) {
    const fn = new Function(code);
    render = fn({ ...runtime }).default as MDXModule;
    cache.set(code, render);
  }
  return render;
}

/**
 * Compiled MDX is a plain function with no hooks, so it is called directly
 * rather than mounted as a component created during render.
 */
export function MDXContent({ code, components }: { code: string; components: Components }) {
  return compile(code)({ components });
}
