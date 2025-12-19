import styles from './LLMLeaderboardSection.module.scss';
import { RefObject, useMemo, useRef } from 'react';
import { motion, useInView, easeOut } from 'framer-motion';
import Button from '@/components/Button/Button';

type Trend = 'up' | 'down' | 'flat';

type Row = {
  trend: Trend;
  rank: number;
  model: string;
  average: number;
  arc: number;
  hellaswag: number;
  mmlu: number;
  truthfulqa: number;
  winogrande: number;
  gsm8k: number;
  usage: number;
};

interface Props {
  scrollContainerRef: RefObject<HTMLElement | null>;
}

const formatNum = (n: number) => new Intl.NumberFormat('en-US').format(n);
const formatScore = (n: number) => n.toFixed(2);

const TrendIcon = ({ trend }: { trend: Trend }) => {
  if (trend === 'up') return <span className={`${styles.trend} ${styles.up}`}>↑</span>;
  if (trend === 'down') return <span className={`${styles.trend} ${styles.down}`}>↓</span>;
  return <span className={`${styles.trend} ${styles.flat}`}>—</span>;
};

const LLMLeaderboardSection = ({ scrollContainerRef }: Props) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const isInView = useInView(sectionRef, {
    root: scrollContainerRef,
    amount: 0.35,
    once: false,
  });

  const rows = useMemo<Row[]>(
    () => [
      {
        trend: 'flat',
        rank: 1,
        model: 'davidkim205/Rhea-72b-v0.5',
        average: 81.22,
        arc: 79.78,
        hellaswag: 91.15,
        mmlu: 77.95,
        truthfulqa: 74.5,
        winogrande: 87.85,
        gsm8k: 76.12,
        usage: 1384193,
      },
      {
        trend: 'up',
        rank: 2,
        model: 'MTSAIR/MultiVerse_70B',
        average: 81.0,
        arc: 78.67,
        hellaswag: 89.77,
        mmlu: 78.22,
        truthfulqa: 75.18,
        winogrande: 87.53,
        gsm8k: 76.65,
        usage: 1319156,
      },
      {
        trend: 'flat',
        rank: 3,
        model: 'SF-Foundation/Ein-72B-v0.11',
        average: 80.81,
        arc: 76.79,
        hellaswag: 89.02,
        mmlu: 77.2,
        truthfulqa: 79.02,
        winogrande: 84.06,
        gsm8k: 78.77,
        usage: 1298529,
      },
      {
        trend: 'up',
        rank: 4,
        model: 'abacusai/Smaug-72B-v0.1',
        average: 80.48,
        arc: 76.02,
        hellaswag: 89.27,
        mmlu: 77.15,
        truthfulqa: 76.67,
        winogrande: 85.08,
        gsm8k: 78.7,
        usage: 1255720,
      },
      {
        trend: 'down',
        rank: 5,
        model: 'ibivibiv/alpaca-dragon-72b-v1',
        average: 79.3,
        arc: 73.89,
        hellaswag: 88.16,
        mmlu: 77.4,
        truthfulqa: 72.69,
        winogrande: 86.03,
        gsm8k: 77.63,
        usage: 1239060,
      },
      {
        trend: 'flat',
        rank: 6,
        model: 'mistralai/Mixtral-8x22B-Instruct-v0.1',
        average: 79.15,
        arc: 72.7,
        hellaswag: 89.08,
        mmlu: 77.77,
        truthfulqa: 68.14,
        winogrande: 85.16,
        gsm8k: 82.03,
        usage: 1208482,
      },
      {
        trend: 'up',
        rank: 7,
        model: 'moreh/MoMo-72B-lora-1.8.7-DPO',
        average: 78.55,
        arc: 70.82,
        hellaswag: 85.96,
        mmlu: 77.13,
        truthfulqa: 74.71,
        winogrande: 84.06,
        gsm8k: 78.62,
        usage: 1205577,
      },
      {
        trend: 'up',
        rank: 8,
        model: 'cloudyu/TomGrc_FusionNet_34Bx2_MoE_…',
        average: 77.91,
        arc: 74.06,
        hellaswag: 86.74,
        mmlu: 76.65,
        truthfulqa: 72.24,
        winogrande: 83.35,
        gsm8k: 74.45,
        usage: 1199621,
      },
    ],
    [],
  );

  const blockAnim = (delayIn: number) => ({
    initial: false as const,
    animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.6, ease: easeOut, delay: isInView ? delayIn : 0 },
  });

  return (
    <div className={styles.container} ref={sectionRef}>
      <div className={styles.contentWrapper}>
        <motion.div className={styles.header} {...blockAnim(0)}>
          <div>
            <h2 className={styles.title}>LLM Leaderboard</h2>
            <p className={styles.subtitle}>
              We evaluate LLMs on key benchmarks using the Eleuther AI, a framework to test LLMs on a large number of
              different evaluation tasks.
              <br />
              The higher the score, the better the LLM.
            </p>
          </div>

          <div className={styles.headerCta}>
            <Button>Submit your model</Button>
          </div>
        </motion.div>

        <motion.div className={styles.tableCard} {...blockAnim(0.12)}>
          <div className={styles.table}>
            <div className={`${styles.row} ${styles.head}`}>
              <div className={styles.cTrend}>#</div>
              <div className={styles.cRank}></div>
              <div className={styles.cModel}>Model Name</div>
              <div className={styles.cNum}>Average</div>
              <div className={styles.cNum}>ARC</div>
              <div className={styles.cNum}>HellaSwag</div>
              <div className={styles.cNum}>MMLU</div>
              <div className={styles.cNum}>TruthfulQA</div>
              <div className={styles.cNum}>Winogrande</div>
              <div className={styles.cNum}>GSM8K</div>
              <div className={styles.cUsage}>Usage</div>
            </div>

            {rows.map((r, idx) => (
              <div key={`${r.rank}-${r.model}`} className={`${styles.row} ${idx % 2 ? styles.alt : ''}`}>
                <div className={styles.cTrend}>
                  <TrendIcon trend={r.trend} />
                </div>
                <div className={styles.cRank}>{r.rank}</div>
                <div className={styles.cModel} title={r.model}>
                  {r.model}
                </div>
                <div className={styles.cNum}>{formatScore(r.average)}</div>
                <div className={styles.cNum}>{formatScore(r.arc)}</div>
                <div className={styles.cNum}>{formatScore(r.hellaswag)}</div>
                <div className={styles.cNum}>{formatScore(r.mmlu)}</div>
                <div className={styles.cNum}>{formatScore(r.truthfulqa)}</div>
                <div className={styles.cNum}>{formatScore(r.winogrande)}</div>
                <div className={styles.cNum}>{formatScore(r.gsm8k)}</div>
                <div className={styles.cUsage}>{formatNum(r.usage)}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LLMLeaderboardSection;
