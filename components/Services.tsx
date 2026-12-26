"use client";

import { useState } from "react";
import {
  ArrowRight,
  Code2,
  Cpu,
  Gamepad2,
  Globe2,
  Monitor,
  PackageCheck,
  Palette,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Wrench,
} from "lucide-react";

const webOffers = [
  {
    icon: Globe2,
    title: "Site vitrine",
    price: "Dès 499 €",
    description: "Une présence professionnelle, pensée pour présenter votre activité et générer des contacts.",
    details: ["Design responsive", "SEO de base", "Formulaire de contact"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    price: "Sur devis",
    description: "Une boutique claire et fluide pour vendre vos produits, sans perdre vos visiteurs en route.",
    details: ["Parcours d'achat", "Paiement sécurisé", "Gestion des produits"],
  },
  {
    icon: Code2,
    title: "Application sur mesure",
    price: "Sur devis",
    description: "Un outil adapté à votre fonctionnement : espace client, réservation, données ou tableau de bord.",
    details: ["React & Next.js", "Base de données", "Fonctionnalités métier"],
  },
];

const pcUses = [
  { value: "Gaming", icon: Gamepad2 },
  { value: "Création", icon: Palette },
  { value: "Polyvalent", icon: Monitor },
  { value: "Bureautique", icon: Cpu },
];

export function Services() {
  const [pcUse, setPcUse] = useState("Gaming");
  const [budget, setBudget] = useState("");
  const [delivery, setDelivery] = useState("À définir");

  const scrollToContact = () => {
    const message = [
      "Bonjour,",
      "",
      "J'aimerais être accompagné(e) pour une configuration PC sur mesure.",
      `Usage principal : ${pcUse}.`,
      budget ? `Budget envisagé : ${budget} €. ` : "Budget envisagé : à définir.",
      `Remise souhaitée : ${delivery}.`,
      "",
      "J'aimerais recevoir une première proposition de configuration.",
    ].join("\n");

    window.dispatchEvent(new CustomEvent("contact-prefill", { detail: { message } }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="services-ui py-16 sm:py-20 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="font-mono text-sm tracking-widest text-purple-600 dark:text-purple-400 mb-3">
            // MES SERVICES
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Deux façons de vous accompagner.
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Un projet web qui fait avancer votre activité, ou un PC assemblé autour de votre usage réel.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 grid place-items-center">
              <Code2 size={19} />
            </div>
            <div>
              <p className="text-xs font-mono tracking-widest text-purple-600 dark:text-purple-400">01 // WEB</p>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">Développement web</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {webOffers.map((offer) => {
              const Icon = offer.icon;
              return (
                <article
                  key={offer.title}
                  className="flex flex-col bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/10 rounded-xl p-6 shadow-sm hover:shadow-lg dark:hover:shadow-purple-900/20 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 grid place-items-center">
                      <Icon size={21} />
                    </div>
                    <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 whitespace-nowrap">
                      {offer.price}
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">{offer.title}</h4>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{offer.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                    {offer.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/5 px-5 py-4">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Vous avez un besoin précis ou une idée encore floue ? On construit la bonne solution ensemble.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 whitespace-nowrap group">
              Parler de mon projet
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="my-12 sm:my-16 border-t border-zinc-200 dark:border-white/10" />

          <div className="relative overflow-hidden rounded-2xl border border-purple-200 dark:border-purple-900/50 bg-gradient-to-br from-purple-50 via-white to-purple-100/70 dark:from-purple-950/40 dark:via-zinc-900 dark:to-purple-950/50 p-6 sm:p-8 lg:p-10">
            <div aria-hidden="true" className="absolute -right-24 -top-28 w-64 h-64 rounded-full bg-purple-300/30 dark:bg-purple-500/10 blur-3xl" />

            <div className="relative grid lg:grid-cols-[1fr_0.9fr] gap-8 lg:gap-12 items-start">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-purple-600 text-white grid place-items-center shadow-lg shadow-purple-300/50 dark:shadow-purple-950/50">
                    <Cpu size={23} />
                  </div>
                  <div>
                    <p className="text-xs font-mono tracking-widest text-purple-600 dark:text-purple-400">02 // PC SUR MESURE</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Nouvelle offre</p>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white max-w-xl">
                  Un PC pensé pour ce que vous allez vraiment en faire.
                </h3>
                <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300 max-w-xl">
                  Je vous aide à choisir une configuration cohérente, puis je peux assembler et tester la machine.
                  Pas de composants au hasard, pas de budget gaspillé.
                </p>

                <div className="grid sm:grid-cols-3 gap-3 mt-7">
                  {[
                    { icon: Sparkles, title: "1. Brief", text: "Usage, budget et préférences." },
                    { icon: PackageCheck, title: "2. Configuration", text: "Une liste claire, compatible et expliquée." },
                    { icon: Wrench, title: "3. Montage", text: "Assemblage, tests et remise de la machine." },
                  ].map((step) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.title} className="rounded-xl bg-white/70 dark:bg-zinc-950/40 border border-white dark:border-white/10 p-4">
                        <Icon size={18} className="text-purple-600 dark:text-purple-400 mb-3" />
                        <p className="font-medium text-sm text-zinc-900 dark:text-white">{step.title}</p>
                        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 mt-1">{step.text}</p>
                      </div>
                    );
                  })}
                </div>

                <p className="flex items-center gap-2 mt-6 text-sm text-zinc-600 dark:text-zinc-400">
                  <ShieldCheck size={17} className="text-purple-600 dark:text-purple-400 shrink-0" />
                  D&apos;abord un devis clair : aucun achat ni paiement avant votre validation.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-white/10 p-5 sm:p-6 shadow-xl shadow-purple-950/5">
                <p className="font-semibold text-zinc-900 dark:text-white">Préparer ma demande</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 mb-5">
                  Quelques informations suffisent pour démarrer la discussion.
                </p>

                <fieldset>
                  <legend className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mb-3">Usage principal</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {pcUses.map(({ value, icon: Icon }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setPcUse(value)}
                        aria-pressed={pcUse === value}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                          pcUse === value
                            ? "border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-200"
                            : "border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-purple-300 dark:hover:border-purple-700"
                        }`}
                      >
                        <Icon size={16} />
                        {value}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label htmlFor="pc-budget" className="block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mt-5 mb-2">
                  Budget indicatif
                </label>
                <div className="relative">
                  <input
                    id="pc-budget"
                    type="number"
                    inputMode="numeric"
                    min="0"
                    step="50"
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                    placeholder="Ex. 1 500"
                    className="w-full rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-3 py-2.5 pr-10 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 dark:focus:ring-purple-900/40 outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500">€</span>
                </div>

                <label htmlFor="pc-delivery" className="block text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400 mt-5 mb-2">
                  Remise souhaitée
                </label>
                <select
                  id="pc-delivery"
                  value={delivery}
                  onChange={(event) => setDelivery(event.target.value)}
                  className="w-full rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-3 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-100 dark:focus:ring-purple-900/40 outline-none"
                >
                  <option>À définir</option>
                  <option>Remise en main propre</option>
                  <option>Expédition</option>
                </select>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="w-full mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-purple-600 dark:bg-purple-500 px-5 py-3 text-sm font-medium text-white hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors group"
                >
                  Demander ma configuration
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
