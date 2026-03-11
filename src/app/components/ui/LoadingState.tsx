import Spinner from './Spinner';

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Spinner size="lg" color="copper" />
      <p className="mt-4 text-taupe">{message}</p>
    </div>
  );
}
