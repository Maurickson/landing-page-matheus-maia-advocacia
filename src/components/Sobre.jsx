import React from 'react';
import './Sobre.css';
import { Scale, ShieldCheck, Scale3D, BookOpen } from 'lucide-react';

export default function Sobre() {
  const areas = [
    {
      title: 'Direito Trabalhista',
      description: 'Defesa incansável dos seus direitos em litígios, garantindo que anos de dedicação sejam respeitados e recompensados com justiça.',
      icon: <Scale size={32} />
    },
    {
      title: 'Direito Previdenciário',
      description: 'Superamos a burocracia para assegurar o seu benefício, transformando a incerteza do futuro na garantia da sua aposentadoria.',
      icon: <ShieldCheck size={32} />
    },
    {
      title: 'Direito Cível',
      description: 'Estratégia e tato na resolução de conflitos patrimoniais e contratuais. Defendemos seus interesses com firmeza e segurança.',
      icon: <BookOpen size={32} />
    }
  ];

  return (
    <section className="sobre-section">
      <div className="sobre-container">
        
        <div className="sobre-header">
          <h2 className="text-gold">O Seu Porto Seguro</h2>
          <p className="sobre-philosophy">
            Em momentos de incerteza, a excelência técnica não é o suficiente. 
            Você precisa de um parceiro estratégico que ofereça clareza, proteção 
            e a segurança de que seus interesses estão nas mãos certas. Construímos 
            nossa reputação sobre a base inabalável da confiança mútua e da solidez 
            da nossa experiência.
          </p>
        </div>

        <div className="areas-grid">
          {areas.map((area, index) => (
            <div key={index} className="area-card">
              <div className="icon-wrapper text-gold">
                {area.icon}
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
