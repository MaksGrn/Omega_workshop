import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useApp } from "@/contexts/AppContext";
import { Wrench, Zap, Shield, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import heroImage from "@/assets/hero-workshop.jpg";

const Home = () => {
  const { state } = useApp();

  const features = [
    {
      icon: Wrench,
      title: "Modernizacja",
      description:
        "Profesjonalna modernizacja samochodów terenowych z wykorzystaniem najnowszych technologii.",
    },
    {
      icon: Zap,
      title: "Tuning",
      description:
        "Zwiększenie mocy i wydajności silnika z zachowaniem niezawodności.",
    },
    {
      icon: Shield,
      title: "Renowacja",
      description:
        "Kompleksowa renowacja z zabezpieczeniem antykorozyjnym na lata.",
    },
    {
      icon: Award,
      title: "Jakość",
      description: "Gwarancja najwyższej jakości wykonania i używanych części.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
            OMEGA WORKSHOP
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Tworzymy, modernizujemy i renowujemy terenówki z pasją
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-4">
              <Link to="/kalendarz">Umów wizytę</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              <Link to="/portfolio2">Zobacz portfolio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Dlaczego wybierają nas?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Specjalizujemy się w tworzeniu unikalnych rozwiązań dla samochodów
              terenowych
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 text-center bg-card border-border hover:shadow-glow transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Nasze Realizacje
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Zobacz najnowsze projekty modernizacji samochodów terenowych
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {state.vehicles.slice(0, 3).map((vehicle) => (
              <Card
                key={vehicle.id}
                className="overflow-hidden hover:shadow-glow transition-all duration-300"
              >
                <AspectRatio ratio={16 / 10}>
                  <img
                    src={vehicle.mainImage}
                    alt={`${vehicle.make} ${vehicle.model}`}
                    className="w-full h-full object-cover"
                  />
                </AspectRatio>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {vehicle.make} {vehicle.model} ({vehicle.year})
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {vehicle.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{vehicle.workHours}h pracy</span>
                    <span>{vehicle.partsCost.toLocaleString()} zł części</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="px-8">
              <Link to="/portfolio2">Zobacz wszystkie projekty</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Gotowy na przygodę?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Sprawdź dostępne terminy i umów wizytę już dziś
          </p>
          <Button size="lg" className="text-lg px-8 py-4">
            <Link to="/kalendarz">Zobacz kalendarz</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
