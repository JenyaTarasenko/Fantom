import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumbs = () => {
    const location = useLocation();

    // Разделяем путь по '/'
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <nav className="text-sm text-gray-800 my-4" aria-label="breadcrumb">
            <ol className="list-none px-2 inline-flex uppercase">
                <li>
                    <Link to="/" className="text-gray-800 hover:underline">
                        Home
                    </Link>
                </li>
                {pathnames.map((name, index) => {
                    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;

                    return (
                        <li key={routeTo} className="flex items-center">
                            <span className="mx-2">/</span>
                            {isLast ? (
                                <span className="text-gray-800 font-semibold">{decodeURIComponent(name.replace(/-/g, ' '))}</span>
                            ) : (
                                <Link to={routeTo} className="text-gray-800 hover:underline">
                                    {decodeURIComponent(name.replace(/-/g, ' '))}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;
