import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, ChevronUp, FlaskConical } from 'lucide-react';
import { LAB_MYTHS, LAB_SUPPLEMENTS, LIFE_ARTICLES } from '../../data/content';
import { getStageMedia } from '../../data/stageMedia';
import { AgeStage } from '../../types/infinity';
import { ResilientImage } from '../ResilientImage';

interface LifeModuleProps {
  stage: AgeStage;
  articlesRead: string[];
  onToggleArticleRead: (articleId: string) => void;
}

export function LifeModule({ stage, articlesRead, onToggleArticleRead }: LifeModuleProps) {
  const [expandedId, setExpandedId] = useState<string | null>(LIFE_ARTICLES[0]?.id ?? null);
  const stageMedia = getStageMedia(stage);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-[#35C8C1] mb-0.5">Infinity Life</p>
        <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
          Longevidad clara y aplicable
        </h1>
        <p className="text-base text-[#C4CDD0] mt-1">
          Lecturas breves respaldadas por ciencia para tomar mejores decisiones cada semana.
        </p>
      </div>

      {/* Stage-personalized editorial longevity visual banner */}
      <div className="relative h-44 sm:h-56 rounded-3xl overflow-hidden surface-card">
        <ResilientImage
          src={stageMedia.covers.lifeBanner}
          alt={stageMedia.covers.lifeBannerAlt}
          fallbackTitle={stageMedia.stageLabel}
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10251F] via-[#10251F]/45 to-transparent"
        />
        <div className="absolute bottom-4 left-6 right-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#35C8C1]">
            {stage ? stageMedia.stageLabel : 'Longevidad en cada etapa'}
          </p>
          <p className="font-[Montserrat] text-lg sm:text-xl font-bold text-white mt-0.5">
            Hábitos diarios con respaldo científico para vivir con autonomía y claridad.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {LIFE_ARTICLES.map((article) => {
          const isOpen = expandedId === article.id;
          const isRead = articlesRead.includes(article.id);
          return (
            <article key={article.id} className="surface-card rounded-3xl overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : article.id)}
                className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-[#26343A]/40 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#35C8C1]">
                    <span>{article.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C4CDD0]">{article.readTime} de lectura</span>
                    {isRead && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#B9F58F]">Leído</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-[Montserrat] text-xl font-bold text-white leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-base text-[#C4CDD0] leading-relaxed">{article.summary}</p>
                </div>

                <span className="min-w-[44px] min-h-[44px] rounded-full bg-[#26343A] flex items-center justify-center text-[#35C8C1] shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 space-y-4 border-t border-white/8">
                  <div className="space-y-3 pt-4 text-base text-[#F2F7F5] leading-relaxed">
                    {article.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Source + Educational Note */}
                  <div className="surface-card-slate rounded-2xl p-4 space-y-2">
                    <p className="text-sm text-[#C4CDD0]">
                      <strong className="text-white">Fuente:</strong> {article.source}
                    </p>
                    <p className="text-sm text-[#35C8C1] font-medium">{article.educationalNote}</p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onToggleArticleRead(article.id)}
                      className={`min-h-[48px] px-5 rounded-full text-base font-semibold inline-flex items-center gap-2 transition-colors ${
                        isRead
                          ? 'bg-[#26343A] border border-[#B9F58F]/50 text-[#B9F58F]'
                          : 'bg-[#B9F58F] text-[#10251F] hover:bg-[#c8f9a6]'
                      }`}
                    >
                      {isRead ? (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          <span>Artículo leído</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-5 h-5" />
                          <span>Marcar como leído</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function LabModule() {
  const [openMythId, setOpenMythId] = useState<string | null>(LAB_MYTHS[0]?.id ?? null);
  const [openSupId, setOpenSupId] = useState<string | null>(LAB_SUPPLEMENTS[0]?.id ?? null);

  return (
    <div className="space-y-9">
      <div>
        <p className="text-sm font-semibold text-[#C4CDD0] mb-0.5">Infinity Lab</p>
        <h1 className="font-[Montserrat] text-2xl sm:text-3xl font-bold text-white">
          Evidencia sin ruido
        </h1>
        <p className="text-base text-[#C4CDD0] mt-1">
          Desmontamos mitos frecuentes en un minuto y resumimos lo esencial de los suplementos más
          estudiados.
        </p>
      </div>

      {/* Mitos y verdades en 60 segundos */}
      <section aria-label="Mitos y verdades en 60 segundos" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <FlaskConical className="w-5 h-5 text-[#B9F58F]" />
          <h2 className="font-[Montserrat] text-xl font-bold text-white">
            Mitos y verdades en 60 segundos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LAB_MYTHS.map((myth) => {
            const isOpen = openMythId === myth.id;
            const verdictColor =
              myth.verdict === 'Verdad'
                ? '#B9F58F'
                : myth.verdict === 'Mito'
                  ? '#F4BA68'
                  : '#35C8C1';

            return (
              <article
                key={myth.id}
                className="surface-card rounded-3xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenMythId(isOpen ? null : myth.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-[#26343A]/45 transition-colors"
                >
                  <div className="space-y-2">
                    <span
                      className="text-sm font-bold tracking-wide"
                      style={{ color: verdictColor }}
                    >
                      {myth.verdict} · Lectura 60s
                    </span>
                    <h3 className="font-[Montserrat] text-lg font-bold text-white leading-snug">
                      {myth.statement}
                    </h3>
                  </div>

                  <span className="min-w-[44px] min-h-[44px] rounded-full bg-[#26343A] flex items-center justify-center text-[#C4CDD0] shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-white/8 space-y-3">
                    <p className="text-base font-semibold text-white">{myth.shortAnswer}</p>
                    <p className="text-base text-[#C4CDD0] leading-relaxed">{myth.scienceDetail}</p>
                    <div className="surface-card-slate rounded-2xl p-4">
                      <p className="text-sm text-[#B9F58F] font-semibold mb-1">
                        Aplicación práctica
                      </p>
                      <p className="text-base text-[#F2F7F5]">{myth.practicalTakeaway}</p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Fichas de suplementos (Creatina, Proteína, Omega-3, Vitamina D, Magnesio, B12) */}
      <section aria-label="Fichas de suplementos" className="space-y-4">
        <div>
          <h2 className="font-[Montserrat] text-xl font-bold text-white">Fichas de suplementos</h2>
          <p className="text-base text-[#C4CDD0] mt-0.5">
            Toca cualquier ficha para ver su propósito, momento habitual y fuentes naturales.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LAB_SUPPLEMENTS.map((sup) => {
            const isOpen = openSupId === sup.id;
            return (
              <article key={sup.id} className="surface-card rounded-3xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSupId(isOpen ? null : sup.id)}
                  className="w-full text-left p-5 flex items-start justify-between gap-3 hover:bg-[#26343A]/40 transition-colors"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-[#35C8C1] mb-1">
                      {sup.evidence}
                    </p>
                    <h3 className="font-[Montserrat] text-xl font-bold text-white">{sup.name}</h3>
                    <p className="text-sm text-[#C4CDD0] mt-1">{sup.role}</p>
                  </div>
                  <span className="min-w-[44px] min-h-[44px] rounded-full bg-[#26343A] flex items-center justify-center text-[#C4CDD0] shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-3 border-t border-white/8 space-y-3 text-sm sm:text-base">
                    <p className="text-[#F2F7F5] leading-relaxed">{sup.summary}</p>
                    <div className="surface-card-slate rounded-2xl p-3.5 space-y-1.5 text-sm">
                      <p className="text-[#C4CDD0]">
                        <strong className="text-[#B9F58F]">Uso habitual:</strong> {sup.timing}
                      </p>
                      <p className="text-[#C4CDD0]">
                        <strong className="text-[#F4BA68]">En alimentos:</strong> {sup.foodSources}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
