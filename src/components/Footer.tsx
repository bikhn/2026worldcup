import { useTranslation } from 'react-i18next';

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="bg-gradient-to-r from-blue-900 via-purple-900 to-blue-900 py-12 mt-20">
            <div className="container mx-auto px-6 text-center">
                <p className="text-4xl mb-4">🏆</p>
                <p className="text-white text-xl font-bold">{t('footer.fifa')}</p>
                <p className="text-gray-400 mt-4">© 2026 {t('footer.rights')}</p>
            </div>
        </footer>
    );
}