import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({ 
  message = 'No pudimos cargar el producto. Por favor, intenta nuevamente.',
  onRetry 
}: ErrorStateProps) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="bg-card rounded-lg border border-border p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2">
          ¡Ups! Algo salió mal
        </h2>
        
        <p className="text-muted-foreground mb-6">{message}</p>
        
        {onRetry && (
          <Button 
            onClick={onRetry}
            className="bg-primary-action hover:bg-primary-action/90"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Intentar nuevamente
          </Button>
        )}
      </div>
    </div>
  );
};
