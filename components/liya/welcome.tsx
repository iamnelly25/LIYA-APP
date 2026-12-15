import Image from 'next/image'

type Props = { onContinue: () => void }

export function Welcome({ onContinue }: Props) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 py-10">
      <div className="flex w-full max-w-md flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="relative size-32 [mask-image:radial-gradient(circle,black_55%,transparent_72%)]">
          <Image
            src="/images/bear.png"
            alt="A soft pink teddy bear holding a small heart"
            fill
            priority
            sizes="128px"
            className="object-cover scale-150"
          />
        </div>

        <h1 className="font-serif text-5xl font-medium text-balance text-center text-foreground">
          For Liya <span aria-hidden="true">🧸</span>
        </h1>

        <section className="w-full rounded-xl border border-accent bg-card p-6">
          <p className="text-base leading-relaxed text-pretty text-blush">
            Hey Liya, hope you&apos;re doing okay. I made this quick page because I wanted to ask you a few
            things honestly.
          </p>
        </section>

        <button
          type="button"
          onClick={onContinue}
          className="flex h-14 w-full items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Continue
        </button>
      </div>
    </main>
  )
}
