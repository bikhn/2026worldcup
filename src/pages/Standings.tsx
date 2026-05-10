import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { standings } from '../data/standings';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Standings() {
    const { t, i18n } = useTranslation();
    const isZh = i18n.language.startsWith('zh');

    const groups = [...new Set(standings.map((row) => row.group))].sort();

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="container mx-auto px-6 py-12 pt-20">
                <motion.h1
                    className="text-5xl font-bold text-center mb-4 gradient-text"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {t('standings.title')}
                </motion.h1>
                <motion.p
                    className="text-center text-gray-400 mb-12 text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {t('standings.subtitle')}
                </motion.p>

                <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
                    {groups.map((group) => (
                        <motion.div
                            key={group}
                            className="worldcup-card rounded-3xl p-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: groups.indexOf(group) * 0.05 }}
                        >
                            <div className="mb-6 flex items-center justify-between">
                                <span className="text-xl font-semibold text-yellow-300">{t('standings.group')} {group}</span>
                                <span className="text-sm text-gray-400">{t('standings.stageLabel')}</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-left text-sm text-gray-200">
                                    <thead>
                                        <tr className="border-b border-slate-700 text-xs uppercase tracking-[0.2em] text-slate-400">
                                            <th className="pb-3 pr-4">#</th>
                                            <th className="pb-3 pr-4">{t('standings.team')}</th>
                                            <th className="pb-3 px-2">{t('standings.played')}</th>
                                            <th className="pb-3 px-2">{t('standings.points')}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {standings
                                            .filter((row) => row.group === group)
                                            .sort((a, b) => b.points - a.points || b.goalDifference - a.goalDifference)
                                            .map((row, index) => (
                                                <tr key={row.team} className="border-b border-slate-800 transition-colors last:border-none hover:bg-slate-900/70">
                                                    <td className="py-4 pr-4 font-semibold text-white">{index + 1}</td>
                                                    <td className="py-4 pr-4 flex items-center gap-3">
                                                        <span className="text-2xl">{row.flag}</span>
                                                        <span>{isZh ? row.teamCn : row.team}</span>
                                                    </td>
                                                    <td className="py-4 px-2 text-slate-300">{row.played}</td>
                                                    <td className="py-4 px-2 text-yellow-300 font-bold">{row.points}</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}
