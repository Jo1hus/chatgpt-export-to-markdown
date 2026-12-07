export const sample = {
  input: JSON.stringify([{ title: 'Weekend plans', current_node: 'answer', mapping: {
    question: { parent: null, message: { author: { role: 'user' }, content: { parts: ['Suggest a weekend activity.'] } } },
    answer: { parent: 'question', message: { author: { role: 'assistant' }, content: { parts: ['Visit a neighborhood library.'] } } },
  } }], null, 2),
};
export const extension = 'md';

export function run(input) {
  const conversations = JSON.parse(input);
  if (!Array.isArray(conversations) || !conversations.length) throw new Error('Expected a nonempty conversations.json array.');
  return conversations.map((conversation, index) => {
    if (!conversation?.mapping || typeof conversation.current_node !== 'string') {
      throw new Error('Conversation ' + (index + 1) + ' has no active message branch.');
    }
    const { mapping } = conversation;
    const seen = new Set();
    const sections = [];
    for (let node = conversation.current_node; node != null;) {
      if (seen.has(node) || !Object.hasOwn(mapping, node)) throw new Error('Missing or repeated message node.');
      seen.add(node);
      const { message, parent } = mapping[node];
      const role = message?.author?.role;
      if (role === 'user' || role === 'assistant') {
        const parts = message?.content?.parts;
        const strings = Array.isArray(parts) ? parts.filter((part) => typeof part === 'string') : [];
        if (strings.length) sections.push('## ' + (role === 'user' ? 'User' : 'Assistant') + '\n\n' + strings.join('\n'));
      }
      node = parent;
    }
    const title = String(conversation.title ?? 'Conversation ' + (index + 1)).replace(/\s+/g, ' ').trim();
    return '# ' + title + '\n\n' + sections.reverse().join('\n\n');
  }).join('\n\n---\n\n') + '\n';
}
