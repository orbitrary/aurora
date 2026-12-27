// The text field remains Editor Pro's only submitted value, including names and %roles.
;(() => {
  let sequence = 0
  window.EditorPro?.registerAttributeType?.('aurora-color', {
    mount(input, {config}) {
      const roles = document.createElement('datalist')
      roles.id = 'orb-colors-' + ++sequence
      for (const role of config.options) roles.append(new Option(role, role))
      input.setAttribute('list', roles.id)
      input.setAttribute('aria-label', config.title)
      input.style.width = 'calc(100% - 3.5rem)'
      input.style.boxSizing = 'border-box'

      const picker = document.createElement('input')
      picker.type = 'color'
      picker.setAttribute('aria-label', config.label)
      picker.title = config.label
      picker.style.cssText = 'width:3rem;height:2.5rem;margin-inline-start:.5rem;vertical-align:middle'
      input.after(picker, roles)

      const sync = () => {
        const hex = input.value.trim().replace(/^#([\da-f])([\da-f])([\da-f])$/i, '#$1$1$2$2$3$3')
        picker.value = /^#[\da-f]{6}$/i.test(hex) ? hex : '#000000'
      }
      sync()
      input.addEventListener('input', sync)
      picker.addEventListener('input', () => {
        input.value = picker.value
        input.dispatchEvent(new Event('input', {bubbles: true}))
      })
    }
  })
})()
