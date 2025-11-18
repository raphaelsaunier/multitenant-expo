import * as React from 'react';
import renderer from 'react-test-renderer';

jest.mock('@/hooks/useThemeColor', () => ({
  useThemeColor: jest.fn(() => '#11181C'),
}));

import { ThemedText } from '../ThemedText';

describe('ThemedText', () => {
  it(`renders correctly`, () => {
    let testRenderer: renderer.ReactTestRenderer | null = null;

    renderer.act(() => {
      testRenderer = renderer.create(<ThemedText>Snapshot test!</ThemedText>);
    });

    expect(testRenderer?.toJSON()).toMatchSnapshot();
  });
});
