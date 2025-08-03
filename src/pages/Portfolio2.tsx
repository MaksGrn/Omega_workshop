import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useApp } from "@/contexts/AppContext";
import { Clock, DollarSign, Car, Play, Image as ImageIcon } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const Portfolio2 = () => {
  const { state } = useApp();

  return (
    <div className="min-h-screen py-8 bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 bg-gradient-primary rounded-3xl opacity-5"></div>
          <div className="relative py-16 px-8">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-gradient-primary rounded-2xl shadow-glow mr-4">
                <Car className="h-12 w-12 text-primary-foreground" />
              </div>
              <div className="text-left">
                <h1 className="text-5xl font-bold text-foreground mb-2">
                  Nasze portfolio
                </h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Odkryj nasze najnowsze realizacje w dziedzinie tuningu i
              modernizacji. Każdy projekt to indywidualne podejście i najwyższa
              jakość wykonania.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {state.vehicles.map((vehicle) => (
            <Dialog key={vehicle.id}>
              <DialogTrigger asChild>
                <Card className="group cursor-pointer overflow-hidden bg-gradient-to-br from-card to-card/80 border-border/50 hover:shadow-glow hover:border-primary/30 transition-all duration-500 transform hover:-translate-y-2">
                  <div className="relative">
                    <AspectRatio ratio={16 / 11}>
                      <img
                        src={vehicle.mainImage}
                        alt={`${vehicle.make} ${vehicle.model}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </AspectRatio>

                    {/* Enhanced Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Enhanced Stats Overlay */}
                    <div className="absolute top-4 left-4 right-4 space-y-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="secondary"
                          className="bg-black/70 text-white border-white/30 backdrop-blur-sm"
                        >
                          {vehicle.year} • #{vehicle.id}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-gradient-primary rounded-full animate-pulse"></div>
                          <span className="text-white text-xs font-medium">
                            AKTYWNY
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Bottom Info */}
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <div className="bg-black/70 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <div className="grid grid-cols-2 gap-4 mb-3">
                          <div className="flex items-center space-x-2 text-sm">
                            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                              <Clock className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <div>
                              <p className="text-xs text-white/70">
                                Czas pracy
                              </p>
                              <p className="font-semibold">
                                {vehicle.workHours}h
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent/80 rounded-lg flex items-center justify-center">
                              <DollarSign className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <p className="text-xs text-white/70">
                                Koszt części
                              </p>
                              <p className="font-semibold">
                                {(vehicle.partsCost / 1000).toFixed(0)}k zł
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium text-primary-foreground bg-gradient-primary px-3 py-1 rounded-lg">
                            Kliknij dla pełnych szczegółów
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                            <Car className="h-5 w-5 text-primary-foreground" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground">
                              {vehicle.make}
                            </h3>
                            <p className="text-accent font-semibold text-base">
                              {vehicle.model}
                            </p>
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-sm px-3 py-1">
                        {vehicle.year}
                      </Badge>
                    </div>

                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 leading-relaxed">
                      {vehicle.description}
                    </p>

                    {/* Enhanced Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-3 border border-primary/10">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs text-muted-foreground font-medium">
                            ROK PRODUKCJI
                          </span>
                        </div>
                        <p className="text-lg font-bold text-foreground">
                          {vehicle.year}
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl p-3 border border-accent/10">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs text-muted-foreground font-medium">
                            PROJEKT
                          </span>
                        </div>
                        <p className="text-lg font-bold text-foreground">
                          #{vehicle.id}
                        </p>
                      </div>
                    </div>

                    {/* Performance Indicators */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gradient-to-r from-background to-secondary/5 rounded-xl border border-border/50">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 bg-gradient-primary rounded-full"></div>
                          <span className="text-sm text-muted-foreground font-medium">
                            {vehicle.workHours} godzin pracy
                          </span>
                        </div>
                        <div className="text-sm font-bold text-foreground">
                          {vehicle.partsCost.toLocaleString()} zł
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>

              {/* Enhanced Dialog */}
              <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
                <DialogHeader className="border-b border-border pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <DialogTitle className="text-3xl font-bold text-foreground">
                        {vehicle.make} {vehicle.model}
                      </DialogTitle>
                      <p className="text-lg text-accent mt-1">
                        Projekt #{vehicle.id} • Rok {vehicle.year}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-lg px-4 py-2">
                      {vehicle.year}
                    </Badge>
                  </div>
                </DialogHeader>

                <div className="space-y-8 pt-6">
                  {/* Main Image with Enhanced Layout */}
                  <div className="relative">
                    <AspectRatio ratio={21 / 9}>
                      <img
                        src={vehicle.mainImage}
                        alt={`${vehicle.make} ${vehicle.model}`}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </AspectRatio>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-xl"></div>
                  </div>

                  {/* Enhanced Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                          <Clock className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Czas realizacji
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          {vehicle.workHours}
                        </p>
                        <p className="text-sm text-accent">godzin</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center mx-auto mb-4">
                          <DollarSign className="h-6 w-6 text-white" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Koszt części
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          {vehicle.partsCost.toLocaleString()}
                        </p>
                        <p className="text-sm text-accent">złotych</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Car className="h-6 w-6 text-white" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          Rok produkcji
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          {vehicle.year}
                        </p>
                        <p className="text-sm text-accent">rocznik</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Project Description */}
                  <Card className="bg-gradient-to-br from-card to-secondary/5">
                    <CardContent className="p-8">
                      <h3 className="text-2xl font-bold mb-4 text-foreground flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <ImageIcon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span>Szczegóły projektu</span>
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {vehicle.description}
                      </p>
                    </CardContent>
                  </Card>

                  {/* Enhanced Media Gallery */}
                  {(vehicle.images.length > 0 || vehicle.videoUrl) && (
                    <div>
                      <h3 className="text-2xl font-bold mb-6 text-foreground flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <ImageIcon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span>
                          Galeria procesu (
                          {vehicle.images.length + (vehicle.videoUrl ? 1 : 0)}{" "}
                          mediów)
                        </span>
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {/* Video thumbnail if exists */}
                        {vehicle.videoUrl && (
                          <div className="group relative">
                            <AspectRatio ratio={4 / 3}>
                              <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
                                <video
                                  className="w-full h-full object-cover"
                                  poster={vehicle.mainImage}
                                  controls
                                  muted
                                  preload="metadata"
                                >
                                  <source
                                    src={vehicle.videoUrl}
                                    type="video/mp4"
                                  />
                                  Twoja przeglądarka nie obsługuje odtwarzania
                                  wideo.
                                </video>
                                <div className="absolute top-2 right-2">
                                  <div className="bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                                    VIDEO
                                  </div>
                                </div>
                              </div>
                            </AspectRatio>
                          </div>
                        )}

                        {/* Images */}
                        {vehicle.images.map((image, index) => (
                          <div key={index} className="group relative">
                            <AspectRatio ratio={4 / 3}>
                              <img
                                src={image}
                                alt={`${vehicle.make} ${vehicle.model} - etap ${
                                  index + 1
                                }`}
                                className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300 shadow-md"
                              />
                            </AspectRatio>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                Etap {index + 1}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio2;
