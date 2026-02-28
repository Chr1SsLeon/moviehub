const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 py-8 mt-12 text-center text-slate-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} MovieHub. Un catálogo personal de recomendaciones.
                </p>
                <p className="text-xs mt-2 text-slate-500">
                    Desarrollado con React, Vite y Tailwind CSS.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
