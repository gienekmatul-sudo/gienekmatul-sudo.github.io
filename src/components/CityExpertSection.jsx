import React from 'react';
import { Home as HomeIcon, Coins, Briefcase } from 'lucide-react';

const CityExpertSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-graphite mb-6">
            Doradca kredytowy Szczecin – jak mogę Ci pomóc
          </h2>
          <p className="text-lg text-graphite-light leading-relaxed">
            Jako ekspert kredytowy w Szczecinie pomagam klientom przejść przez cały proces kredytowy – od analizy zdolności, przez porównanie ofert kilkunastu banków, po podpisanie umowy i uruchomienie środków. Konsultacja jest bezpłatna, a spotkać możemy się w biurze przy ul. Monte Cassino 6/12, online lub telefonicznie.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Block 1 */}
          <div className="bg-sand-light rounded-2xl p-8 hover:shadow-lg transition-shadow border border-sand">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <HomeIcon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-graphite mb-4">
              Kredyt hipoteczny Szczecin
            </h3>
            <p className="text-graphite-light leading-relaxed">
              Planujesz zakup mieszkania lub budowę domu w Szczecinie albo okolicach? Sprawdzę Twoją zdolność kredytową, porównam aktualne oferty banków i poprowadzę Cię przez formalności aż do wypłaty kredytu. Pomagam też przy refinansowaniu istniejącej hipoteki.
            </p>
          </div>

          {/* Block 2 */}
          <div className="bg-sand-light rounded-2xl p-8 hover:shadow-lg transition-shadow border border-sand">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Coins className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-graphite mb-4">
              Kredyt gotówkowy i konsolidacyjny
            </h3>
            <p className="text-graphite-light leading-relaxed">
              Potrzebujesz gotówki na dowolny cel albo chcesz połączyć kilka rat w jedną, niższą? Znajdę ofertę dopasowaną do Twojej sytuacji i pomogę uniknąć ukrytych kosztów. Decyzja kredytowa często możliwa w kilka dni.
            </p>
          </div>

          {/* Block 3 */}
          <div className="bg-sand-light rounded-2xl p-8 hover:shadow-lg transition-shadow border border-sand">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-graphite mb-4">
              Kredyty dla firm
            </h3>
            <p className="text-graphite-light leading-relaxed">
              Prowadzisz działalność w Szczecinie lub województwie zachodniopomorskim? Pomagam przedsiębiorcom w uzyskaniu finansowania – kredytów obrotowych, inwestycyjnych i limitów w rachunku – również przy krótkim stażu firmy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityExpertSection;