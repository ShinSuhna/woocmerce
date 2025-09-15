import React, { useState, useEffect } from 'react';
import { Star, Eye, ShoppingCart, MapPin, Clock, MessageCircle, Phone } from 'lucide-react';

interface Testimonial {
  name: string;
  comment: string;
  rating: number;
}

interface PurchaseNotification {
  name: string;
  city: string;
}

const EbookLanding: React.FC = () => {
  const [viewerCount, setViewerCount] = useState(450);
  const [showNotification, setShowNotification] = useState(false);
  const [currentNotification, setCurrentNotification] = useState('');
  const [timeLeft, setTimeLeft] = useState(50 * 60); // 50 minutes in seconds

  const testimonials: Testimonial[] = [
    {
      name: "Maria J.",
      comment: "Este ebook mudou minha vida, já perdi 5kg em 2 semanas! Recomendo muito!",
      rating: 5
    },
    {
      name: "Joana C.",
      comment: "Fácil de seguir e cheio de dicas úteis. Resultados incríveis em pouco tempo!",
      rating: 5
    },
    {
      name: "Cláudia M.",
      comment: "Nunca pensei que emagrecer fosse tão simples. Vale muito a pena investir!",
      rating: 5
    }
  ];

  const purchaseMessages: PurchaseNotification[] = [
    { name: "Ana", city: "Beira" },
    { name: "Paulo", city: "Nampula" },
    { name: "Carla", city: "Maputo" },
    { name: "João", city: "Quelimane" },
    { name: "Isabel", city: "Tete" },
    { name: "Carlos", city: "Inhambane" }
  ];

  // Increment viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => {
        if (prev < 532) {
          return prev + Math.floor(Math.random() * 3) + 1;
        }
        return prev;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Show purchase notifications
  useEffect(() => {
    const showPurchaseNotification = () => {
      const randomNotification = purchaseMessages[Math.floor(Math.random() * purchaseMessages.length)];
      setCurrentNotification(`${randomNotification.name} de ${randomNotification.city} acabou de comprar!`);
      setShowNotification(true);
      
      setTimeout(() => {
        setShowNotification(false);
      }, 4000);
    };

    const interval = setInterval(showPurchaseNotification, 8000);
    // Show first notification after 3 seconds
    const timeout = setTimeout(showPurchaseNotification, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Ebook Exclusivo
          </h1>
          <p className="text-xl md:text-2xl text-green-600 font-semibold">
            Emagreça de Forma Natural e Saudável
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Video Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="relative">
            <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden relative">
              <iframe
                src="https://player.vimeo.com/video/1118775344?badge=0&autopause=0&player_id=0&app_id=58479&controls=1"
                className="w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                title="Ebook Emagrecimento Natural"
              ></iframe>
              
              {/* Live viewer counter */}
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-lg flex items-center space-x-2 font-medium shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <Eye className="w-4 h-4" />
                <span className="text-sm">{viewerCount} assistindo</span>
              </div>

              {/* Live badge */}
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                AO VIVO
              </div>

              {/* Playing indicator */}
              <div className="absolute top-16 right-4 bg-green-500 text-white px-3 py-1 rounded-lg text-xs font-medium">
                EM REPRODUÇÃO
              </div>

              {/* Countdown timer */}
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg flex items-center space-x-2 font-medium shadow-lg">
                <Clock className="w-4 h-4 text-red-400" />
                <span className="text-sm">Tempo restante: {formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>

          {/* Purchase Button below video */}
          <div className="mt-6 text-center">
            <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-xl px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-3 mx-auto">
              <ShoppingCart className="w-6 h-6" />
              <span>Comprar Agora - 199 MZN</span>
            </button>
          </div>

          {/* Comments Button below purchase button */}
          <div className="mt-4 text-center">
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center space-x-2 mx-auto">
              <MessageCircle className="w-5 h-5" />
              <span>Ver Comentários</span>
            </button>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">
            O que nossos clientes estão dizendo:
          </h3>
          <div className="grid md:grid-cols-1 gap-4">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <img 
                    src={`https://images.pexels.com/photos/${index === 0 ? '415829' : index === 1 ? '1239291' : '762020'}/pexels-photo-${index === 0 ? '415829' : index === 1 ? '1239291' : '762020'}.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop`}
                    alt={`Foto de ${testimonial.name}`}
                    className="w-12 h-12 rounded-full object-cover border-2 border-green-200"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                      <div className="flex space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{testimonial.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 text-center text-white shadow-2xl">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">Oferta Especial - Tempo Limitado!</h3>
            <div className="flex items-center justify-center space-x-2 text-lg">
              <Clock className="w-5 h-5" />
              <span>Restam apenas {formatTime(timeLeft)}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="text-lg line-through text-green-200 mb-2">De: 350 MZN</div>
            <div className="text-4xl font-bold mb-2">Apenas 199 MZN</div>
            <div className="text-green-200">Economia de 151 MZN!</div>
          </div>

          <button className="bg-white text-green-600 font-bold text-xl px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-3 mx-auto">
            <ShoppingCart className="w-6 h-6" />
            <span>Comprar Agora</span>
          </button>

          <div className="mt-6 pt-6 border-t border-green-300">
            <p className="text-green-100 mb-3 text-lg">Ou entre em contato via WhatsApp:</p>
            <a 
              href="https://wa.me/25884411392?text=Olá! Tenho interesse no ebook de emagrecimento natural."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-3 mx-auto w-fit"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp: +258 84 411 392</span>
            </a>
          </div>
          <div className="mt-4 text-green-100 text-sm">
            ✅ Acesso imediato após a compra<br />
            ✅ Garantia de satisfação de 7 dias<br />
            ✅ Suporte especializado incluso
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-8 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center justify-center space-x-2">
              <Phone className="w-5 h-5 text-green-600" />
              <span>Atendimento Personalizado</span>
            </h4>
            <p className="text-gray-600 mb-4">
              Tem dúvidas? Fale conosco diretamente pelo WhatsApp para um atendimento personalizado!
            </p>
            <a 
              href="https://wa.me/25884411392?text=Olá! Gostaria de saber mais sobre o ebook de emagrecimento."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-lg transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
          
          <div className="flex justify-center items-center space-x-8 text-gray-500 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span>Pagamento Seguro</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <span>Entrega Imediata</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
              <span>Suporte WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Notification */}
      <div
        className={`fixed bottom-6 left-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg transition-all duration-500 z-50 ${
          showNotification ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
        }`}
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-4 h-4" />
          </div>
          <div>
            <div className="font-medium">{currentNotification}</div>
            <div className="text-xs text-green-100 flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>Há poucos minutos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EbookLanding;