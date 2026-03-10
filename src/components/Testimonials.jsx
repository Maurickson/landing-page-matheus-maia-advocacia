import React from 'react';
import './Testimonials.css';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Enfrentar um litígio trabalhista após anos de dedicação gerou uma enorme insegurança. A equipe não apenas dominava cada detalhe do processo, mas me trouxe a clareza e a paz de espírito que eu precisava. Eles foram, literalmente, o meu porto seguro.",
      author: "Ricardo S.",
      role: "Coordenador",
      area: "Trabalhista"
    },
    {
      id: 2,
      quote: "Lutar pela minha aposentadoria parecia uma batalha interminável contra a burocracia. O escritório assumiu o controle de tudo. A solidez e a experiência deles transformaram a minha incerteza na garantia do meu benefício. Excelência absoluta do início ao fim.",
      author: "Marta L.",
      role: "Aposentada",
      area: "Previdenciária"
    },
    {
      id: 3,
      quote: "Resolver um conflito patrimonial exigia mais do que apenas conhecimento técnico jurídico; exigia tato, estratégia e extrema confiança. Encontrei no Matheus Maia Advocacia a combinação perfeita de firmeza na defesa dos meus interesses e segurança no atendimento.",
      author: "Fernando C.",
      role: "Empresário",
      area: "Cível"
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        
        <div className="testimonials-header text-center">
          <h2 className="text-gold">A Palavra de Quem Confia</h2>
          <p>O impacto da nossa dedicação na vida e nos negócios dos nossos clientes.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <Quote size={40} className="quote-icon text-gold" />
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              
              <div className="testimonial-author">
                <div className="author-info">
                  <h4>{testimonial.author}</h4>
                  <span className="author-role">{testimonial.role}</span>
                </div>
                <div className="author-area text-gold">
                  {testimonial.area}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
