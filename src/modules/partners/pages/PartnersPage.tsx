import React, { useState } from 'react';
import SeoHead from '../../../components/SeoHead';
import PartnerCard from '../components/PartnerCard';
import { usePartners } from '../hooks/usePartners';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { Users } from 'lucide-react';

const PartnersPage: React.FC = () => {
  const { partners, isLoading, error, selectedPartner, selectPartner, submitLead } = usePartners();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartner) return;
    
    setSubmitting(true);
    try {
      await submitLead({
        ...formData,
        partnerId: selectedPartner.id
      });
      setFormData({ name: '', email: '', phone: '' });
    } catch (error) {
      alert('Erro ao enviar formulário. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen text="Carregando parceiros..." />;
  }

  return (
    <>
      <SeoHead 
        title="Parceiros | SkinLogic"
        description="Conheça nossos parceiros e encontre as melhores soluções dermatológicas para sua clínica ou consultório."
      />

      <div className="mb-12">
        <h1 className="text-3xl font-bold text-scientific mb-4">
          Nossos Parceiros
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Trabalhamos com os melhores laboratórios e clínicas para oferecer 
          soluções completas em dermatologia.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Partners List */}
        <div className="lg:col-span-1 space-y-4">
          {partners.map(partner => (
            <PartnerCard
              key={partner.id}
              partner={partner}
              isSelected={selectedPartner?.id === partner.id}
              onSelect={selectPartner}
            />
          ))}
        </div>

        {/* Lead Form */}
        <div className="lg:col-span-2">
          {selectedPartner ? (
            <div className="card-premium">
              <h2 className="text-2xl font-bold text-scientific mb-6">
                Seja um Parceiro {selectedPartner.name}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-medium mb-2">Nome *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="input-field"
                    disabled={submitting}
                  />
                </div>
                
                <div>
                  <label className="block font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="input-field"
                    disabled={submitting}
                  />
                </div>
                
                <div>
                  <label className="block font-medium mb-2">Telefone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="input-field"
                    disabled={submitting}
                  />
                </div>
                
                <button 
                  type="submit" 
                  className="btn-primary w-full"
                  disabled={submitting}
                >
                  {submitting ? 'Enviando...' : 'Enviar Proposta'}
                </button>
              </form>
            </div>
          ) : (
            <div className="card-premium text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-500 mb-2">
                Selecione um Parceiro
              </h3>
              <p className="text-gray-400">
                Escolha um parceiro da lista para iniciar sua proposta
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PartnersPage;