export default function CategoryActionLeft({ rules, currentRulesOpen, handleRuleClick }) {
  return <nav className="rdm-category-navigation" aria-label="Categorieën">
    {rules.map(item => <button key={item.ruleId} type="button" aria-pressed={currentRulesOpen?.ruleId === item.ruleId} onClick={() => handleRuleClick(item)}>{item.rulesName}<span aria-hidden="true">›</span></button>)}
  </nav>;
}
