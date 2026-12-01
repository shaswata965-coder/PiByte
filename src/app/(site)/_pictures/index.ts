import type { ComponentType } from 'react'

import type { Picture } from '@/cms/rooms'

import { AssistantPicture } from './Assistant'
import { DeploymentPicture } from './Deployment'
import { EvaluationPicture } from './Evaluation'
import { AssistantIcon, DeploymentIcon, EvaluationIcon, KnowledgeIcon, LearningIcon } from './icons'
import { KnowledgePicture } from './Knowledge'
import { LearningPicture } from './Learning'

/* What the CMS's "picture" choice draws: the looping screen behind the
   section and the icon beside the name in the capability menu. */
export const PICTURES: Record<Picture, { Picture: ComponentType; Icon: ComponentType }> = {
  assistant: { Picture: AssistantPicture, Icon: AssistantIcon },
  evaluation: { Picture: EvaluationPicture, Icon: EvaluationIcon },
  knowledge: { Picture: KnowledgePicture, Icon: KnowledgeIcon },
  learning: { Picture: LearningPicture, Icon: LearningIcon },
  deployment: { Picture: DeploymentPicture, Icon: DeploymentIcon },
}
