const tree = document.querySelector('#tree');

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function renderEntry(entry, isRoot = false) {
  const details = element('details');
  details.open = entry.expanded === true;
  const summary = element('summary');
  summary.append(element('span', entry.name));
  details.append(summary);

  const note = element('div');
  note.className = 'note';
  if (entry.description) note.append(element('p', entry.description));
  if (entry.example) {
    const example = element('p');
    example.append(element('em', 'Example. '), entry.example);
    note.append(example);
  }
  if (entry.sources?.length) {
    const sources = element('p');
    sources.className = 'sources';
    for (const source of entry.sources) {
      const citation = element(source.url ? 'a' : 'span', source.title);
      if (source.url) citation.href = source.url;
      sources.append(citation);
    }
    note.append(sources);
  }
  if (note.childElementCount) details.append(note);

  if (entry.children?.length) {
    const list = element('ul');
    list.role = 'list';
    for (const child of entry.children) {
      const row = element('li');
      row.append(renderEntry(child));
      list.append(row);
    }
    details.append(list);
  }
  if (isRoot) summary.className = 'root';
  else if (entry.children?.length || entry.branch) summary.className = 'branch';
  return details;
}

async function loadTree() {
  try {
    const response = await fetch('tree.json');
    if (!response.ok) throw new Error(response.statusText);
    tree.replaceChildren(renderEntry(await response.json(), true));
  } catch (error) {
    console.error(error);
    tree.textContent = 'The notes could not be loaded. Please refresh the page to try again.';
  }
}

loadTree();
