import React from 'react';
import { Partner } from '../types';
import { Building2 } from 'lucide-react';

interface PartnerCardProps {
  partner: Partner;
  isSelected: boolean;
  onSelect: (partner: Partner) => void;
}

const PartnerCard: React.FC<PartnerCardProps> = ({ partner, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(partner)}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        isSelected
          ? 'border-brand bg-brand/5'
          : 'border-gray-200 hover:border-gray-300'
      }`}
    >
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
          {partner.logo ? (
            <img src={partner.logo} alt={partner.name} className="w-8 h-8" />
          ) : (
            <Building2 className="w-6 h-6 text-gray-400" />
          )}
        </div>
        <div>
          <h3 className="font-semibold">{partner.name}</h3>
          {partner.commission && (
            <p className="text-sm text-brand">Comissão: {partner.commission}%</p>
          )}
        </div>
      </div>
    </button>
  );
};

export default PartnerCard;