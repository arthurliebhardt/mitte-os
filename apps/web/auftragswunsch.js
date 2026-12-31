// Web, MCP und beide Dienste erkennen dieselbe Anrede. Nur am Anfang,
// damit Zitate, Verweise auf Mitglieder und Beispiele keinen Lauf auslösen.
const auftragswunsch=(()=>{
  const namen={claude:'Claude Code',codex:'Codex',pi:'Pi'}
  // Gilt in der Oberfläche und für KI-Apps, wenn die Anrede keinen Agenten nennt.
  const standard='claude'
  function anrede(text) {
    if (typeof text!=='string' || /^(?: {4}|\t)/.test(text)) return null
    const treffer=/^@[\t ]*mitte(?=$|[\s,:])[\s,:]*(?:(pi|codex|claude(?: code)?)(?=$|[\s,:])[\s,:]*)?/i.exec(text.trimStart())
    if (!treffer) return null
    return {agent:treffer[1]?.toLowerCase().split(' ')[0],anweisung:text.trimStart().slice(treffer[0].length).trim()}
  }
  function aufgabe(neu,alt) {
    for (const feld of ['titel','inhalt']) {
      const auftrag=anrede(neu[feld])
      if (auftrag && !anrede(alt?.[feld])) return auftrag
    }
    return null
  }
  return {namen,standard,anrede,aufgabe}
})()

if (typeof module!=='undefined') module.exports=auftragswunsch
