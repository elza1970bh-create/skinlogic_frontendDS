import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-scientific mb-4">SkinLogic</h3>
            <p className="text-sm text-gray-600">
              Plataforma avançada para análise dermatológica e recomendações personalizadas.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Produto</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/diagnostic" className="text-gray-600 hover:text-brand">Diagnóstico</Link></li>
              <li><Link to="/products" className="text-gray-600 hover:text-brand">Produtos</Link></li>
              <li><Link to="/partners" className="text-gray-600 hover:text-brand">Parceiros</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faq" className="text-gray-600 hover:text-brand">FAQ</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-brand">Contato</Link></li>
              <li><Link to="/privacy" className="text-gray-600 hover:text-brand">Privacidade</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>contato@skinlogic.com</li>
              <li>+55 (11) 99999-9999</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} SkinLogic. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;