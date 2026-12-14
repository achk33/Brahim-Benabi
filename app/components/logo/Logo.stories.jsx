import { Logo } from '~/components/logo';
import { StoryContainer } from '../../../.storybook/story-container';

export default {
  title: 'Logo',
};

export const Default = () => (
  <StoryContainer>
    <Logo />
  </StoryContainer>
);
