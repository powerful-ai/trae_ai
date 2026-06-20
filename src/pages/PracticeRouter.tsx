import { useParams } from "react-router-dom";
import VocabPractice from "@/pages/VocabPractice";
import GrammarPractice from "@/pages/GrammarPractice";
import SpeakingPractice from "@/pages/SpeakingPractice";
import ListeningPractice from "@/pages/ListeningPractice";
import Layout from "@/components/layout/Layout";

const validTypes = ["vocab", "grammar", "speaking", "listening"] as const;
type PracticeType = (typeof validTypes)[number];

const map: Record<PracticeType, React.ComponentType> = {
  vocab: VocabPractice,
  grammar: GrammarPractice,
  speaking: SpeakingPractice,
  listening: ListeningPractice,
};

export default function PracticeRouter() {
  const { type = "" } = useParams<{ type: string }>();
  if (!validTypes.includes(type as PracticeType)) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink">练习类型不存在</h1>
        </div>
      </Layout>
    );
  }
  const Component = map[type as PracticeType];
  return <Component />;
}
