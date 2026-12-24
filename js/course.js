// Progress is a reading aid on this device. It never grants access to a page.
(() => {
  const course = document.querySelector('[data-course]')
  if (!course) return
  const lessons = [...course.querySelectorAll('a[data-lesson]')]
  const current = lessons.find(link => link.hasAttribute('aria-current'))
  const key = 'aurora.course:' + course.dataset.course
  const progress = course.querySelector('.course-progress')
  const complete = course.querySelector('.orb-complete')
  const resume = course.querySelector('[data-resume]')
  const initial = resume?.textContent
  const reset = progress.querySelector('[data-reset]')
  const done = new Set()

  function unavailable() {
    const note = progress.querySelector('[data-temporary]')
    note.textContent = note.dataset.temporary
  }

  function show() {
    for (const link of lessons) {
      link.querySelector('[data-complete]').hidden = !done.has(link.dataset.lesson)
    }
    progress.querySelector('progress').value = done.size
    progress.querySelector('output').textContent = done.size + ' / ' + lessons.length
    reset.hidden = !done.size
    progress.hidden = false
    if (complete && current) {
      complete.querySelector('input').checked = done.has(current.dataset.lesson)
      complete.hidden = false
    }
    if (resume) {
      const next = lessons.find(link => !done.has(link.dataset.lesson))
      resume.href = (next || lessons[0]).href
      resume.textContent = done.size && next ? resume.dataset.resume : initial
    }
  }

  function read() {
    done.clear()
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '[]')
      if (Array.isArray(stored)) {
        for (const link of lessons) if (stored.includes(link.dataset.lesson)) done.add(link.dataset.lesson)
      }
    } catch { unavailable() }
    show()
  }

  function save() {
    try {
      if (done.size) localStorage.setItem(key, JSON.stringify([...done]))
      else localStorage.removeItem(key)
    } catch { unavailable() }
    show()
  }

  complete?.addEventListener('change', event => {
    if (!current) return
    if (event.target.checked) done.add(current.dataset.lesson)
    else done.delete(current.dataset.lesson)
    save()
  })
  reset.addEventListener('click', () => {
    if (!window.confirm(reset.dataset.reset)) return
    done.clear()
    save()
  })
  window.addEventListener('storage', event => { if (!event.key || event.key === key) read() })
  window.addEventListener('pageshow', event => { if (event.persisted) read() })
  read()
})()
