import type { Metadata } from "next";
import Hero from "./_components/Hero";

import ImageCarousel from "./_components/image-carousel";
import ServicesGrid from "./_components/services-grid";
import StatsProof from "./_components/stats-proof";
import WhyUs from "./_components/why-us";
import Testimonials from "./_components/testimonials";
import CTABanner from "./_components/cta-banner";
import Faq from "./_components/faq";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const homeFaq = [
  {
    q: "Какви препарати използвате?",
    a: "Използваме само сертифицирани еко препарати Tana Professional и Green Care Professional. Те са биоразградими, без фосфати, хлор и амоняк. Безопасни са за деца, домашни любимци и хора с алергии. Няма допълнително заплащане за еко препаратите.",
  },
  {
    q: "Трябва ли да съм вкъщи по време на почистването?",
    a: "Не е задължително. Повечето ни клиенти ни дават ключове и ние почистваме докато те са на работа. Всички наши служители са проверени и застраховани. Ако предпочитате да сте вкъщи, разбира се, вие сте добре дошли.",
  },
  {
    q: "Какво става ако не съм доволен от почистването?",
    a: "Ако не сте напълно доволни, ще се върнем и ще почистим отново безплатно в рамките на 24 часа. Това рядко се случва, но гаранцията е нашата полица за качество.",
  },
  {
    q: "Колко време отнема едно почистване?",
    a: "Зависи от размера на имота и вида почистване. Стандартно почистване на двустаен апартамент отнема около 2-3 часа. Дълбоко почистване с парна дезинфекция, около 4-5 часа. Ще ви дадем точна оценка преди да започнем.",
  },
  {
    q: "Мога ли да сменя часа или датата?",
    a: "Да, без такси до 24 часа преди посещението. Просто ни се обадете или пишете и ние ще намерим нов удобен час за вас.",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsProof />
      <ServicesGrid />
      <WhyUs />
      <ImageCarousel />
      <Testimonials />
      <Faq items={homeFaq} />
      <CTABanner />
    </main>
  );
}
