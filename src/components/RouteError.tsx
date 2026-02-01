import { Link } from "react-router-dom";

const RouteError: React.FC = () => (
  <div className="flex flex-col items-center justify-center gap-4 py-24">
    <p>Oups ! Une erreur est survenue.</p>
    <Link to="/" className="text-blue-500 underline">
      Retour à l&apos;accueil
    </Link>
  </div>
);

export default RouteError;
