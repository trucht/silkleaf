const rows=Array.from(document.querySelectorAll('tbody tr'))
document.getElementById('search').addEventListener('input',event=>{
  const term=event.target.value.trim().toLowerCase()
  for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(term)
  document.getElementById('count').textContent=rows.filter(row=>!row.hidden).length+' of '+rows.length+' roles'
})
let timer
document.querySelector('table').addEventListener('click',async event=>{
  const button=event.target.closest('[data-hex]')
  if(!button)return
  const hex=button.dataset.hex,toast=document.getElementById('toast')
  clearTimeout(timer)
  try{
    await navigator.clipboard.writeText(hex)
    toast.textContent='Copied '+hex
  }catch{
    const range=document.createRange()
    range.selectNodeContents(button)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    toast.textContent='Press ⌘C or Ctrl+C to copy '+hex
  }
  timer=setTimeout(()=>toast.textContent='',2500)
})
