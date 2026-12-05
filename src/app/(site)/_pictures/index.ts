import type { ComponentType } from 'react'

import type { Picture } from '@/cms/rooms'

import { DeploymentPicture } from './Deployment'
import { EvaluationPicture } from './Evaluation'
import { DeploymentIcon, EvaluationIcon, KnowledgeIcon, LearningIcon, TrainIcon } from './icons'
import { KnowledgePicture } from './Knowledge'
import { LearningPicture } from './Learning'
import { TrainPicture } from './Train'

/* What the CMS's "picture" choice draws: the looping screen behind the
   section and the icon beside the name in the capability menu. The keys are
   stored in the database, so 'assistant' keeps its first name for what is
   now the fine-tuning console. */
export const PICTURES: Record<Picture, { Picture: ComponentType; Icon: ComponentType }> = {
  assistant: { Picture: TrainPicture, Icon: TrainIcon },
  evaluation: { Picture: EvaluationPicture, Icon: EvaluationIcon },
  knowledge: { Picture: KnowledgePicture, Icon: KnowledgeIcon },
  learning: { Picture: LearningPicture, Icon: LearningIcon },
  deployment: { Picture: DeploymentPicture, Icon: DeploymentIcon },
}
