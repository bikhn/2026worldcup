import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
    const { t, i18n } = useTranslation();
    const isZh = i18n.language.startsWith('zh');

    const toggleLanguage = () => {
        i18n.changeLanguage(isZh ? 'en' : 'zh');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 shadow-2xl">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="text-2xl font-bold gradient-text">
                            🏆 2026 WC
                        </Link>
                        <div className="hidden md:flex space-x-6">
                            <Link to="/" className="text-white hover:text-yellow-400 transition-colors">
                                {t('nav.home')}
                            </Link>
                            <Link to="/teams" className="text-white hover:text-yellow-400 transition-colors">
                                {t('nav.teams')}
                            </Link>
                            <Link to="/schedule" className="text-white hover:text-yellow-400 transition-colors">
                                {t('nav.schedule')}
                            </Link>
                            <Link to="/standings" className="text-white hover:text-yellow-400 transition-colors">
                                {t('nav.standings')}
                            </Link>
                        </div>
                    </div>
                    <button
                        onClick={toggleLanguage}
                        className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-yellow-500/50 transition-all"
                    >
                        {t('nav.language')}
                    </button>
                </div>
            </div>
        </nav>
    );
}