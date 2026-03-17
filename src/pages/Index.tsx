import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VideoInput } from "@/components/VideoInput";
import { FeatureCard } from "@/components/FeatureCard";
import { PricingCard } from "@/components/PricingCard";
import { FAQItem } from "@/components/FAQItem";
import { ProductPreview } from "@/components/ProductPreview";
import { Accordion } from "@/components/ui/accordion";
import { Zap, FileText, Globe2, Shield, Clock, Wand2 } from "lucide-react";
import heroBgAbstract from "@/assets/hero-bg-abstract.jpg";

const features = [{
  icon: Zap,
  title: "Transcrição Rápida",
  description: "Receba seu texto em segundos. Nossa IA processa Reels de até 90 segundos com alta precisão."
}, {
  icon: Wand2,
  title: "Geração de Roteiros com IA",
  description: "Crie 3 variações únicas do seu roteiro. Cada versão com estilo diferente e CTA criativo para engajar mais."
}, {
  icon: Globe2,
  title: "Detecção Automática de Idioma",
  description: "Suporte para português, inglês, espanhol e mais 50 idiomas detectados automaticamente."
}, {
  icon: FileText,
  title: "Formatos TXT e SRT",
  description: "Baixe a transcrição em texto simples ou no formato SRT para legendas profissionais."
}, {
  icon: Clock,
  title: "Timestamps Precisos",
  description: "Cada frase com marcação de tempo exata para facilitar a edição e criação de legendas."
}, {
  icon: Shield,
  title: "Seguro e Privado",
  description: "Seus Reels não são armazenados. Processamos apenas o áudio de forma segura."
}];

const pricingPlans = [{
  name: "Starter",
  price: "R$ 19,90",
  period: "único",
  description: "Para começar a transcrever",
  features: ["30 minutos de transcrição", "Instagram Reels", "Download TXT e SRT", "Timestamps precisos"],
  ctaText: "Comprar Agora"
}, {
  name: "Pro",
  price: "R$ 39,90",
  period: "único",
  description: "Para criadores de conteúdo",
  features: ["120 minutos de transcrição", "Instagram Reels", "Download TXT e SRT", "Timestamps precisos"],
  popular: true,
  ctaText: "Comprar Agora"
}, {
  name: "Ilimitado",
  price: "R$ 490",
  period: "único",
  description: "Para uso profissional intenso",
  features: ["Transcrições ilimitadas", "Instagram Reels", "Download TXT e SRT", "Timestamps precisos", "Válido por 12 meses"],
  ctaText: "Comprar Agora"
}];

const faqs = [{
  question: "Como funciona a transcrição de Reels?",
  answer: "Basta colar o link do Reel público do Instagram e nossa IA faz o resto. Extraímos o áudio, transcrevemos automaticamente e entregamos o texto com timestamps em poucos segundos."
}, {
  question: "A transcrição funciona em qualquer idioma?",
  answer: "Sim! Nossa IA detecta automaticamente o idioma do Reel e transcreve no idioma original. Suportamos mais de 50 idiomas incluindo português, inglês, espanhol, francês e muitos outros."
}, {
  question: "O que é o formato SRT?",
  answer: "SRT (SubRip Subtitle) é o formato padrão para legendas. Ele inclui timestamps precisos para cada frase, permitindo que você importe as legendas diretamente em editores de vídeo."
}, {
  question: "Quanto tempo leva para transcrever um Reel?",
  answer: "A maioria dos Reels é transcrita em menos de 30 segundos. Como Reels têm duração máxima de 90 segundos, o processamento é extremamente rápido."
}, {
  question: "Meus créditos expiram?",
  answer: "Os créditos mensais não acumulam e renovam a cada ciclo de faturamento. Recomendamos usar seus créditos dentro do período para aproveitar ao máximo seu plano."
}, {
  question: "Vocês armazenam meus Reels?",
  answer: "Não. Por questões de privacidade e direitos autorais, não armazenamos os vídeos. Apenas processamos o áudio temporariamente para gerar a transcrição, que fica disponível no seu painel."
}];

