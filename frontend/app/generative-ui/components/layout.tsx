// CHANGED: the page wraps the root layout in Providers; a route layout does the same here so the other routes are unaffected.
import { Providers } from "./providers";

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return <Providers>{children}</Providers>;
}
