import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { teams } from '../data/teams';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Teams() {
    const { t, i18n } = useTranslation();
    const isZh = i18n.language === 'zh';

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-12 pt-20">
                <motion.h1
                    className="text-5xl font-bold text-center mb-4 gradient-text"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {t('teams.title')}
                </motion.h1>
                <motion.p
                    className="text-center text-gray-400 mb-12 text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {t('teams.subtitle')}
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {teams.map((team, index) => (
                        <motion.div
                            key={team.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link to={`/teams/${team.id}`}>
                                <div className="worldcup-card rounded-2xl p-8 text-center cursor-pointer">
                                    <div className="text-8xl mb-4">{team.flag}</div>
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {isZh ? team.nameCn : team.name}
                                    </h3>
                                    <p className="text-yellow-400 font-semibold mb-4">
                                        {t('teams.group')} {team.group}
                                    </p>
                                    <div className="flex items-center justify-center text-gray-400 text-sm mb-4">
                                        <span className="mr-2">🏅</span>
                                        <span>{t('teams.coach')}: {team.coach}</span>
                                    </div>
                                    <div className="flex items-center justify-center text-gray-400 text-sm">
                                        <span className="mr-2">🏆</span>
                                        <span>FIFA Ranking: #{team.ranking}</span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}