import Link from 'next/link';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import styles from './page.module.css';
import {
    ArrowRight,
    Compass,
    BookOpen,
    MessageCircle,
    Users,
    Sparkles,
    Award,
    Languages,
    Mic,
    Video
} from 'lucide-react';

export const metadata: Metadata = {
    title: 'Curso de Espanhol Missionário | SEMADEJ Online',
    description: 'Capacitação linguística e transcultural em Espanhol para o campo missionário na América Latina e mundo hispânico.',
};

export default function EspanholPage() {
    const modules = [
        {
            id: 1,
            title: 'Fundamentos & Fonética Hispânica',
            desc: 'Pronúncia autêntica, alfabeto, saudações e estruturas essenciais para destravar a fala desde as primeiras aulas.',
            icon: Languages,
            color: '#F59E0B',
        },
        {
            id: 2,
            title: 'Comunicação Cotidiana & Viagens',
            desc: 'Diálogos práticos para aeroportos, imigração, hospedagem, deslocamento urbano e convivência diária no campo missionário.',
            icon: Compass,
            color: '#FBBF24',
        },
        {
            id: 3,
            title: 'Vocabulário Bíblico & Teológico',
            desc: 'Leitura das Escrituras, termos ministeriais, cânticos e expressões fundamentais da fé cristã em espanhol.',
            icon: BookOpen,
            color: '#FB923C',
        },
        {
            id: 4,
            title: 'Evangelismo Pessoal & Testemunho',
            desc: 'Como compartilhar seu testemunho, apresentar o plano de salvação com clareza e acolher vidas em abordagens evangelísticas.',
            icon: MessageCircle,
            color: '#38BDF8',
        },
        {
            id: 5,
            title: 'Cultura & Cosmovisão Latino-Americana',
            desc: 'Costumes regionais, variações linguísticas, falsos cognatos e sensibilidade transcultural para criar pontes genuínas.',
            icon: Users,
            color: '#34D399',
        },
        {
            id: 6,
            title: 'Prática de Pregação, Oração & Discipulado',
            desc: 'Condução de reuniões, intercessão em espanhol, aconselhamento básico e acompanhamento de novos decididos.',
            icon: Mic,
            color: '#F87171',
        },
    ];

    return (
        <div className={styles.wrapper}>
            <Header />

            <main className={styles.container}>
                {/* HERO */}
                <section className={styles.hero}>
                    <div className={styles.heroContent}>
                        <div className={styles.badge}>Espanhol Missionário • AD SEMADEJ</div>
                        <h1 className={styles.title}>
                            Uma Língua para <br />
                            <span className={styles.titleHighlight}>Alcançar Nações</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Prepare-se linguisticamente para atravessar fronteiras. Aprenda Espanhol com foco prático na pregação do Evangelho, no discipulado e em missões transculturais em toda a América Latina e mundo hispânico.
                        </p>

                        <div className={styles.highlightPills}>
                            <span className={styles.pillFeature}>
                                <Video size={16} color="#F59E0B" /> Formato Híbrido (Online + Encontros Presenciais)
                            </span>
                            <span className={styles.pillFeature}>
                                <Sparkles size={16} color="#FBBF24" /> Conversação & Prática Bíblica
                            </span>
                            <span className={styles.pillFeature}>
                                <Award size={16} color="#34D399" /> Certificado SEMADEJ
                            </span>
                        </div>

                        <div className="flex gap-4 justify-center">
                            <Link href="/register/espanhol" className={styles.primaryCta}>
                                <span>Inscrever-se Agora</span>
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* HIGHLIGHT BOX */}
                <section className={styles.quoteBox}>
                    <p className={styles.quoteText}>
                        &ldquo;Mais de 500 milhões de pessoas falam espanhol ao redor do mundo. Dominar o idioma dos nossos países vizinhos é remover barreiras para que a mensagem da Cruz seja compreendida no idioma do coração.&rdquo;
                    </p>
                </section>

                {/* MODULES */}
                <section className={styles.modulesSection}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>O Que Você Vai Aprender</h2>
                        <p className={styles.sectionSubtitle}>
                            Seis pilares estruturados para desenvolver sua compreensão, fala e ministério no idioma espanhol.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        {modules.map((m) => {
                            const IconComponent = m.icon;
                            return (
                                <div key={m.id} className={styles.card}>
                                    <div className={styles.cardNumber}>{String(m.id).padStart(2, '0')}</div>
                                    <h3 className={styles.cardTitle}>{m.title}</h3>
                                    <p className={styles.cardDesc}>{m.desc}</p>
                                    <div className={styles.cardIconBox}>
                                        <IconComponent style={{ color: m.color }} size={20} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* CTA */}
                <section className={styles.ctaSection}>
                    <div className="max-w-2xl mx-auto px-4">
                        <h2 className={styles.ctaTitle}>Expanda Suas Fronteiras Missionárias</h2>
                        <p className={styles.ctaText}>
                            As pré-matrículas para o Curso de Espanhol estão abertas. Garanta sua vaga e dê o próximo passo no seu preparo transcultural.
                        </p>
                        <Link href="/register/espanhol" className={styles.primaryCta}>
                            <span>QUERO ME INSCREVER NO CURSO DE ESPANHOL</span>
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
