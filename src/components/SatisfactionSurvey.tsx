import { useState } from 'react';
import { Star, Send } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Ticket } from '../App';

interface SatisfactionSurveyProps {
    ticket: Ticket;
    onSubmit: (rating: number, comment: string) => void;
}

export const SatisfactionSurvey = ({ ticket, onSubmit }: SatisfactionSurveyProps) => {
    const [rating, setRating] = useState<number | null>(null);
    const [hoveredRating, setHoveredRating] = useState<number | null>(null);
    const [comment, setComment] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        if (rating) {
            onSubmit(rating, comment);
            setSubmitted(true);
        }
    };

    if (submitted) {
        return (
            <Card className="border-green-200 bg-green-50">
                <CardContent className="pt-6 text-center">
                    <div className="mb-4">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Star className="w-8 h-8 text-green-600 fill-green-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-green-900 mb-2">
                            ¡Gracias por tu retroalimentación!
                        </h3>
                        <p className="text-sm text-green-700">
                            Tu opinión nos ayuda a mejorar continuamente nuestro servicio.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-600" />
                    Encuesta de Satisfacción
                </CardTitle>
                <CardDescription>
                    Ayúdanos a mejorar calificando la atención recibida
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <p className="text-sm font-medium text-gray-700 mb-3">
                        ¿Qué tan satisfecho estás con la resolución de tu ticket?
                    </p>

                    <div className="flex justify-center gap-2 mb-2">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                onClick={() => setRating(value)}
                                onMouseEnter={() => setHoveredRating(value)}
                                onMouseLeave={() => setHoveredRating(null)}
                                className="transition-transform hover:scale-110"
                            >
                                <Star
                                    className={`w-10 h-10 ${(hoveredRating !== null ? value <= hoveredRating : value <= (rating || 0))
                                            ? 'text-yellow-500 fill-yellow-500'
                                            : 'text-gray-300'
                                        }`}
                                />
                            </button>
                        ))}
                    </div>

                    <div className="flex justify-between text-xs text-gray-500 px-2">
                        <span>Muy insatisfecho</span>
                        <span>Muy satisfecho</span>
                    </div>

                    {rating && (
                        <p className="text-center text-sm font-medium text-blue-700 mt-2">
                            {rating === 5 && '⭐ Excelente'}
                            {rating === 4 && '👍 Muy bueno'}
                            {rating === 3 && '😊 Bueno'}
                            {rating === 2 && '😐 Regular'}
                            {rating === 1 && '😞 Insatisfactorio'}
                        </p>
                    )}
                </div>

                <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Comentarios adicionales (opcional)
                    </label>
                    <Textarea
                        placeholder="Cuéntanos sobre tu experiencia..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={3}
                    />
                </div>

                <Button
                    onClick={handleSubmit}
                    disabled={!rating}
                    className="w-full gap-2"
                >
                    <Send className="w-4 h-4" />
                    Enviar Calificación
                </Button>

                <p className="text-xs text-gray-500 text-center">
                    Tu retroalimentación es importante para mejorar nuestro servicio
                </p>
            </CardContent>
        </Card>
    );
};
