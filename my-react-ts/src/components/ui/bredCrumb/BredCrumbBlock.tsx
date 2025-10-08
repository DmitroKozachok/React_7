import { Link } from "react-router-dom";

const BredCrumbBlock: React.FC = () => {
    const urlElements: string[] = window.location.pathname.split('/').filter(Boolean);

    const buildLink = (index: number): string => {
        const pathParts = urlElements.slice(0, index + 1);
        return '/' + pathParts.join('/');
    };

    return (
        <nav className="flex items-center px-6 py-3">
            {urlElements.map((item, index) => (
                <span key={index} className="flex items-center">
          <Link
              to={buildLink(index)}
              className="
              text-lg font-semibold capitalize
              text-gray-700 hover:text-orange-600
              transition-colors duration-300
            "
          >
            {decodeURIComponent(item)}
          </Link>

                    {index < urlElements.length - 1 && (
                        <span className="mx-2 text-gray-400">{'›'}</span>
                    )}
        </span>
            ))}
        </nav>
    );
};

export default BredCrumbBlock;
