import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { matches } from '../data/matches';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Schedule() {
    const { t, i18n } = useTranslation();
    const isZh = i18n.language === 'zh';

    const groupMatches = matches.filter(m => m.stage === 'group');
    const knockoutMatches = matches.filter(m => m.stage !== 'group');

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-12 pt-20">
                <motion.h1
                    className="text-5xl font-bold text-center mb-4 gradient-text"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {t('schedule.title')}
                </motion.h1>
                <motion.p
                    className="text-center text-gray-400 mb-12 text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {t('schedule.subtitle')}
                </motion.p>

                <section className="mb-16">
                    <h2 className="text-4xl font-bold text-center mb-8 text-yellow-400">
                        {t('schedule.groupStage')}
                    </h2>
                    <div className="space-y-6">
                        {groupMatches.map((match, index) => (
                            <motion.div
                                key={match.id}
                                className="worldcup-card rounded-2xl p-8"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <div className="flex flex-col md:flex-row items-center justify-between">
                                    <div className="flex-1 text-center mb-4 md:mb-0">
                                        <span className="text-3xl font-bold text-white">{match.homeTeam}</span>
                                    </div>
                                    <div className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl text-white font-bold text-2xl">
                                        VS
                                    </div>
                                    <div className="flex-1 text-center mb-4 md:mb-0">
                                        <span className="text-3xl font-bold text-white">{match.awayTeam}</span>
                                    </div>
                                </div>
                                <div className="mt-6 flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-8 text-gray-400">
                                    <span>📅 {match.date}</span>
                                    <span>⏰ {match.time}</span>
                                    <span>📍 {isZh ? match.cityCn : match.city}</span>
                                    <span>🏟️ {isZh ? match.venueCn : match.venue}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-4xl font-bold text-center mb-8 text-yellow-400">
                        {t('schedule.knockout')}
                    </h2>
                    <div className="space-y-6">
                        {knockoutMatches.map((match, index) => (
                            <motion.div
                                key={match.id}
                                className="worldcup-card rounded-2xl p-8 border-2 border-yellow-500"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex items-center justify-center mb-4">
                                    <span className="text-2xl font-bold text-yellow-400">
                                        {match.stage === 'final' ? '🏆 ' : ''}{t(`schedule.${match.stage}`)}
                                    </span>
                                </div>
                                <div className="flex flex-col md:flex-row items-center justify-between">
                                    <div className="flex-1 text-center mb-4 md:mb-0">
                                        <span className="text-3xl font-bold text-white">{match.homeTeam}</span>
                                    </div>
                                    <div className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl text-white font-bold text-2xl">
                                        VS
                                    </div>
                                    <div className="flex-1 text-center mb-4 md:mb-0">
                                        <span className="text-3xl font-bold text-white">{match.awayTeam}</span>
                                    </div>
                                </div>
                                <div className="mt-6 flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-8 text-gray-400">
                                    <span>📅 {match.date}</span>
                                    <span>⏰ {match.time}</span>
                                    <span>📍 {isZh ? match.cityCn : match.city}</span>
                                    <span>🏟️ {isZh ? match.venueCn : match.venue}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>
            <Footer />
        </div>
    );
}