export default function Index() {
  return <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      {/* Background organic shapes */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-20 -right-40 w-[500px] h-[500px] rounded-full bg-card-peach/15 blur-[80px]" />
        <div className="absolute top-[60%] -left-40 w-[600px] h-[600px] rounded-full bg-card-yellow/10 blur-[80px]" />
        <div className="absolute bottom-20 right-20 w-[400px] h-[400px] rounded-full bg-card-blue/10 blur-[80px]" />
      </div>
      <Header />

      {/* Hero Section */}
      <section className="relative z-10 pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden py-[23px]">
        {/* Abstract background with darker right side */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={heroBgAbstract}
            alt=""
            className="w-full h-full object-cover opacity-50 md:opacity-65"
          />
          {/* Gradient: light on left (copy), dark/colorful on right (preview) */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-foreground/30 via-transparent to-transparent hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-bl from-[hsl(265_85%_55%/0.15)] via-transparent to-transparent hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column — Content */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm text-muted-foreground text-sm font-medium mb-8 animate-fade-in">
                <Zap className="w-4 h-4" strokeWidth={1.5} />
                Transcreva e recrie com IA
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-display font-bold mb-6 leading-[1.08] tracking-[-0.02em] animate-slide-up">
                Transforme qualquer Reel viral em{" "}
                <span className="text-muted-foreground">3 novos roteiros prontos para postar</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-slide-up" style={{
              animationDelay: "100ms"
            }}>Cole o link de um Reel. Nossa IA transcreve o vídeo, identifica o padrão de viralização e cria <strong>3 variações criativas</strong> do roteiro — cada uma com estilo e CTA diferentes.</p>

              <div className="animate-slide-up" style={{
              animationDelay: "200ms"
            }}>
                <VideoInput />
              </div>

              {/* Platform Icon */}
              <div className="flex items-center gap-2.5 mt-10 animate-fade-in" style={{
              animationDelay: "400ms"
            }}>


              </div>
            </div>
            {/* Right column — Product Preview */}
            <div className="animate-slide-up lg:justify-self-end" style={{ animationDelay: "300ms" }}>
              <ProductPreview />
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section id="features" className="relative z-10 py-[34px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 tracking-[-0.02em]">
              Tudo que você precisa para transcrever
            </h2>
            <p className="text-muted-foreground text-lg max-w-[520px] mx-auto leading-relaxed">
              Tecnologia de ponta para criadores de conteúdo, jornalistas e profissionais de marketing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => <FeatureCard key={feature.title} {...feature} index={index} delay={index * 100} />)}
          </div>
        </div>
      </section>
      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-[34px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 tracking-[-0.02em]">
              Planos que cabem no seu bolso
            </h2>
            <p className="text-muted-foreground text-lg max-w-[520px] mx-auto leading-relaxed">
              Comece grátis e faça upgrade quando precisar. Pagamento em reais via PIX ou cartão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {pricingPlans.map((plan, index) => <PricingCard key={plan.name} {...plan} delay={index * 100} />)}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section id="faq" className="relative z-10 py-[4px]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 tracking-[-0.02em]">
              Perguntas Frequentes
            </h2>
            <p className="text-muted-foreground text-lg max-w-[520px] mx-auto leading-relaxed">
              Tire suas dúvidas sobre a plataforma
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => <FAQItem key={index} value={`item-${index}`} question={faq.question} answer={faq.answer} />)}
            </Accordion>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="relative z-10 py-[38px]">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 text-primary-foreground tracking-[-0.02em]">
              Pronto para transcrever seus Reels?
            </h2>
            <p className="text-primary-foreground/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Comece gratuitamente com 10 minutos de transcrição. Sem cartão de crédito.
            </p>
            <VideoInput />
          </div>
        </div>
      </section>
      <Footer />
    </div>;
}
