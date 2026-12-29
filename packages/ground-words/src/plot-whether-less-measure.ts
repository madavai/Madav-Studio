// Whether less of a measure is better, read from its name in English, French or Spanish: a cost, a delay, a complaint.
// What is measured is the head of the name, not every word in it: "Profit after tax" is a profit, "Tickets sold" are sold. A name is read up to its
// first "after", "per", "by" ..., past an "of" that only counts ("Number of complaints"), and without what only counts or dates it ("Error rate",
// "Costs (EUR)"). English says the head last, French and Spanish first. A word that is not known leaves more as better.
type Words = Readonly<Record<string, unknown>>;
const known = (lines: readonly string[]): Words => {
  const o: Record<string, unknown> = {};
  lines.join(' ').split(' ').forEach((x) => { o[x] = 1; });
  return o;
};
// Said last, in English.
const LAST = /* @__PURE__ */ known([
  'cost costs expense expenses spend spending spent charge charges charged fee fees loss losses debt debts overrun overruns delay delays defect defects',
  'error errors fault faults failure failures complaint complaints incident incidents ticket tickets outage outages accident accidents injury injuries',
  'churn attrition refund refunds tax taxes waste scrap absence absences absenteeism downtime penalty penalties fine fines overtime backlog risk risks',
]);
// Said first, in French, then in Spanish.
const FIRST = /* @__PURE__ */ known([
  'coût coûts dépense dépenses frais charges perte pertes dette dettes retard retards défaut défauts erreur erreurs panne pannes réclamation réclamations',
  'plainte plaintes incident incidents remboursement remboursements impôt impôts taxe taxes déchet déchets absence absences pénalité pénalités amende',
  'amendes accident accidents',
  'coste costes costo costos gasto gastos pérdida pérdidas deuda deudas retraso retrasos defecto defectos error errores avería averías queja quejas',
  'reclamación reclamaciones incidente incidentes incidencia incidencias reembolso reembolsos impuesto impuestos residuo residuos ausencia ausencias',
  'multa multas accidente accidentes',
]);
// These say it of whatever they stand beside.
const ANY = /* @__PURE__ */ known([
  'late overdue unpaid lost failed defective missed impayé impayés impayée impayées perdu perdus perdue perdues vencido vencidos vencida vencidas',
  'impagado impagados impagada impagadas perdido perdidos perdida perdidas',
]);
// "Profit and loss" is a profit; a lost one is not.
const OWN = /* @__PURE__ */ known([
  'profit profits gain gains earnings bénéfice bénéfices beneficio beneficios ganancia ganancias',
]);
// What was saved, avoided or solved: more of it is better.
const GOOD = /* @__PURE__ */ known([
  'free sold saved saving savings avoided avoidance solved resolved closed handled processed fixed recovered reduced reduction reductions prevented vendu',
  'vendus vendue vendues évité évités évitée évitées économisé économisés économisée économisées résolu résolus résolue résolues traité traités traitée',
  'traitées récupéré récupérés récupérée récupérées',
  'vendido vendidos vendida vendidas ahorrado ahorrados ahorrada ahorradas evitado evitados evitada evitadas resuelto resueltos resuelta resueltas',
  'cerrado cerrados cerrada cerradas recuperado recuperados recuperada recuperadas',
]);
// What only counts or dates a measure.
const COUNT = /* @__PURE__ */ known([
  'the a an rate rates ratio count counts number numbers total totals amount amounts sum value values share average mean avg percent percentage pct level',
  'levels volume hours hour days day minutes months ytd eur usd gbp chf net gross paid incurred reported open opened back made received raised logged',
  'actual forecast budgeted new all nombre taux total totale totaux montant somme valeur part moyenne niveau le la les l nb número n° tasa cantidad',
  'importe suma valor media nivel el los las',
]);
const STOP = /\s(?:after|before|per|by|in|from|for|to|with|without|excluding|excl|including|incl|versus|vs|against|net of|apr\u00e8s|avant|par|en|hors|sans|pour|avec|incluant|compris|ttc|despu\u00e9s|antes|por|sin|para|con|incluyendo|incluido|incluida|incluidos|incluidas)(?=\s).*$/;

export function lessIsBetter(name?: unknown): boolean {
  let s = ' ' + String(name || '').toLowerCase().replace(/[(\[].*?[)\]]/g, ' ').replace(/[^a-z\u00e0-\u00ff\u00b0]+/g, ' ').trim() + ' ';
  s = s.replace(STOP, ' ');
  const words = (x: string): string[] => x.split(' ').filter((w) => w && !COUNT[w]);
  const of = /^(.*?)\s(?:of|de|du|des|del|d)\s(.*)$/.exec(s), l = of ? words(of[1]!) : words(s);
  if (of && !l.length) return lessIsBetter(of[2]);
  if (!l.length) return false;
  if (l.some((w) => GOOD[w])) return false;
  if (l.some((w) => OWN[w])) return l.some((w) => ANY[w]);
  return !!(LAST[l[l.length - 1]!] || FIRST[l[0]!] || l.some((w) => ANY[w]));
}
