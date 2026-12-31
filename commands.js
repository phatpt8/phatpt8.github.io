(() => {
  const destinations = {
    profile: '/phatpham/#/me',
    blog: '/phatpham/#/blog',
    aboutme: '/phatpham/#/me#about-me',
    sideproject: '/phatpham/#/me#side-projects-title',
  };
  const form = document.getElementById('command-form');
  const input = document.getElementById('command');
  const history = document.getElementById('command-history');
  const help = document.getElementById('help-output');
  form.hidden = false;
  input.focus({preventScroll:true});
  form.addEventListener('submit', event => {
    event.preventDefault();
    const entered = input.value.trim();
    const command = entered.toLowerCase();
    if (Object.hasOwn(destinations, command)) {
      window.location.assign(destinations[command]);
      return;
    }
    const entry = document.createElement('div');
    const prompt = document.createElement('p');
    prompt.textContent = `➜ ~ ${entered}`;
    entry.append(prompt);
    if (command === '--help' || command === 'help') {
      entry.append(help.content.cloneNode(true));
    } else {
      const message = document.createElement('p');
      message.textContent = 'Command not found. Type --help to see available commands.';
      entry.append(message);
    }
    history.append(entry);
    input.value = '';
    input.focus();
  });
})();
