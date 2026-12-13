import { Button } from "./components/ui";
import { SunRays } from "./components/sun-rays";

export default function NotFound() {
  return (
    <section className="px-5 py-32 text-center sm:px-8">
      <SunRays className="mx-auto w-56 text-peach" />
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
        This page didn&apos;t rise.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">
        The page you&apos;re looking for has moved or no longer exists.
      </p>
      <div className="mt-10 flex justify-center gap-3">
        <Button href="/">Back home</Button>
        <Button href="/programs" variant="outline">
          Our programs
        </Button>
      </div>
    </section>
  );
}
