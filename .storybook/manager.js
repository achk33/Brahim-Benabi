import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandImage: '/white-logo.png',
    brandTitle: 'BRAHIM BENABI',
    brandUrl: 'https://hamishw.com',
  },
});
