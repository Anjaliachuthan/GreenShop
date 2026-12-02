import { ImageSourcePropType } from 'react-native';

export type OnboardingSlide = {
  id: string;
  titlePrefix: string;
  titleHighlight?: string;
  subtitle: string;
  image: ImageSourcePropType;
  isAuthSlide?: boolean;
};

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 'onboard-1',
    titlePrefix: 'Start Your Journey\nwith ',
    titleHighlight: 'Green Shop!',
    subtitle: 'Your One-Stop Marketplace for\nEverything You Need.',
    image: require('../../assets/onboard1.png'),
  },
  {
    id: 'onboard-2',
    titlePrefix: 'Curated Categories\nJust for You',
    subtitle: 'Explore products tailored to your lifestyle.',
    image: require('../../assets/Onboard2.png'),
  },
  {
    id: 'onboard-3',
    titlePrefix: 'Be Part of Our\nThriving Community',
    subtitle:
      'Start your journey with Green Shop and\nexperience shopping, reimagined.',
    image: require('../../assets/onboard3.png'),
  },
  {
    id: 'onboard-4',
    titlePrefix: 'Login or Sign Up\nto Continue',
    subtitle:
      'Access plants, groceries, food & hardware \u2014\nall in one powerful app.',
    image: require('../../assets/onboard4.png'),
    isAuthSlide: true,
  },
];
