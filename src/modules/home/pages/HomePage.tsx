import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Zap, Star } from 'lucide-react';
import SeoHead from '../../../components/SeoHead';
import { testimonials } from '../data/testimonials';
import { useAnalytics } from '../../../hooks/useAnalytics';

const HomePage: React.FC = () => {
  const { trackEvent } = useAnalytics();

  const handleCtaClick = () => {
    trackEvent('cta_click', { page: 'home', destination: '/diagnostic' });
  };

  return (
    <>
      <SeoHead 
        title="SkinLogic - Análise Dermatológica Inteligente | Home"
        description="Descubra a análise dermatológica mais avançada do mercado. Recomendações personalizadas para sua pele com tecnologia de ponta."
      />
      
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24">
        <h1 className="text-4xl md:text-6xl font-bold text-scientific mb-6">
          Análise Dermatológica
          <span className="text-brand block mt-2">Inteligente e Personalizada</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Descubra os produtos ideais para sua pele com nossa tecnologia avançada de análise e recomendações baseadas em ciência.
        </p>
        <Link 
          to="/diagnostic" 
          className="btn-primary inline-flex items-center space-x-2"
          onClick={handleCtaClick}
        >
          <span>Começar Análise</span>
          <Sparkles className="w-5 h-5" />
        </Link>
      </section>

      {/* Features */}
      <section className="py-16 bg-white rounded-2xl shadow-premium mb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-scientific mb-12">
            Por que escolher a SkinLogic?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-brand" />}
              title="Base Científica"
              description="Análise baseada em estudos dermatológicos e algoritmos avançados"
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-brand" />}
              title="Resultados Rápidos"
              description="Diagnóstico em minutos com recomendações imediatas"
            />
            <FeatureCard 
              icon={<Star className="w-8 h-8 text-brand" />}
              title="Personalização"
              description="Recomendações únicas para seu tipo de pele e necessidades"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center text-scientific mb-12">
          O que nossos clientes dizem
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="card-premium">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4" />
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">{testimonial.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ 
  icon, 
  title, 
  description 
}) => (
  <div className="text-center p-6">
    <div className="inline-flex p-3 bg-brand/10 rounded-2xl mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default HomePage;