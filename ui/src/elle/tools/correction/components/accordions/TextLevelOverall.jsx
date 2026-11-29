import { useTranslation } from 'react-i18next';
import { textLevelColors, textLevels } from '../../constants/tabValues';

// A2's colour is dark enough for white text, the lighter levels need dark text
const LIGHT_TEXT_LEVEL_INDEXES = [0];

/**
 * The overall score as a scale of the four levels, A2 to C1. The most likely one is shown in its
 * colour, the others in grey: the label and the position tell the level, the colour only ties it
 * to the subscore bars (the lighter level colours alone don't read as a level).
 * No percentages: the subscores below have them, and two sets of percentages that disagree
 * confused users.
 */
export default function TextLevelOverall({ complexityAnswer }) {
  const { t } = useTranslation();
  // probabilities are sorted, most likely first
  const predictedIndex = complexityAnswer?.probabilities?.[0]?.index;

  if (predictedIndex === undefined) return null;

  return (
    <div className="text-level-overall">
      {textLevels.map((levelKey, index) => {
        const isPredicted = index === predictedIndex;

        return (
          <div
            key={levelKey}
            className={`text-level-overall-level${isPredicted ? ' predicted' : ''}`}
            // only the predicted level is coloured; the others are grey steps of the scale
            style={isPredicted ? {
              backgroundColor: textLevelColors[index],
              color: LIGHT_TEXT_LEVEL_INDEXES.includes(index) ? 'white' : '#1f1f1f'
            } : undefined}
            aria-current={isPredicted || undefined}
          >
            {t(levelKey)}
          </div>
        );
      })}
    </div>
  );
}
