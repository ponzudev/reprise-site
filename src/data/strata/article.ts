// 案内ページの見本に使う英文と、その構造。このページのために書いた文で、実在の記事ではない。
// 英文はどの言語のページでも同じなので、訳や解説（src/data/strata/<言語>.ts）と分けて置く。
import type { DiagramPart } from './types';

export const article: { title: string; sentences: { text: string; diagram: DiagramPart[] }[] } = {
  title: 'The Bridge That Became a Park',
  sentences: [
    {
      text: 'The bridge that the city closed last spring has become its most popular park.',
      diagram: [
        { text: 'The bridge', role: 'S' },
        { open: 'relative' },
        { text: 'that', role: 'O' },
        { text: 'the city', role: 'S' },
        { text: 'closed', role: 'V' },
        { text: 'last spring', role: 'M' },
        { close: 'relative' },
        { text: 'has become', role: 'V' },
        { text: 'its most popular park.', role: 'C' },
      ],
    },
    {
      text: 'What surprised planners was how quickly people stopped missing the traffic.',
      diagram: [
        { open: 'noun', role: 'S' },
        { text: 'What', role: 'S' },
        { text: 'surprised', role: 'V' },
        { text: 'planners', role: 'O' },
        { close: 'noun' },
        { text: 'was', role: 'V' },
        { open: 'noun', role: 'C' },
        { text: 'how quickly', role: 'M' },
        { text: 'people', role: 'S' },
        { text: 'stopped', role: 'V' },
        { text: 'missing the traffic.', role: 'O' },
        { close: 'noun' },
      ],
    },
    {
      text: 'Although it may reopen to cars one day, few residents want that.',
      diagram: [
        { open: 'adverbial', role: 'M' },
        { text: 'Although' },
        { text: 'it', role: 'S' },
        { text: 'may reopen', role: 'V' },
        { text: 'to cars', role: 'M' },
        { text: 'one day,', role: 'M' },
        { close: 'adverbial' },
        { text: 'few residents', role: 'S' },
        { text: 'want', role: 'V' },
        { text: 'that.', role: 'O' },
      ],
    },
  ],
};
