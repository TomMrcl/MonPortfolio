import Image from "next/image";
import { ArrowRight } from "lucide-react";

const strengths = ["React & Next.js", "Sites sur mesure", "Accompagnement direct"];

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto grid md:grid-cols-[180px_1fr] gap-8 md:gap-12 items-center">
          <div className="w-36 h-36 sm:w-44 sm:h-44 mx-auto md:mx-0 relative">
            <div className="w-full h-full rounded-full shadow-lg overflow-hidden ring-4 ring-purple-300 dark:ring-purple-800">
              <Image
                src="/Moi2.png"
                alt="Tom Marchal, développeur web freelance"
                width={300}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400/20 to-transparent" />
          </div>

          <div>
            <p className="font-mono text-sm tracking-widest text-purple-600 dark:text-purple-400 mb-3">
              // À PROPOS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Un interlocuteur, du brief à la mise en ligne.
            </h2>
            <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
              Je suis Tom, développeur web freelance. J&apos;aide les indépendants et petites
              entreprises à transformer une idée en présence en ligne claire, rapide et utile.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {strengths.map((strength) => (
                <span
                  key={strength}
                  className="rounded-full border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-1.5 text-sm text-zinc-600 dark:text-zinc-300"
                >
                  {strength}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-7 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors group"
            >
              Parler de votre projet
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
