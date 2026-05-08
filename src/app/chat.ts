import { Injectable, signal } from '@angular/core';

export interface AiCard {
  headline: string;
  points: string[];
  stat: { value: string; label: string };
  cta: { text: string; hint: string };
  followups: string[];
}

export interface ChatMessage {
  role: 'user' | 'ai';
  text?: string;
  card?: AiCard;
  loading?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  messages = signal<ChatMessage[]>([]);
  busy = signal(false);

  private mockResponses: Record<string, AiCard> = {
    default: {
      headline: 'Tu futuro financiero empieza hoy',
      points: [
        'Cada peso que ahorras hoy vale el doble en 10 años gracias al interés compuesto.',
        'El 70% de los colombianos no tiene un plan de ahorro para pensión.',
        'Con Skandia puedes simularlo en menos de 2 minutos.',
      ],
      stat: { value: '3x', label: 'más dinero si empiezas a los 30 vs. a los 40' },
      cta: { text: 'Comenzar diagnóstico', hint: '¿Damos el siguiente paso?' },
      followups: ['¿Por qué ahorrar para pensión?', '¿Cómo invertir mi dinero?', '¿Qué son las cesantías?'],
    },
    pensión: {
      headline: 'Pensionarse bien no es suerte, es decisión',
      points: [
        'Empezar a ahorrar 10 años antes puede darte el doble de pensión.',
        'El interés compuesto transforma pequeños aportes en grandes sumas.',
        'Skandia tiene fondos para cada etapa de tu vida.',
      ],
      stat: { value: '30 años', label: 'de experiencia acompañando a colombianos' },
      cta: { text: 'Simular mi pensión', hint: 'Calcula cuánto recibirías hoy' },
      followups: ['¿Cuánto debo ahorrar mensualmente?', '¿Qué es el fondo de pensiones?', '¿Puedo aumentar mi pensión?'],
    },
    inversión: {
      headline: 'Tu dinero puede trabajar para ti',
      points: [
        'Invertir no es solo para ricos: empieza desde cualquier monto.',
        'Diversificar reduce el riesgo y aumenta la rentabilidad esperada.',
        'Conoce tu perfil inversionista para tomar mejores decisiones.',
      ],
      stat: { value: '12%', label: 'rentabilidad promedio anual en fondos diversificados (referencial)' },
      cta: { text: 'Descubrir mi perfil', hint: '¿Cuál es tu perfil inversionista?' },
      followups: ['¿Qué es el riesgo financiero?', '¿Cómo funciona un fondo de inversión?', '¿Cuánto necesito para invertir?'],
    },
    cesantías: {
      headline: 'Las cesantías: dinero tuyo que muchos ignoran',
      points: [
        'Son un ahorro obligatorio que tu empleador hace por ti cada año.',
        'Puedes usarlas para educación, vivienda o emergencias.',
        'En Skandia las administramos con los mejores rendimientos.',
      ],
      stat: { value: '1 mes', label: 'de salario que se ahorra anualmente' },
      cta: { text: 'Ver ruta completa', hint: 'Aprende a sacarles el máximo partido' },
      followups: ['¿Cuándo puedo retirar mis cesantías?', '¿Qué pasa si las retiro?', '¿Dónde están mis cesantías?'],
    },
  };

  async sendMessage(text: string): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);

    this.messages.update(msgs => [...msgs, { role: 'user', text }, { role: 'ai', loading: true }]);

    await new Promise(r => setTimeout(r, 1200));

    const lowerText = text.toLowerCase();
    let card = this.mockResponses['default'];
    if (lowerText.includes('pensión') || lowerText.includes('pension') || lowerText.includes('jubil')) {
      card = this.mockResponses['pensión'];
    } else if (lowerText.includes('invert') || lowerText.includes('fondos')) {
      card = this.mockResponses['inversión'];
    } else if (lowerText.includes('cesant')) {
      card = this.mockResponses['cesantías'];
    }

    this.messages.update(msgs => [
      ...msgs.slice(0, -1),
      { role: 'ai', card },
    ]);

    this.busy.set(false);
  }
}
