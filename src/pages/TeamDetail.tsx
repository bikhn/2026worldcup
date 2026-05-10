import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { teams } from '../data/teams';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TeamDetail() {
    const { id } = useParams<{ id: string }>();
    const { t, i18n } = useTranslation();
    const isZh = i18n.language === 'zh';

    const team = teams.find(t => t.id === id);

    if (!team) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="container mx-auto px-6 py-12 pt-20 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-white mb-4">Team not found</h1>
                        <Link to="/teams" className="text-yellow-400 hover:text-yellow-300">
                            ← Back to Teams
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-12 pt-20">
                <Link to="/teams" className="inline-block mb-8 text-yellow-400 hover:text-yellow-300">
                    ← {t('nav.teams')}
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="worldcup-card rounded-3xl p-12 mb-12"
                >
                    <div className="text-center">
                        <div className="text-9xl mb-6">{team.flag}</div>
                        <h1 className="text-5xl font-bold gradient-text mb-4">
                            {isZh ? team.nameCn : team.name}
                        </h1>
                        <div className="flex items-center justify-center space-x-8 text-xl text-gray-300 mb-6">
                            <span className="flex items-center">
                                <span className="mr-2">🏅</span>
                                {t('teams.coach')}: {team.coach}
                            </span>
                            <span className="flex items-center">
                                <span className="mr-2">🏆</span>
                                FIFA Ranking: #{team.ranking}
                            </span>
                            <span className="flex items-center">
                                <span className="mr-2">📋</span>
                                {t('teams.group')} {team.group}
                            </span>
                        </div>
                    </div>
                </motion.div>

                <motion.h2
                    className="text-4xl font-bold text-center mb-8 gradient-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {t('teams.players')}
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {team.players.map((player, index) => (
                        <motion.div
                            key={player.id}
                            className="worldcup-card rounded-2xl p-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.05 }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="text-6xl font-bold text-yellow-400">#{player.number}</div>
                                <div className="text-4xl">⚽</div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                                {isZh ? player.nameCn : player.name}
                            </h3>
                            <div className="space-y-2 text-gray-300">
                                <p>
                                    <span className="text-yellow-400">{t('players.position')}:</span> {isZh ? player.positionCn : player.position}
                                </p>
                                <p>
                                    <span className="text-yellow-400">{t('players.age')}:</span> {player.age}
                                </p>
                                <p>
                                    <span className="text-yellow-400">{t('players.club')}:</span> {isZh ? player.clubCn : player.club}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}